/**
 * POST /api/track — 방문 통계 수집 (자체 수집, 쿠키 없음)
 *
 * 저장하는 것: 페이지 경로, 이벤트 종류, 유입 경로(도메인·utm), 기기 종류,
 *              하루마다 바뀌는 익명 방문자 값, 탭을 닫으면 사라지는 세션 값
 * 저장하지 않는 것: IP 원문, 이름·연락처, 폼 입력 내용, 쿠키
 *
 * 실패해도 화면 동작에 영향을 주지 않도록 항상 204 로 응답합니다.
 */
import { type Env, isAllowedOrigin, kstDay, visitorHash } from '../../server/core'
import { ensureSchema } from '../../server/schema'
import { classify, deviceOf, isBot } from '../../server/traffic'

const TYPES = new Set([
  'pageview',
  'cta_click',
  'apply_start',
  'apply_step',
  'apply_submit',
  'apply_error',
  'action',
])

const done = () => new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } })

const clean = (value: unknown, max: number, pattern: RegExp): string => {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim().slice(0, max)
  return pattern.test(trimmed) ? trimmed : ''
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    if (!isAllowedOrigin(request, env)) return done()
    const ua = request.headers.get('User-Agent') ?? ''
    if (isBot(ua)) return done()

    const raw = await request.text()
    if (raw.length > 2000) return done()
    const body = JSON.parse(raw) as Record<string, unknown>

    const type = typeof body.t === 'string' ? body.t : ''
    if (!TYPES.has(type)) return done()

    const path = clean(body.p, 120, /^\/[\w\-./가-힣%]*$/)
    const session = clean(body.s, 32, /^[a-z0-9]{8,32}$/)
    if (!path || !session || path.startsWith('/admin') || path.startsWith('/api')) return done()

    const label = clean(body.l, 60, /^[\w\-:.가-힣 ]*$/) || null
    const utmSource = clean(body.us, 60, /^[\w\-.가-힣]*$/)
    const utmMedium = clean(body.um, 60, /^[\w\-.가-힣]*$/)
    const utmCampaign = clean(body.uc, 80, /^[\w\-.가-힣 ]*$/)
    const traffic = classify({
      refHost: clean(body.r, 100, /^[a-z0-9.-]*$/i),
      ownHost: new URL(request.url).hostname,
      utmSource,
      utmMedium,
    })

    const now = Date.now()
    const day = kstDay(now)
    const visitor = await visitorHash(request, env, day)

    await ensureSchema(env.DB)
    await env.DB.prepare(
      `INSERT INTO events
        (ts, day, type, path, visitor, session, is_entry, channel, ref_host, ref_engine,
         utm_source, utm_medium, utm_campaign, device, label)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        now,
        day,
        type,
        path,
        visitor,
        session,
        type === 'pageview' && body.e === 1 ? 1 : 0,
        traffic.channel,
        traffic.refHost,
        traffic.engine,
        utmSource || null,
        utmMedium || null,
        utmCampaign || null,
        deviceOf(ua),
        label,
      )
      .run()
  } catch (err) {
    console.error('track_error', err instanceof Error ? `${err.name}: ${err.message}` : 'unknown')
  }
  return done()
}

export const onRequest: PagesFunction<Env> = async (ctx) => {
  if (ctx.request.method === 'POST') return ctx.next()
  return new Response(null, { status: 405, headers: { Allow: 'POST' } })
}
