/** 관리자 화면에서 코드 값을 사람이 읽는 이름으로 바꿉니다. */
import { CHANNEL_LABELS, ENGINE_LABELS, LEAD_STATUSES } from '../../shared/adminSchema'
import { APPLICANT_TYPES, SERVICE_TYPES, labelOf } from '../../shared/consultationSchema'
import { faq } from '../content/siteContent'
import { isKnownPath, seoFor } from '../seo/routes'
import { SITE_NAME } from '../seo/site'

export const pageName = (path: string): string => {
  if (path === '/') return '메인'
  if (!isKnownPath(path)) return path
  return seoFor(path).title.replace(` | ${SITE_NAME}`, '')
}

export const channelName = (key: string): string => CHANNEL_LABELS[key] ?? key
export const engineName = (key: string): string => ENGINE_LABELS[key] ?? key

const DEVICES: Record<string, string> = { mobile: '모바일', desktop: 'PC', tablet: '태블릿' }
export const deviceName = (key: string): string => DEVICES[key] ?? key

/** 신청 버튼이 놓인 자리 */
const PLACEMENTS: Record<string, string> = {
  hero: '메인 첫 화면',
  header: '상단 메뉴',
  final: '자주 묻는 질문 옆',
  audience: '임대인·본사 문의 링크',
  mobile_bar: '모바일 하단 바',
  guide: '퇴거 가이드',
  services: '서비스 목록',
  service_detail: '서비스 상세',
  home_plus: '플러스 서비스',
  partners: '파트너 모집',
  home_partner: '메인 파트너 안내',
  support: '지원금 안내',
  support_hero: '지원금 안내 상단',
  support_calc: '지원금 계산기',
  support_final: '지원금 안내 하단',
  home_subsidy: '메인 지원금 안내',
  complete: '접수 완료 화면',
  notfound: '없는 페이지 안내',
  menu: '메뉴',
  direct: '주소 직접 입력·기타',
}
export const placementName = (key: string): string => PLACEMENTS[key] ?? key

export function actionName(key: string): string {
  if (key === 'guide_print') return '체크리스트 인쇄·PDF 저장'
  if (key === 'scope_example') return '범위확인서 예시 눌러 보기'
  if (key.startsWith('faq:')) {
    const id = key.slice(4)
    const found = faq.items.find((item) => item.id === id)
    return `질문 펼침 · ${found ? found.question : id}`
  }
  return key
}

const ERRORS: Record<string, string> = {
  invalid_input: '입력값 확인 필요',
  turnstile_failed: '자동 입력 방지 확인 실패',
  duplicate: '같은 번호로 중복 접수',
  network: '네트워크 오류',
}
export const errorName = (key: string): string => ERRORS[key] ?? key

export const applicantName = (key: string): string => labelOf(APPLICANT_TYPES, key)
export const serviceName = (key: string): string => labelOf(SERVICE_TYPES, key)
export const statusName = (key: string): string =>
  LEAD_STATUSES.find((status) => status.value === key)?.label ?? key
