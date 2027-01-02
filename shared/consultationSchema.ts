/**
 * 상담 접수 데이터의 단일 기준 스키마.
 * - 프론트(src)에서는 선택지 라벨과 클라이언트 검증에 사용합니다.
 * - Pages Function(functions/api/consultations.ts)에서는 서버 검증에 사용합니다.
 * 선택지를 수정할 때 이 파일만 고치면 양쪽에 함께 반영됩니다.
 */

/** 약관·개인정보 문서 버전. 문서를 개정하면 이 값을 함께 올립니다. */
export const POLICY_VERSION = '2027-01-02.draft'

export type Option = { value: string; label: string; description?: string }

export const APPLICANT_TYPES: Option[] = [
  { value: 'tenant', label: '임차인', description: '퇴거·이전·폐업을 준비하는 매장·사무실' },
  { value: 'landlord', label: '임대인', description: '공간을 돌려받거나 공실을 정비하려는 건물주' },
  { value: 'manager', label: '관리자·PM', description: '건물 관리·자산관리 담당자' },
  { value: 'franchise', label: '프랜차이즈 본사', description: '가맹점 폐점·이전을 관리하는 본사' },
  { value: 'interior', label: '인테리어 업체', description: '시공 전에 기존 시설 철거가 필요한 업체' },
  { value: 'partner', label: '파트너 지원', description: '철거·원상복구 시공팀으로 등록하려는 업체' },
  { value: 'etc', label: '기타', description: '위에 해당하지 않는 경우' },
]

/** 파트너 지원 여부 — 폼 단계와 검증 항목이 달라집니다. */
export const PARTNER_APPLICANT = 'partner'

/** 필요한 서비스 (고객 신청, 복수 선택) */
export const SERVICE_TYPES: Option[] = [
  { value: 'restoration', label: '상가·사무실 원상복구' },
  { value: 'demolition', label: '인테리어 철거' },
  { value: 'signage', label: '간판·외부 시설물 철거' },
  { value: 'waste', label: '폐기물·집기 처리' },
  { value: 'vacancy', label: '공실 정비' },
  { value: 'plus', label: '플러스 서비스' },
  { value: 'unsure', label: '아직 잘 모르겠어요' },
]

/** 파트너 지원 선택지 */
export const PARTNER_TRADES: Option[] = [
  { value: 'demolition', label: '철거' },
  { value: 'ceiling', label: '천장(텍스·경량)' },
  { value: 'floor', label: '바닥' },
  { value: 'paint', label: '도장' },
  { value: 'electric', label: '전기' },
  { value: 'plumbing', label: '설비·배관' },
  { value: 'signage', label: '간판' },
  { value: 'waste', label: '폐기물 수집·운반' },
  { value: 'interior', label: '실내건축 전반' },
]

export const PARTNER_TEAM_SIZES: Option[] = [
  { value: '1_2', label: '1–2명' },
  { value: '3_5', label: '3–5명' },
  { value: '6_10', label: '6–10명' },
  { value: 'over_10', label: '11명 이상' },
]

export const PARTNER_BIZ_TYPES: Option[] = [
  { value: 'corp', label: '법인사업자' },
  { value: 'sole', label: '개인사업자' },
  { value: 'none', label: '사업자 등록 전' },
]

export const PARTNER_LICENSES: Option[] = [
  { value: 'registered', label: '건설업 등록이 있습니다' },
  { value: 'preparing', label: '등록을 준비하고 있습니다' },
  { value: 'none', label: '등록이 없습니다' },
]

export const PARTNER_EXPERIENCES: Option[] = [
  { value: 'under_3', label: '3년 미만' },
  { value: '3_10', label: '3–10년' },
  { value: 'over_10', label: '10년 이상' },
]

export const PARTNER_INSURANCES: Option[] = [
  { value: 'liability', label: '영업배상책임보험' },
  { value: 'workers', label: '산재·근재보험' },
  { value: 'none', label: '가입한 보험이 없습니다' },
]

