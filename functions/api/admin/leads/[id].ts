/**
 * GET   /api/admin/leads/:id — 접수 상세
 * PATCH /api/admin/leads/:id — 진행 상태·관리 메모 수정
 */
import { type Env, json } from '../../../../server/core'
import { toDetail, type LeadRow } from '../../../../server/leads'
import { ADMIN_MEMO_MAX, isLeadStatus } from '../../../../shared/adminSchema'

const idOf = (params: Record<string, string | string[]>): string => {
  const id = typeof params.id === 'string' ? params.id : ''
  return /^WSR-\d{2}-[A-Z0-9]{6}$/.test(id) ? id : ''
}

async function load(db: D1Database, id: string) {
  return db.prepare(`SELECT * FROM consultations WHERE id = ?`).bind(id).first<LeadRow>()
}

export const onRequestGet: PagesFunction<Env> = async ({ env, params }) => {
  const id = idOf(params)
  const row = id ? await load(env.DB, id) : null
  if (!row) return json(404, { success: false, error: 'not_found' })
  return json(200, { success: true, lead: toDetail(row) })
}

export const onRequestPatch: PagesFunction<Env> = async ({ request, env, params }) => {
  const id = idOf(params)
  if (!id) return json(404, { success: false, error: 'not_found' })

  let body: { status?: unknown; memo?: unknown }
  try {
    const raw = await request.text()
    if (raw.length > ADMIN_MEMO_MAX * 4 + 200) return json(400, { success: false, error: 'invalid_input' })
    body = JSON.parse(raw) as typeof body
  } catch {
    return json(400, { success: false, error: 'invalid_input' })
  }

  const sets: string[] = []
  const binds: Array<string | null> = []
  if (body.status !== undefined) {
    if (!isLeadStatus(body.status)) return json(400, { success: false, error: 'invalid_input' })
    sets.push('status = ?', 'status_updated_at = ?')
    binds.push(body.status, new Date().toISOString())
  }
  if (body.memo !== undefined) {
    if (typeof body.memo !== 'string' || body.memo.length > ADMIN_MEMO_MAX) {
      return json(400, { success: false, error: 'invalid_input' })
    }
    sets.push('admin_memo = ?')
    binds.push(body.memo.trim() || null)
  }
  if (sets.length === 0) return json(400, { success: false, error: 'invalid_input' })

  const result = await env.DB.prepare(`UPDATE consultations SET ${sets.join(', ')} WHERE id = ?`)
    .bind(...binds, id)
    .run()
  if (!result.meta.changes) return json(404, { success: false, error: 'not_found' })

  const row = await load(env.DB, id)
  return json(200, { success: true, lead: row ? toDetail(row) : null })
}
