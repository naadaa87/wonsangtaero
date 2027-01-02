/**
 * GET /api/admin/kpi?from=YYYY-MM-DD&to=YYYY-MM-DD
 *
 * 방문 통계(events)와 접수 건(consultations)을 합쳐 KPI 를 돌려줍니다.
 * 날짜는 한국 시간 기준이며, 같은 길이의 직전 기간을 함께 계산해 증감을 보여줍니다.
 */
import { type Env, addDays, isDay, json, kstDay, kstDayRange } from '../../../server/core'
import type { KpiResponse, KpiRow, KpiTotals } from '../../../shared/adminSchema'

const MAX_DAYS = 366

type Row = Record<string, string | number | null>

const num = (value: unknown): number => (typeof value === 'number' && Number.isFinite(value) ? value : 0)
const str = (value: unknown): string => (typeof value === 'string' ? value : '')

const TOTALS_SQL = `
  SELECT
    COALESCE(SUM(type = 'pageview'), 0) AS pageviews,
    COUNT(DISTINCT CASE WHEN type = 'pageview' THEN visitor END) AS visitors,
    COUNT(DISTINCT CASE WHEN type = 'pageview' THEN session END) AS sessions,
    COALESCE(SUM(type = 'cta_click'), 0) AS cta_clicks,
    COUNT(DISTINCT CASE WHEN type = 'cta_click' THEN session END) AS cta_sessions,
    COUNT(DISTINCT CASE WHEN type = 'apply_start' THEN session END) AS form_sessions,
    COUNT(DISTINCT CASE WHEN type = 'apply_step' AND label = '1' THEN session END) AS step1,
    COUNT(DISTINCT CASE WHEN type = 'apply_step' AND label = '2' THEN session END) AS step2,
    COUNT(DISTINCT CASE WHEN type = 'apply_step' AND label = '3' THEN session END) AS step3,
    COUNT(DISTINCT CASE WHEN type = 'apply_submit' THEN session END) AS submit_sessions,
    COALESCE(SUM(type = 'apply_error'), 0) AS errors
  FROM events WHERE day BETWEEN ?1 AND ?2`

const BOUNCE_SQL = `
  SELECT COUNT(*) AS bounces FROM (
    SELECT session FROM events WHERE type = 'pageview' AND day BETWEEN ?1 AND ?2
    GROUP BY session HAVING COUNT(*) = 1
  )`

const LEAD_TOTALS_SQL = `
  SELECT
    COALESCE(SUM(applicant_type <> 'partner'), 0) AS leads,
    COALESCE(SUM(applicant_type = 'partner'), 0) AS partner_leads
  FROM consultations WHERE created_ts BETWEEN ?1 AND ?2`

function totalsOf(events: Row | undefined, bounce: Row | undefined, leads: Row | undefined): KpiTotals {
  return {
    visitors: num(events?.visitors),
    sessions: num(events?.sessions),
    pageviews: num(events?.pageviews),
    bounces: num(bounce?.bounces),
    ctaClicks: num(events?.cta_clicks),
    ctaSessions: num(events?.cta_sessions),
    formSessions: num(events?.form_sessions),
    step1: num(events?.step1),
    step2: num(events?.step2),
    step3: num(events?.step3),
    submitSessions: num(events?.submit_sessions),
    errors: num(events?.errors),
    leads: num(leads?.leads),
    partnerLeads: num(leads?.partner_leads),
  }
}

