/** GET /api/admin/leads — 접수 목록 (기간·구분·상태·검색어, 50건씩) */
import { type Env, json } from '../../../../server/core'
import { leadFilter, toSummary, type LeadRow } from '../../../../server/leads'

const PAGE_SIZE = 50

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const params = new URL(request.url).searchParams
  const page = Math.max(1, Math.min(500, Number(params.get('page')) || 1))
  const { where, binds } = leadFilter(params)

  const [count, list, statusCounts] = await env.DB.batch<LeadRow>([
    env.DB.prepare(`SELECT COUNT(*) AS n FROM consultations ${where}`).bind(...binds),
    env.DB.prepare(
      `SELECT * FROM consultations ${where} ORDER BY created_ts DESC LIMIT ${PAGE_SIZE} OFFSET ?`,
    ).bind(...binds, (page - 1) * PAGE_SIZE),
    env.DB.prepare(`SELECT status AS k, COUNT(*) AS n FROM consultations GROUP BY status`),
  ])

  return json(200, {
    success: true,
    total: Number(count.results?.[0]?.n ?? 0),
    page,
    pageSize: PAGE_SIZE,
    items: (list.results ?? []).map(toSummary),
    statusCounts: Object.fromEntries(
      (statusCounts.results ?? []).map((row) => [String(row.k || 'new'), Number(row.n ?? 0)]),
    ),
  })
}
