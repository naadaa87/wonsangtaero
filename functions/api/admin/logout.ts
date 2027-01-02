/** POST /api/admin/logout */
import { type Env, json } from '../../../server/core'
import { clearSessionCookie } from '../../../server/auth'

export const onRequestPost: PagesFunction<Env> = async () =>
  json(200, { success: true }, { 'Set-Cookie': clearSessionCookie() })