export const SPACE_TYPES: Option[] = [
  { value: 'restaurant', label: '음식점' },
  { value: 'cafe', label: '카페' },
  { value: 'office', label: '사무실' },
  { value: 'clinic_beauty', label: '병원·뷰티' },
  { value: 'education', label: '교육' },
  { value: 'retail', label: '소매점' },
  { value: 'etc', label: '기타' },
]

export const AREA_RANGES: Option[] = [
  { value: 'under_20', label: '20평 미만' },
  { value: '20_50', label: '20–50평' },
  { value: '51_100', label: '51–100평' },
  { value: '101_150', label: '101–150평' },
  { value: 'over_150', label: '150평 초과' },
  { value: 'unknown', label: '잘 모르겠어요' },
]

export const STAGES: Option[] = [
  { value: 'considering', label: '퇴거를 검토 중입니다' },
  { value: 'requested', label: '임대인 요구를 받은 상태입니다' },
  { value: 'quoting', label: '견적을 받고 있는 상태입니다' },
  { value: 'construction', label: '공사 직전 또는 진행 중입니다' },
  { value: 'settlement', label: '완료검수·정산 단계입니다' },
  { value: 'dispute', label: '의견 차이 또는 분쟁이 있는 상태입니다' },
]

export const CONCERNS: Option[] = [
  { value: 'scope', label: '어디까지 복구해야 할지 모르겠습니다' },
  { value: 'excessive', label: '임대인의 요구 범위가 과도하다고 느낍니다' },
  { value: 'quote', label: '업체별 견적을 비교하기 어렵습니다' },
  { value: 'extra_cost', label: '추가비용 또는 일정 지연이 걱정됩니다' },
  { value: 'deposit', label: '보증금 정산이 걱정됩니다' },
  { value: 'subsidy', label: '지원금 가능 여부가 궁금합니다' },
  { value: 'special_work', label: '석면·소방·전기·설비 등 전문 확인이 필요합니다' },
  { value: 'agreement', label: '임대인과 연락 또는 합의가 어렵습니다' },
  { value: 'schedule', label: '퇴거일까지 일정이 촉박합니다' },
  { value: 'contractor', label: '믿고 맡길 업체를 찾기 어렵습니다' },
]

export const MATERIALS: Option[] = [
  { value: 'lease', label: '임대차계약서·특약' },
  { value: 'move_in_photos', label: '입주 당시 사진' },
  { value: 'approval_docs', label: '인테리어 승인·변경 자료' },
  { value: 'landlord_request', label: '임대인 요구 내용' },
  { value: 'quotes', label: '기존 견적서' },
]

export const CONTACT_METHODS: Option[] = [
  { value: 'phone', label: '전화' },
  { value: 'sms', label: '문자' },
  { value: 'email', label: '이메일' },
]

export const TIME_RANGES: Option[] = [
  { value: 'morning', label: '오전 (9–12시)' },
  { value: 'afternoon', label: '오후 (12–18시)' },
  { value: 'evening', label: '저녁 (18–20시)' },
  { value: 'anytime', label: '언제든 괜찮아요' },
]

export const SIDO_LIST = [
  '서울', '경기', '인천', '부산', '대구', '대전', '광주', '울산', '세종',
  '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
] as const

export const APPLY_SOURCES = [
  'hero', 'header', 'audience', 'final', 'mobile_bar', 'complete', 'notfound', 'direct',
  'support', 'support_hero', 'support_calc', 'support_final', 'home_subsidy', 'menu',
  'services', 'service_detail', 'partners', 'guide', 'home_partner', 'home_plus',
] as const

/** 파트너 지원 정보 (applicantType 이 partner 일 때만 채워집니다) */
export interface PartnerInput {
  company: string
  trades: string[]
  teamSize: string
  bizType: string
  license: string
  experience: string
  insurances: string[]
}

/** 접수 API로 전송되는 페이로드 형태 */
export interface ConsultationInput {
  applicantType: string
  serviceTypes: string[]
  partner: PartnerInput | null
  spaceType: string
  region: { sido: string; sigungu: string }
  areaRange: string
  exitDate: string // YYYY-MM-DD 또는 빈 문자열(미정)
  stage: string
  concerns: string[]
  materials: string[]
  contact: {
    name: string
    phone: string // 숫자만
    email: string
    method: string
    timeRange: string
  }
  note: string
  privacyConsent: boolean
  marketingConsent: boolean
  source: string
  policyVersion: string
  turnstileToken: string
}

