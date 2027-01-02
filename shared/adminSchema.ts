/**
 * 관리자 화면과 관리자 API 가 함께 쓰는 값.
 */

/** 접수 건의 진행 상태 */
export const LEAD_STATUSES = [
  { value: 'new', label: '신규' },
  { value: 'contacted', label: '연락 완료' },
  { value: 'visit', label: '현장 확인' },
  { value: 'quoted', label: '견적 전달' },
  { value: 'contracted', label: '계약' },
  { value: 'done', label: '완료' },
  { value: 'hold', label: '보류' },
  { value: 'closed', label: '종료' },
] as const

export type LeadStatus = (typeof LEAD_STATUSES)[number]['value']

export const isLeadStatus = (value: unknown): value is LeadStatus =>
  LEAD_STATUSES.some((status) => status.value === value)

export const ADMIN_MEMO_MAX = 2000

/** 유입 채널 표시 이름 */
export const CHANNEL_LABELS: Record<string, string> = {
  direct: '직접 방문',
  search: '검색',
  ai: 'AI 답변 서비스',
  social: '소셜·커뮤니티',
  referral: '다른 사이트 링크',
  campaign: '광고·캠페인',
}

/** 검색엔진·AI·소셜 서비스 표시 이름 */
export const ENGINE_LABELS: Record<string, string> = {
  naver: '네이버',
  google: '구글',
  daum: '다음',
  bing: '빙',
  zum: '줌',
  duckduckgo: '덕덕고',
  yahoo: '야후',
  chatgpt: 'ChatGPT',
  perplexity: 'Perplexity',
  claude: 'Claude',
  gemini: 'Gemini',
  copilot: 'Copilot',
  wrtn: '뤼튼',
  clova: '클로바',
  naver_blog: '네이버 블로그',
  naver_cafe: '네이버 카페',
  instagram: '인스타그램',
  facebook: '페이스북',
  youtube: '유튜브',
  x: 'X',
  threads: '스레드',
  kakao: '카카오',
  tistory: '티스토리',
  band: '밴드',
  daangn: '당근',
}

/** KPI API 응답 형태 */
export interface KpiTotals {
  visitors: number
  sessions: number
  pageviews: number
  bounces: number
  ctaClicks: number
  ctaSessions: number
  formSessions: number
  step1: number
  step2: number
  step3: number
  submitSessions: number
  errors: number
  leads: number
  partnerLeads: number
}

export interface KpiRow {
  key: string
  value: number
  extra?: number
}

export interface KpiResponse {
  success: true
  range: { from: string; to: string; prevFrom: string; prevTo: string; days: number }
  totals: KpiTotals
  previous: KpiTotals
  daily: Array<{ day: string; visitors: number; sessions: number; pageviews: number; leads: number }>
  pages: Array<{ path: string; views: number; sessions: number }>
  landings: KpiRow[]
  channels: Array<{ key: string; sessions: number; submits: number }>
  engines: Array<{ key: string; channel: string; sessions: number }>
  referrers: KpiRow[]
  campaigns: Array<{ source: string; medium: string; campaign: string; sessions: number }>
  devices: KpiRow[]
  hours: KpiRow[]
  ctas: KpiRow[]
  actions: KpiRow[]
  errors: KpiRow[]
  leadBy: {
    applicant: KpiRow[]
    service: KpiRow[]
    region: KpiRow[]
    source: KpiRow[]
    status: KpiRow[]
  }
  firstEventDay: string | null
}

/** 접수 목록·상세 */
export interface LeadSummary {
  id: string
  createdAt: string
  applicantType: string
  spaceType: string
  sido: string
  sigungu: string
  areaRange: string
  exitDate: string | null
  serviceTypes: string[]
  name: string
  phone: string
  status: string
  source: string
}

export interface LeadDetail extends LeadSummary {
  stage: string
  concerns: string[]
  materials: string[]
  email: string | null
  contactMethod: string
  contactTime: string
  note: string | null
  partner: Record<string, unknown> | null
  marketingConsent: boolean
  policyVersion: string
  adminMemo: string
  statusUpdatedAt: string | null
}
