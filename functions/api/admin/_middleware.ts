/**
 * /api/admin/* 공통 관문.
 *  - 상태를 바꾸는 요청(POST·PATCH)은 같은 사이트에서 온 것만 받습니다.
 *  - 로그인·상태 확인·로그아웃을 뺀 나머지는 로그인 세션이 있어야 합니다.
 */
import { type Env, isAllowedOrigin, json } from '../../../server/core'
import { isAdminConfigured, isAuthed } from '../../../server/auth'
import { ensureSchema } from '../../../server/schema'

const OPEN_PATHS = new Set(['/api/admin/login', '/api/admin/logout', '/api/admin/me'])

export const onRequest: PagesFunction<Env> = async (ctx) => {
  const { request, env } = ctx
  try {
    const { pathname } = new URL(request.url)
    if (request.method !== 'GET' && request.method !== 'HEAD' && !isAllowedOrigin(request, env)) {
      return json(403, { success: false, error: 'bad_origin' })
    }
    if (!OPEN_PATHS.has(pathname)) {
      if (!isAdminConfigured(env)) return json(503, { success: false, error: 'not_configured' })
      if (!(await isAuthed(request, env))) return json(401, { success: false, error: 'unauthorized' })
      await ensureSchema(env.DB)
    }
    return await ctx.next()
  } catch (err) {
    console.error('admin_error', err instanceof Error ? `${err.name}: ${err.message}` : 'unknown')
    return json(500, { success: false, error: 'server' })
  }
}