export type FieldErrors = Partial<Record<
  | 'applicantType' | 'spaceType' | 'sido' | 'sigungu' | 'areaRange' | 'exitDate'
  | 'stage' | 'concerns' | 'materials' | 'name' | 'phone' | 'email'
  | 'method' | 'timeRange' | 'note' | 'privacyConsent' | 'turnstileToken'
  | 'serviceTypes' | 'company' | 'trades' | 'teamSize' | 'bizType' | 'license'
  | 'experience' | 'insurances',
  string
>>

const has = (options: Option[], value: unknown): value is string =>
  typeof value === 'string' && options.some((o) => o.value === value)

export const normalizePhone = (raw: string): string => raw.replace(/\D/g, '')

export const isValidPhone = (digits: string): boolean =>
  /^01[016789]\d{7,8}$/.test(digits)

export const isValidEmail = (email: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)

const isValidDate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

const asString = (v: unknown, max: number): string =>
  typeof v === 'string' ? v.trim().slice(0, max) : ''

/**
 * 클라이언트·서버 공통 검증.
 * 성공 시 정규화된 값(value)을 함께 반환합니다.
 */
export function validateConsultation(data: unknown): {
  ok: boolean
  errors: FieldErrors
  value: ConsultationInput
} {
  const errors: FieldErrors = {}
  const d = (typeof data === 'object' && data !== null ? data : {}) as Record<string, unknown>
  const region = (typeof d.region === 'object' && d.region !== null ? d.region : {}) as Record<string, unknown>
  const contact = (typeof d.contact === 'object' && d.contact !== null ? d.contact : {}) as Record<string, unknown>

  const pickList = (options: Option[], raw: unknown): { list: string[]; clean: boolean } => {
    const arr = Array.isArray(raw) ? raw : []
    const list = arr.filter((v): v is string => has(options, v))
    return { list: [...new Set(list)], clean: arr.length === list.length }
  }

  // 1단계 — 신청 주체
  if (!has(APPLICANT_TYPES, d.applicantType)) errors.applicantType = '신청 주체를 선택해 주세요.'
  const isPartner = d.applicantType === PARTNER_APPLICANT

  // 공통 — 지역 (고객: 현장 위치 / 파트너: 주 활동 지역)
  const sido = asString(region.sido, 10)
  if (!(SIDO_LIST as readonly string[]).includes(sido)) errors.sido = '시·도를 선택해 주세요.'

  const sigungu = asString(region.sigungu, 30)
  if (sigungu.length < 1) errors.sigungu = '시·군·구를 입력해 주세요.'

  let serviceTypes: string[] = []
  let concerns: string[] = []
  let materials: string[] = []
  let exitDate = ''
  let partner: PartnerInput | null = null

  if (isPartner) {
    // 파트너 2~3단계 — 업체 정보, 자격·실적
    const p = (typeof d.partner === 'object' && d.partner !== null ? d.partner : {}) as Record<string, unknown>

    const trades = pickList(PARTNER_TRADES, p.trades)
    if (trades.list.length < 1) errors.trades = '주 공종을 1개 이상 선택해 주세요.'
    if (!trades.clean) errors.trades = '선택값을 다시 확인해 주세요.'

    if (!has(PARTNER_TEAM_SIZES, p.teamSize)) errors.teamSize = '팀 규모를 선택해 주세요.'
    if (!has(PARTNER_BIZ_TYPES, p.bizType)) errors.bizType = '사업자 형태를 선택해 주세요.'
    if (!has(PARTNER_LICENSES, p.license)) errors.license = '건설업 등록 여부를 선택해 주세요.'
    if (!has(PARTNER_EXPERIENCES, p.experience)) errors.experience = '경력을 선택해 주세요.'

    const insurances = pickList(PARTNER_INSURANCES, p.insurances)
    if (insurances.list.length < 1) errors.insurances = '보험 가입 현황을 선택해 주세요.'
    if (!insurances.clean) errors.insurances = '선택값을 다시 확인해 주세요.'

    partner = {
      company: asString(p.company, 60),
      trades: trades.list,
      teamSize: String(p.teamSize ?? ''),
      bizType: String(p.bizType ?? ''),
      license: String(p.license ?? ''),
      experience: String(p.experience ?? ''),
      insurances: insurances.list,
    }
  } else {
    // 고객 2단계 — 필요한 서비스와 현장 정보
    const services = pickList(SERVICE_TYPES, d.serviceTypes)
    if (services.list.length < 1) errors.serviceTypes = '필요한 서비스를 1개 이상 선택해 주세요.'
    if (!services.clean) errors.serviceTypes = '선택값을 다시 확인해 주세요.'
    serviceTypes = services.list

    if (!has(SPACE_TYPES, d.spaceType)) errors.spaceType = '공간 업종을 선택해 주세요.'
    if (!has(AREA_RANGES, d.areaRange)) errors.areaRange = '면적 구간을 선택해 주세요.'

    exitDate = asString(d.exitDate, 10)
    if (exitDate !== '' && !isValidDate(exitDate)) errors.exitDate = '날짜 형식을 확인해 주세요.'

    if (!has(STAGES, d.stage)) errors.stage = '현재 단계를 선택해 주세요.'

    // 고객 3단계 — 걱정·자료
    const c = pickList(CONCERNS, d.concerns)
    if (c.list.length < 1) errors.concerns = '걱정되는 문제를 1개 이상 선택해 주세요.'
    if (!c.clean) errors.concerns = '선택값을 다시 확인해 주세요.'
    concerns = c.list

    const m = pickList(MATERIALS, d.materials)
    if (!m.clean) errors.materials = '선택값을 다시 확인해 주세요.'
    materials = m.list
  }

  // 4단계 — 연락·동의
  const name = asString(contact.name, 50)
  if (name.length < 2) errors.name = '이름을 2자 이상 입력해 주세요.'

  const phone = normalizePhone(asString(contact.phone, 20))
  if (!isValidPhone(phone)) errors.phone = '휴대전화 번호를 확인해 주세요. 예) 010-1234-5678'

  const email = asString(contact.email, 100)
  if (email !== '' && !isValidEmail(email)) errors.email = '이메일 형식을 확인해 주세요.'

  if (!has(CONTACT_METHODS, contact.method)) errors.method = '연락 방식을 선택해 주세요.'
  if (!has(TIME_RANGES, contact.timeRange)) errors.timeRange = '통화 가능 시간대를 선택해 주세요.'

  const note = asString(d.note, 1000)

  if (d.privacyConsent !== true) errors.privacyConsent = '개인정보 수집·이용에 동의해야 접수할 수 있습니다.'
  const marketingConsent = d.marketingConsent === true

  const source = (APPLY_SOURCES as readonly string[]).includes(String(d.source))
    ? String(d.source)
    : 'direct'

  const turnstileToken = asString(d.turnstileToken, 3000)
  if (turnstileToken.length < 1) errors.turnstileToken = '보안 확인을 완료해 주세요.'

  // 파트너 지원은 현장 정보가 없으므로 기존 NOT NULL 컬럼에 고정값을 넣습니다.
  const value: ConsultationInput = {
    applicantType: String(d.applicantType ?? ''),
    serviceTypes,
    partner,
    spaceType: isPartner ? 'etc' : String(d.spaceType ?? ''),
    region: { sido, sigungu },
    areaRange: isPartner ? 'unknown' : String(d.areaRange ?? ''),
    exitDate,
    stage: isPartner ? 'partner' : String(d.stage ?? ''),
    concerns,
    materials,
    contact: {
      name,
      phone,
      email,
      method: String(contact.method ?? ''),
      timeRange: String(contact.timeRange ?? ''),
    },
    note,
    privacyConsent: d.privacyConsent === true,
    marketingConsent,
    source,
    policyVersion: POLICY_VERSION,
    turnstileToken,
  }

  return { ok: Object.keys(errors).length === 0, errors, value }
}

export const labelOf = (options: Option[], value: string): string =>
  options.find((o) => o.value === value)?.label ?? value