const rows = (list: Row[] | undefined, key = 'k', value = 'n'): KpiRow[] =>
  (list ?? []).map((row) => ({ key: str(row[key]) || '(없음)', value: num(row[value]) }))

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url)
  const today = kstDay()
  let to = url.searchParams.get('to')
  let from = url.searchParams.get('from')
  if (!isDay(to) || to > today) to = today
  if (!isDay(from) || from > to) from = addDays(to, -29)
  if (from < addDays(to, -(MAX_DAYS - 1))) from = addDays(to, -(MAX_DAYS - 1))

  const days = Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) + 1
  const prevTo = addDays(from, -1)
  const prevFrom = addDays(prevTo, -(days - 1))

  const cur = kstDayRange(from, to)
  const prev = kstDayRange(prevFrom, prevTo)
  const sec = (ms: number) => Math.floor(ms / 1000)

  const db = env.DB
  const ev = (sql: string, a = from, b = to) => db.prepare(sql).bind(a, b)
  const leads = (sql: string, range = cur) => db.prepare(sql).bind(sec(range.start), sec(range.end))

  const results = await db.batch<Row>([
    /* 0 */ ev(TOTALS_SQL),
    /* 1 */ ev(TOTALS_SQL, prevFrom, prevTo),
    /* 2 */ ev(BOUNCE_SQL),
    /* 3 */ ev(BOUNCE_SQL, prevFrom, prevTo),
    /* 4 */ leads(LEAD_TOTALS_SQL),
    /* 5 */ leads(LEAD_TOTALS_SQL, prev),
    /* 6 일별 방문 */ ev(`
      SELECT day,
        COUNT(DISTINCT visitor) AS visitors,
        COUNT(DISTINCT session) AS sessions,
        COUNT(*) AS pageviews
      FROM events WHERE type = 'pageview' AND day BETWEEN ?1 AND ?2 GROUP BY day`),
    /* 7 일별 접수 */ leads(`
      SELECT date(created_ts + 32400, 'unixepoch') AS day, COUNT(*) AS n
      FROM consultations WHERE created_ts BETWEEN ?1 AND ?2 GROUP BY day`),
    /* 8 인기 페이지 */ ev(`
      SELECT path, COUNT(*) AS views, COUNT(DISTINCT session) AS sessions
      FROM events WHERE type = 'pageview' AND day BETWEEN ?1 AND ?2
      GROUP BY path ORDER BY views DESC LIMIT 30`),
    /* 9 랜딩 페이지 */ ev(`
      SELECT path AS k, COUNT(*) AS n
      FROM events WHERE type = 'pageview' AND is_entry = 1 AND day BETWEEN ?1 AND ?2
      GROUP BY path ORDER BY n DESC LIMIT 15`),
    /* 10 유입 채널 */ ev(`
      SELECT channel AS k,
        COUNT(DISTINCT CASE WHEN type = 'pageview' THEN session END) AS n,
        COUNT(DISTINCT CASE WHEN type = 'apply_submit' THEN session END) AS submits
      FROM events WHERE day BETWEEN ?1 AND ?2 GROUP BY channel ORDER BY n DESC`),
    /* 11 검색엔진·AI·소셜 */ ev(`
      SELECT ref_engine AS k, channel, COUNT(DISTINCT session) AS n
      FROM events WHERE type = 'pageview' AND ref_engine IS NOT NULL AND day BETWEEN ?1 AND ?2
      GROUP BY ref_engine, channel ORDER BY n DESC LIMIT 30`),
    /* 12 추천 사이트 */ ev(`
      SELECT ref_host AS k, COUNT(DISTINCT session) AS n
      FROM events WHERE type = 'pageview' AND channel = 'referral' AND day BETWEEN ?1 AND ?2
      GROUP BY ref_host ORDER BY n DESC LIMIT 15`),
    /* 13 캠페인 */ ev(`
      SELECT utm_source, utm_medium, utm_campaign, COUNT(DISTINCT session) AS n
      FROM events WHERE type = 'pageview' AND utm_source IS NOT NULL AND day BETWEEN ?1 AND ?2
      GROUP BY utm_source, utm_medium, utm_campaign ORDER BY n DESC LIMIT 15`),
    /* 14 기기 */ ev(`
      SELECT device AS k, COUNT(DISTINCT session) AS n
      FROM events WHERE type = 'pageview' AND day BETWEEN ?1 AND ?2 GROUP BY device ORDER BY n DESC`),
    /* 15 시간대 */ ev(`
      SELECT CAST(((ts + 32400000) / 3600000) % 24 AS INTEGER) AS k, COUNT(*) AS n
      FROM events WHERE type = 'pageview' AND day BETWEEN ?1 AND ?2 GROUP BY k ORDER BY k`),
    /* 16 신청 버튼 위치 */ ev(`
      SELECT label AS k, COUNT(*) AS n
      FROM events WHERE type = 'cta_click' AND day BETWEEN ?1 AND ?2
      GROUP BY label ORDER BY n DESC LIMIT 20`),
    /* 17 콘텐츠 이용 */ ev(`
      SELECT label AS k, COUNT(*) AS n
      FROM events WHERE type = 'action' AND day BETWEEN ?1 AND ?2
      GROUP BY label ORDER BY n DESC LIMIT 20`),
    /* 18 접수 오류 */ ev(`
      SELECT label AS k, COUNT(*) AS n
      FROM events WHERE type = 'apply_error' AND day BETWEEN ?1 AND ?2
      GROUP BY label ORDER BY n DESC LIMIT 10`),
    /* 19 신청 주체 */ leads(`
      SELECT applicant_type AS k, COUNT(*) AS n FROM consultations
      WHERE created_ts BETWEEN ?1 AND ?2 GROUP BY applicant_type ORDER BY n DESC`),
    /* 20 지역 */ leads(`
      SELECT region_sido AS k, COUNT(*) AS n FROM consultations
      WHERE created_ts BETWEEN ?1 AND ?2 GROUP BY region_sido ORDER BY n DESC`),
    /* 21 신청 경로 */ leads(`
      SELECT source AS k, COUNT(*) AS n FROM consultations
      WHERE created_ts BETWEEN ?1 AND ?2 GROUP BY source ORDER BY n DESC`),
    /* 22 진행 상태 */ leads(`
      SELECT status AS k, COUNT(*) AS n FROM consultations
      WHERE created_ts BETWEEN ?1 AND ?2 GROUP BY status ORDER BY n DESC`),
    /* 23 서비스 (JSON 배열을 풀어서 집계) */ leads(`
      SELECT service_types AS k FROM consultations
      WHERE created_ts BETWEEN ?1 AND ?2 AND service_types IS NOT NULL LIMIT 5000`),
    /* 24 수집 시작일 */ db.prepare(`SELECT MIN(day) AS k FROM events`),
  ])
  const r = (index: number) => results[index].results ?? []

  // 일별 추이 — 빈 날짜는 0 으로 채웁니다
  const visitByDay = new Map(r(6).map((row) => [str(row.day), row]))
  const leadByDay = new Map(r(7).map((row) => [str(row.day), num(row.n)]))
  const daily: KpiResponse['daily'] = []
  for (let day = from; day <= to; day = addDays(day, 1)) {
    const row = visitByDay.get(day)
    daily.push({
      day,
      visitors: num(row?.visitors),
      sessions: num(row?.sessions),
      pageviews: num(row?.pageviews),
      leads: leadByDay.get(day) ?? 0,
    })
  }

  // 서비스별 집계
  const serviceCount = new Map<string, number>()
  for (const row of r(23)) {
    try {
      for (const value of JSON.parse(str(row.k)) as unknown[]) {
        if (typeof value === 'string') serviceCount.set(value, (serviceCount.get(value) ?? 0) + 1)
      }
    } catch {
      /* 형식이 다른 옛 데이터는 건너뜁니다 */
    }
  }

  // 시간대는 0~23시를 모두 채웁니다
  const hourMap = new Map(r(15).map((row) => [num(row.k), num(row.n)]))
  const hours: KpiRow[] = Array.from({ length: 24 }, (_, hour) => ({
    key: String(hour),
    value: hourMap.get(hour) ?? 0,
  }))

  const body: KpiResponse = {
    success: true,
    range: { from, to, prevFrom, prevTo, days },
    totals: totalsOf(r(0)[0], r(2)[0], r(4)[0]),
    previous: totalsOf(r(1)[0], r(3)[0], r(5)[0]),
    daily,
    pages: r(8).map((row) => ({ path: str(row.path), views: num(row.views), sessions: num(row.sessions) })),
    landings: rows(r(9)),
    channels: r(10)
      .map((row) => ({ key: str(row.k), sessions: num(row.n), submits: num(row.submits) }))
      .filter((row) => row.sessions > 0 || row.submits > 0),
    engines: r(11).map((row) => ({ key: str(row.k), channel: str(row.channel), sessions: num(row.n) })),
    referrers: rows(r(12)),
    campaigns: r(13).map((row) => ({
      source: str(row.utm_source),
      medium: str(row.utm_medium),
      campaign: str(row.utm_campaign),
      sessions: num(row.n),
    })),
    devices: rows(r(14)),
    hours,
    ctas: rows(r(16)),
    actions: rows(r(17)),
    errors: rows(r(18)),
    leadBy: {
      applicant: rows(r(19)),
      service: [...serviceCount.entries()]
        .map(([key, value]) => ({ key, value }))
        .sort((a, b) => b.value - a.value),
      region: rows(r(20)),
      source: rows(r(21)),
      status: rows(r(22)),
    },
    firstEventDay: str(r(24)[0]?.k) || null,
  }
  return json(200, body)
}
