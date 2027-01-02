/**
 * 관리자 인증.
 * - 비밀번호는 Cloudflare Pages 환경 변수 ADMIN_PASSWORD 에만 둡니다 (코드·DB 에 저장하지 않음).
 * - 로그인에 성공하면 서명된 세션 쿠키(HttpOnly · Secure · SameSite=Strict, 12시간)를 발급합니다.
 * - 비밀번호를 바꾸면 기존 세션은 모두 무효가 됩니다.
 */
import { type Env, hmacHex, safeEqual } from './core'

const COOKIE_NAME = 'wsr_admin'
const SESSION_SECONDS = 12 * 60 * 60
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000
const MAX_FAILURES = 8

export const isAdminConfigured = (env: Env): boolean =>
  typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD.length >= 8

const sessionKey = (env: Env) => `wsr-admin-session|${env.ADMIN_PASSWORD}|${env.TURNSTILE_SECRET_KEY ?? ''}`

function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('Cookie') ?? ''
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=')
    if (key === name) return rest.join('=')
  }
  return null
}

export async function createSessionCookie(env: Env): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS
  const sig = await hmacHex(sessionKey(env), String(exp))
  return `${COOKIE_NAME}=${exp}.${sig}; Path=/api/admin; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`
}

export const clearSessionCookie = () =>
  `${COOKIE_NAME}=; Path=/api/admin; Max-Age=0; HttpOnly; Secure; SameSite=Strict`

export async function isAuthed(request: Request, env: Env): Promise<boolean> {
  if (!isAdminConfigured(env)) return false
  const token = readCookie(request, COOKIE_NAME)
  if (!token) return false
  const [expRaw, sig] = token.split('.')
  const exp = Number(expRaw)
  if (!sig || !Number.isFinite(exp) || exp < Date.now() / 1000) return false
  return safeEqual(await hmacHex(sessionKey(env), String(exp)), sig)
}

/** 비밀번호 비교 — 길이 차이가 드러나지 않도록 HMAC 값끼리 비교합니다. */
export async function checkPassword(env: Env, candidate: string): Promise<boolean> {
  if (!isAdminConfigured(env)) return false
  const key = sessionKey(env)
  const [a, b] = await Promise.all([hmacHex(key, candidate), hmacHex(key, env.ADMIN_PASSWORD!)])
  return safeEqual(a, b)
}

/** 같은 곳에서 최근 15분 동안 실패가 많으면 잠시 막습니다. */
export async function tooManyFailures(db: D1Database, who: string): Promise<boolean> {
  const since = Date.now() - ATTEMPT_WINDOW_MS
  const row = await db
    .prepare(`SELECT COUNT(*) AS n FROM admin_attempts WHERE who = ? AND ok = 0 AND ts > ?`)
    .bind(who, since)
    .first<{ n: number }>()
  return (row?.n ?? 0) >= MAX_FAILURES
}

export async function recordAttempt(db: D1Database, who: string, ok: boolean): Promise<void> {
  const now = Date.now()
  await db.batch([
    db.prepare(`INSERT INTO admin_attempts (ts, who, ok) VALUES (?, ?, ?)`).bind(now, who, ok ? 1 : 0),
    // 하루가 지난 기록은 정리
    db.prepare(`DELETE FROM admin_attempts WHERE ts < ?`).bind(now - 24 * 60 * 60 * 1000),
  ])
}
