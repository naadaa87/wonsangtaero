/**
 * GET /api/admin/export — 접수 목록 CSV 내려받기 (목록과 같은 필터)
 * 엑셀에서 한글이 깨지지 않도록 BOM 을 붙입니다.
 */
import { type Env, kstDay } from '../../../server/core'
import { leadFilter, toDetail, type LeadRow } from '../../../server/leads'
import { LEAD_STATUSES } from '../../../shared/adminSchema'
import {
  APPLICANT_TYPES,
  AREA_RANGES,
  CONCERNS,
  CONTACT_METHODS,
  MATERIALS,
  SERVICE_TYPES,
  SPACE_TYPES,
  STAGES,
  TIME_RANGES,
  labelOf,
  type Option,
} from '../../../shared/consultationSchema'

const MAX_ROWS = 5000

/** 수식으로 해석될 수 있는 값은 앞에 작은따옴표를 붙여 무력화합니다 (CSV 인젝션 방지). */
function cell(value: string | null | undefined): string {
  let text = value ?? ''
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return `"${text.replace(/"/g, '""')}"`
}

const labels = (options: Option[], values: string[]) => values.map((v) => labelOf(options, v)).join(', ')

const kstTime = (iso: string) => {
  const time = Date.parse(iso)
  return Number.isNaN(time)
    ? iso
    : new Date(time + 9 * 3_600_000).toISOString().slice(0, 16).replace('T', ' ')
}

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const { where, binds } = leadFilter(new URL(request.url).searchParams)
  const result = await env.DB.prepare(
    `SELECT * FROM consultations ${where} ORDER BY created_ts DESC LIMIT ${MAX_ROWS}`,
  )
    .bind(...binds)
    .all<LeadRow>()

  const header = [
    '접수번호', '접수일시(한국시간)', '진행 상태', '신청 주체', '서비스', '공간 종류', '시·도', '시·군·구',
    '면적', '퇴거 예정일', '진행 단계', '고민', '보유 자료', '이름', '연락처', '이메일',
    '연락 방법', '연락 가능 시간', '남긴 내용', '파트너 정보', '신청 경로', '마케팅 동의', '관리 메모',
  ]
  const lines = [header.map(cell).join(',')]
  for (const row of result.results ?? []) {
    const lead = toDetail(row)
    lines.push(
      [
        lead.id,
        kstTime(lead.createdAt),
        labelOf([...LEAD_STATUSES], lead.status),
        labelOf(APPLICANT_TYPES, lead.applicantType),
        labels(SERVICE_TYPES, lead.serviceTypes),
        lead.applicantType === 'partner' ? '' : labelOf(SPACE_TYPES, lead.spaceType),
        lead.sido,
        lead.sigungu,
        lead.applicantType === 'partner' ? '' : labelOf(AREA_RANGES, lead.areaRange),
        lead.exitDate ?? '',
        lead.applicantType === 'partner' ? '' : labelOf(STAGES, lead.stage),
        labels(CONCERNS, lead.concerns),
        labels(MATERIALS, lead.materials),
        lead.name,
        lead.phone,
        lead.email ?? '',
        labelOf(CONTACT_METHODS, lead.contactMethod),
        labelOf(TIME_RANGES, lead.contactTime),
        lead.note ?? '',
        lead.partner ? JSON.stringify(lead.partner) : '',
        lead.source,
        lead.marketingConsent ? '동의' : '',
        lead.adminMemo,
      ]
        .map(cell)
        .join(','),
    )
  }

  return new Response('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="wonsangtaero-leads-${kstDay()}.csv"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
