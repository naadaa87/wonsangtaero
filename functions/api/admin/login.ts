/** POST /api/admin/login — 비밀번호 확인 후 세션 쿠키 발급 */
import { type Env, json, kstDay, visitorHash } from '../../../server/core'
import {
  checkPassword,
  createSessionCookie,
  isAdminConfigured,
  recordAttempt,
  tooManyFailures,
} from '../../../server/auth'
import { ensureSchema } from '../../../server/schema'

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!isAdminConfigured(env)) return json(503, { success: false, error: 'not_configured' })

  await ensureSchema(env.DB)
  const who = await visitorHash(request, env, `login|${kstDay()}`)
  if (await tooManyFailures(env.DB, who)) {
    return json(429, { success: false, error: 'too_many_attempts' })
  }

  let password = ''
  try {
    const raw = await request.text()
    if (raw.length <= 1000) {
      const body = JSON.parse(raw) as { password?: unknown }
      if (typeof body.password === 'string') password = body.password
    }
  } catch {
    /* 형식이 잘못된 요청은 실패로 처리 */
  }

  const ok = password.length > 0 && (await checkPassword(env, password))
  await recordAttempt(env.DB, who, ok)
  if (!ok) return json(401, { success: false, error: 'wrong_password' })

  return json(200, { success: true }, { 'Set-Cookie': await createSessionCookie(env) })
}
