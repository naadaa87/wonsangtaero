/**
 * POST /api/consultations — 상담 접수 API (Cloudflare Pages Function)
 *
 * 흐름 (지시서 8.5):
 *  1) Origin·본문 크기 확인
 *  2) 허용값·길이·형식 서버 재검증 (shared/consultationSchema)
 *  3) Turnstile Siteverify
 *  4) 최근 중복 접수 확인
 *  5) D1 저장 (동의 시각·약관 버전 포함, 0002 마이그레이션 전 DB도 호환)
 *  6) 추측하기 어려운 접수번호 반환, 선택적 무PII 알림
 *
 * 보안 원칙 (지시서 8.6~8.9):
 *  - 이름·전화·이메일·자유서술은 어떤 로그에도 남기지 않습니다.
 *  - 원본 IP·User-Agent를 상담 데이터로 저장하지 않습니다.
 *  - _headers 는 Function 응답에 적용되지 않으므로 보안 헤더를 여기서 직접 설정합니다.
 */
import {
  validateConsultation,
  POLICY_VERSION,
  type ConsultationInput,
} from '../../shared/consultationSchema'
import { ensureSchema } from '../../server/schema'

interface Env {
  DB: D1Database
  TURNSTILE_SECRET_KEY: string
  LEAD_NOTIFICATION_URL?: string
  SITE_URL?: string
}

const MAX_BODY_BYTES = 24_000

const baseHeaders: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
}

const json = (status: number, body: unknown, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...baseHeaders, ...extra } })

/** 헷갈리는 문자(0/O, 1/I)를 뺀 접수번호. 예: WSR-26-7K9P4D */
function generateConsultationId(): string {
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(6)
  crypto.getRandomValues(bytes)
  let code = ''
  for (const b of bytes) code += alphabet[b % alphabet.length]
  const yy = String(new Date().getUTCFullYear()).slice(-2)
  return `WSR-${yy}-${code}`
}

/** 0002 마이그레이션(service_types·partner_info 컬럼) 적용 전 DB인지 판별 */
function isMissingColumnError(err: unknown): boolean {
  const message = err instanceof Error ? err.message : String(err)
  return /no column named|has no column/i.test(message)
}

/**
 * 새 컬럼이 없는 DB에서는 서비스 종류·파트너 정보를 note 앞에 붙여 보존합니다.
 * 운영자가 D1 콘솔에서 그대로 읽을 수 있는 형태입니다.
 */
function legacyNote(value: ConsultationInput): string | null {
  const parts: string[] = []
  if (value.partner) parts.push(`[파트너 지원] ${JSON.stringify(value.partner)}`)
  else if (value.serviceTypes.length > 0) parts.push(`[서비스] ${value.serviceTypes.join(', ')}`)
  if (value.note) parts.push(value.note)
  return parts.length > 0 ? parts.join('\n') : null
}

function normalizeOrigin(value: string): string {
  try {
    return new URL(value).origin
  } catch {
    return ''
  }
}

function isAllowedOrigin(request: Request, env: Env): boolean {
  const origin = request.headers.get('Origin')
  if (!origin) return false
  const requestOrigin = new URL(request.url).origin
  if (origin === requestOrigin) return true
  if (env.SITE_URL && normalizeOrigin(env.SITE_URL) === origin) return true
  return false
}

async function verifyTurnstile(env: Env, token: string, remoteIp: string | null): Promise<boolean> {
  if (!env.TURNSTILE_SECRET_KEY) return false
  const form = new URLSearchParams()
  form.set('secret', env.TURNSTILE_SECRET_KEY)
  form.set('response', token)
  if (remoteIp) form.set('remoteip', remoteIp)

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form.toString(),
  })
  if (!res.ok) return false
  const data = (await res.json()) as { success?: boolean }
  return data.success === true
}

