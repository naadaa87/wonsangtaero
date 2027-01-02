/** 접수 건 조회 공용 코드 (목록·상세·내보내기) */
import { isDay, kstDayRange } from './core'
import { isLeadStatus, type LeadDetail, type LeadSummary } from '../shared/adminSchema'

export type LeadRow = Record<string, string | number | null>

const str = (value: unknown): string => (typeof value === 'string' ? value : '')

function parseList(value: unknown): string[] {
  try {
    const parsed = JSON.parse(str(value)) as unknown
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

/**
 * 0002 컬럼이 없던 시기에 접수된 건은 서비스·파트너 정보가 note 앞에 적혀 있습니다.
 * ([서비스] a, b / [파트너 지원] {json}) — 그 내용을 다시 꺼내 같은 형태로 보여줍니다.
 */
function fromLegacyNote(note: string): { services: string[]; partner: Record<string, unknown> | null; rest: string } {
  const [first, ...others] = note.split('\n')
  if (first.startsWith('[서비스] ')) {
    return {
      services: first.slice(6).split(',').map((s) => s.trim()).filter(Boolean),
      partner: null,
      rest: others.join('\n'),
    }
  }
  if (first.startsWith('[파트너 지원] ')) {
    try {
      return {
        services: [],
        partner: JSON.parse(first.slice(9)) as Record<string, unknown>,
        rest: others.join('\n'),
      }
    } catch {
      /* 그대로 둡니다 */
    }
  }
  return { services: [], partner: null, rest: note }
}

export function toSummary(row: LeadRow): LeadSummary {
  const legacy = fromLegacyNote(str(row.note))
  const services = parseList(row.service_types)
  return {
    id: str(row.id),
    createdAt: str(row.created_at),
    applicantType: str(row.applicant_type),
    spaceType: str(row.space_type),
    sido: str(row.region_sido),
    sigungu: str(row.region_sigungu),
    areaRange: str(row.area_range),
    exitDate: str(row.exit_date) || null,
    serviceTypes: services.length > 0 ? services : legacy.services,
    name: str(row.contact_name),
    phone: str(row.contact_phone),
    status: str(row.status) || 'new',
    source: str(row.source),
  }
}

export function toDetail(row: LeadRow): LeadDetail {
  const legacy = fromLegacyNote(str(row.note))
  let partner: Record<string, unknown> | null = legacy.partner
  if (str(row.partner_info)) {
    try {
      partner = JSON.parse(str(row.partner_info)) as Record<string, unknown>
    } catch {
      /* 그대로 둡니다 */
    }
  }
  return {
    ...toSummary(row),
    stage: str(row.stage),
    concerns: parseList(row.concerns),
    materials: parseList(row.materials),
    email: str(row.contact_email) || null,
    contactMethod: str(row.contact_method),
    contactTime: str(row.contact_time),
    note: legacy.rest || null,
    partner,
    marketingConsent: row.marketing_consent === 1,
    policyVersion: str(row.policy_version),
    adminMemo: str(row.admin_memo),
    statusUpdatedAt: str(row.status_updated_at) || null,
  }
}

/** 목록·내보내기 공용 필터 → WHERE 절 */
export function leadFilter(params: URLSearchParams): { where: string; binds: Array<string | number> } {
  const clauses: string[] = []
  const binds: Array<string | number> = []

  const from = params.get('from')
  const to = params.get('to')
  if (isDay(from) && isDay(to) && from <= to) {
    const range = kstDayRange(from, to)
    clauses.push('created_ts BETWEEN ? AND ?')
    binds.push(Math.floor(range.start / 1000), Math.floor(range.end / 1000))
  }

  const kind = params.get('kind')
  if (kind === 'customer') clauses.push(`applicant_type <> 'partner'`)
  if (kind === 'partner') clauses.push(`applicant_type = 'partner'`)

  const status = params.get('status')
  if (isLeadStatus(status)) {
    clauses.push('status = ?')
    binds.push(status)
  }

  const q = (params.get('q') ?? '').trim().slice(0, 40)
  if (q) {
    const digits = q.replace(/\D/g, '')
    const like = `%${q.replace(/[%_]/g, '')}%`
    clauses.push(
      `(id LIKE ? OR contact_name LIKE ? OR region_sigungu LIKE ?${digits.length >= 4 ? ' OR contact_phone LIKE ?' : ''})`,
    )
    binds.push(like, like, like)
    if (digits.length >= 4) binds.push(`%${digits}%`)
  }

  return { where: clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '', binds }
}
