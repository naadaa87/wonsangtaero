/** GET /api/admin/me — 관리자 기능이 켜져 있는지, 로그인되어 있는지 */
import { type Env, json } from '../../../server/core'
import { isAdminConfigured, isAuthed } from '../../../server/auth'

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) =>
  json(200, {
    success: true,
    configured: isAdminConfigured(env),
    authed: await isAuthed(request, env),
  })