export const onRequestPost: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx

  try {
    // 1) Origin 확인
    if (!isAllowedOrigin(request, env)) {
      return json(403, { success: false, error: 'bad_origin' })
    }

    // 본문 크기 제한
    const raw = await request.text()
    if (raw.length > MAX_BODY_BYTES) {
      return json(400, { success: false, error: 'invalid_input' })
    }

    let parsed: unknown
    try {
      parsed = JSON.parse(raw)
    } catch {
      return json(400, { success: false, error: 'invalid_input' })
    }

    // 2) 서버 재검증 (허용값·길이·형식)
    const { ok, errors, value } = validateConsultation(parsed)
    if (!ok) {
      return json(400, { success: false, error: 'invalid_input', fieldErrors: errors })
    }

    // 3) Turnstile Siteverify (지시서 8.1: 서버 검증 필수)
    const remoteIp = request.headers.get('CF-Connecting-IP')
    const passed = await verifyTurnstile(env, value.turnstileToken, remoteIp)
    if (!passed) {
      return json(403, { success: false, error: 'turnstile_failed' })
    }

    const now = new Date()
    const nowIso = now.toISOString()
    const nowTs = Math.floor(now.getTime() / 1000)

    // 4) 최근 10분 내 같은 번호의 중복 접수 확인 (지시서 5.7)
    const dup = await env.DB.prepare(
      'SELECT id FROM consultations WHERE contact_phone = ?1 AND created_ts > ?2 LIMIT 1',
    )
      .bind(value.contact.phone, nowTs - 600)
      .first<{ id: string }>()
    if (dup) {
      return json(409, { success: false, error: 'duplicate' })
    }

    // 5) 저장 — 나중에 추가된 컬럼(서비스·파트너·진행 상태)이 없으면 먼저 만듭니다.
    //    실패해도 아래의 구버전 호환 저장으로 접수는 유지됩니다.
    await ensureSchema(env.DB).catch(() => {})
    const consultationId = generateConsultationId()
    const baseColumns = `id, applicant_type, space_type, region_sido, region_sigungu,
        area_range, exit_date, stage, concerns, materials,
        contact_name, contact_phone, contact_email, contact_method, contact_time,
        note, privacy_consent, privacy_consented_at, marketing_consent, marketing_consented_at,
        policy_version, source, created_at, created_ts`
    const baseValues = (note: string | null) => [
      consultationId,
      value.applicantType,
      value.spaceType,
      value.region.sido,
      value.region.sigungu,
      value.areaRange,
      value.exitDate || null,
      value.stage,
      JSON.stringify(value.concerns),
      JSON.stringify(value.materials),
      value.contact.name,
      value.contact.phone,
      value.contact.email || null,
      value.contact.method,
      value.contact.timeRange,
      note,
      1,
      nowIso,
      value.marketingConsent ? 1 : 0,
      value.marketingConsent ? nowIso : null,
      POLICY_VERSION,
      value.source,
      nowIso,
      nowTs,
    ]

    try {
      await env.DB.prepare(
        `INSERT INTO consultations (${baseColumns}, service_types, partner_info)
         VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,?18,?19,?20,?21,?22,?23,?24,?25,?26)`,
      )
        .bind(
          ...baseValues(value.note || null),
          JSON.stringify(value.serviceTypes),
          value.partner ? JSON.stringify(value.partner) : null,
        )
        .run()
    } catch (err) {
      // 0002 마이그레이션 적용 전 DB: 기존 컬럼만으로 저장하고 내용은 note 에 보존
      if (!isMissingColumnError(err)) throw err
      await env.DB.prepare(
        `INSERT INTO consultations (${baseColumns})
         VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,?18,?19,?20,?21,?22,?23,?24)`,
      )
        .bind(...baseValues(legacyNote(value)))
        .run()
    }

    // 6) 선택적 운영자 알림 — 개인정보 없는 최소 페이로드, 실패해도 접수는 유지 (지시서 8.5)
    if (env.LEAD_NOTIFICATION_URL) {
      ctx.waitUntil(
        fetch(env.LEAD_NOTIFICATION_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'new_consultation',
            consultationId,
            applicantType: value.applicantType,
            createdAt: nowIso,
          }),
        }).catch(() => {}),
      )
    }

    return json(200, { success: true, consultationId, receivedAt: nowIso })
  } catch (err) {
    // 개인정보가 섞이지 않게 오류 유형만 기록 (지시서 8.7)
    console.error(
      'consultations_error',
      err instanceof Error ? `${err.name}: ${err.message}` : 'unknown',
    )
    return json(500, { success: false, error: 'server' })
  }
}

/** POST 외 메서드는 405 */
export const onRequest: PagesFunction<Env> = async (ctx) => {
  if (ctx.request.method === 'POST') return ctx.next()
  return json(405, { success: false, error: 'method_not_allowed' }, { Allow: 'POST' })
}
