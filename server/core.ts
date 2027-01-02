/**
 * Pages Functions 공용 도구 (환경 타입, 응답, 출처 확인, 시간, 해시).
 * functions/ 아래 파일은 모두 라우트가 되므로, 공용 코드는 이 server/ 폴더에 둡니다.
 */

export interface Env {
  DB: D1Database
  TURNSTILE_SECRET_KEY: string
  /** 관리자 화면 비밀번호. 설정하지 않으면 /admin 은 잠긴 채로 안내만 보여줍니다. */
  ADMIN_PASSWORD?: string
  /** 방문자 익명 해시용 소금값(선택). 없으면 TURNSTILE_SECRET_KEY 를 씁니다. */
  ANALYTICS_SALT?: string
  LEAD_NOTIFICATION_URL?: string
  SITE_URL?: string
}

export const apiHeaders: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Robots-Tag': 'noindex, nofollow',
}

export const json = (status: number, body: unknown, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { ...apiHeaders, ...extra } })

function normalizeOrigin(value: string): string {
  try {
    return new URL(value).origin
  } catch {
    return ''
  }
}

/** 같은 사이트에서 온 요청인지 확인합니다 (Origin 헤더 기준). */
export function isAllowedOrigin(request: Request, env: Env): boolean {
  const origin = request.headers.get('Origin')
  if (!origin) return false
  if (origin === new URL(request.url).origin) return true
  if (env.SITE_URL && normalizeOrigin(env.SITE_URL) === origin) return true
  return false
}

const KST_OFFSET_MS = 9 * 60 * 60 * 1000

/** 한국 시간 기준 날짜(YYYY-MM-DD). 통계의 하루 경계는 한국 시간입니다. */
export function kstDay(ts: number = Date.now()): string {
  return new Date(ts + KST_OFFSET_MS).toISOString().slice(0, 10)
}

/** 한국 시간 날짜의 시작·끝을 epoch ms 로 */
export function kstDayRange(from: string, to: string): { start: number; end: number } {
  return {
    start: Date.parse(`${from}T00:00:00+09:00`),
    end: Date.parse(`${to}T23:59:59.999+09:00`),
  }
}

export const isDay = (value: string | null): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value))

/** YYYY-MM-DD 에 일수를 더합니다 (음수 가능). */
export function addDays(day: string, delta: number): string {
  const date = new Date(`${day}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + delta)
  return date.toISOString().slice(0, 10)
}

export async function hmacHex(key: string, message: string): Promise<string> {
  const enc = new TextEncoder()
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(key),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )
  const sig = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(message))
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** 길이가 같은 두 문자열을 일정한 시간에 비교합니다. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

/** 요청자의 IP 를 그대로 저장하지 않기 위한 익명 해시 (하루마다 달라집니다). */
export async function visitorHash(request: Request, env: Env, day: string): Promise<string> {
  const ip = request.headers.get('CF-Connecting-IP') ?? ''
  const ua = request.headers.get('User-Agent') ?? ''
  const salt = env.ANALYTICS_SALT || env.TURNSTILE_SECRET_KEY || 'wsr'
  return (await hmacHex(salt, `${day}|${ip}|${ua}`)).slice(0, 16)
}
