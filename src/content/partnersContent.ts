/**
 * 파트너 모집(/partners) 콘텐츠.
 *
 * ⚠️ 수수료율·정산 주기·등급 기준선 같은 숫자는 확정 전까지 적지 않습니다.
 *    (siteContent.publicContentFlags.showPricing 과 같은 원칙)
 */
import type { IconName } from '../components/Icon'

export const partnersHero = {
  eyebrow: '파트너 모집',
  titleLine1: '영업은 원상태로가 합니다.',
  titleEm: '정리된 현장',
  titleSuffix: '에서 일하세요.',
  description:
    '철거·원상복구 현장팀을 찾습니다. 범위와 수량이 정리된 현장을 배정받고, 검수를 통과하면 약정한 날에 정산받습니다.',
  ctaLabel: '파트너 지원하기',
  secondaryLabel: '등록 절차 보기',
} as const

export const partnerBenefits: {
  eyebrow: string
  title: string
  items: Array<{ icon: IconName; title: string; text: string }>
  feeNote: string
} = {
  eyebrow: '파트너가 얻는 것',
  title: '현장 일에만 집중할 수 있게 합니다.',
  items: [
    {
      icon: 'choice',
      title: '영업 없이 받는 일감',
      text: '검색 광고와 견적 경쟁 대신, 지역과 공종이 맞는 현장을 배정받습니다.',
    },
    {
      icon: 'scope',
      title: '범위가 정리된 현장',
      text: '범위확인서를 기준으로 견적을 내고 시공합니다. 현장에서 추가 요구로 다투는 일이 줄어듭니다.',
    },
    {
      icon: 'approve',
      title: '검수 후 약정일 정산',
      text: '완료 검수를 통과하면 약정한 날에 정산합니다. 변경 작업도 승인 기록이 있으면 함께 정산합니다.',
    },
    {
      icon: 'document',
      title: '줄어드는 서류 부담',
      text: '계약서, 견적서, 공정 사진과 증빙 양식을 제공합니다.',
    },
  ],
  feeNote:
    '등록비·광고비·견적 참여비는 없습니다. 성사된 건에 대해서만 수수료가 있으며, 요율과 정산 주기는 약정 전에 안내합니다.',
}

export const partnerTargets = {
  eyebrow: '모집 대상',
  title: '이런 팀을 찾습니다.',
  items: [
    '상가·사무실 내부 철거팀',
    '천장(텍스·경량)·바닥·도장 복구 공종팀',
    '전기·설비·배관 공종팀',
    '간판·외부 시설물 철거팀',
    '폐기물 수집·운반 업체',
    '원상복구 전 공정을 맡는 실내건축 업체',
  ],
  note: '공사 금액과 공종에 따라 건설업 등록이나 전문 자격이 필요한 현장은 해당 자격을 갖춘 업체에만 배정합니다.',
} as const

export const partnerSteps = {
  eyebrow: '등록 절차',
  title: '지원부터 약정까지 여섯 단계입니다.',
  steps: [
    { title: '지원', description: '주 공종, 활동 지역, 팀 규모를 알려 주세요.' },
    { title: '자격 확인', description: '사업자등록, 건설업 등록 여부, 전문 공종 자격을 확인합니다.' },
    { title: '보험·안전', description: '배상책임보험과 근로자 재해 보험, 안전 교육·보호구를 확인합니다.' },
    { title: '실적 확인', description: '비슷한 현장의 시공 사진과 발주자 확인을 받습니다.' },
    { title: '시범 현장', description: '작은 현장을 함께 진행하며 응답 속도와 품질, 기록 습관을 봅니다.' },
    { title: '약정', description: '수수료, 정산 주기, 운영 규칙에 동의하면 등록됩니다.' },
  ],
} as const

export const partnerAssignment = {
  eyebrow: '배정 방식',
  title: '공개 입찰이 아닙니다.',
  lead: '건마다 조건이 맞는 한두 팀에만 배정합니다. 배정은 아래 순서로 봅니다.',
  order: [
    { title: '자격', text: '지역, 공종, 공사 규모에 맞는 등록과 보험을 갖췄는지' },
    { title: '일정', text: '고객 희망일에 투입할 수 있는지' },
    { title: '평가', text: '검수 결과, 일정 준수, 견적의 명확성, 고객 평가' },
    { title: '배정량', text: '한 팀에 일이 쏠리지 않도록 최근 배정 건수를 조정' },
  ],
  note: '신규 파트너는 작은 현장부터 배정하고, 완료 건이 쌓이면 범위를 넓힙니다.',
} as const

export const partnerEvaluation: {
  eyebrow: string
  title: string
  items: Array<{ icon: IconName; title: string; text: string }>
} = {
  eyebrow: '평가 기준',
  title: '이런 점을 봅니다.',
  items: [
    { icon: 'handover', title: '품질·하자', text: '1차 검수 결과, 재작업, 하자 대응 속도' },
    { icon: 'shield', title: '자격·규정', text: '등록과 전문 자격, 세금계산서, 폐기물 처리 증빙' },
    { icon: 'compare', title: '견적의 명확성', text: '수량·단가·제외 항목, 변경 사유의 설명' },
    { icon: 'manage', title: '일정·응답', text: '착공·완료 일정 준수, 현장 보고, 배정 수락 속도' },
    { icon: 'approve', title: '안전·보험', text: '작업 계획, 보험 유효성, 보호구, 사고 이력' },
    { icon: 'agree', title: '고객·협업', text: '고객 평가, 민원, 서류의 완결성' },
  ],
}

export const partnerRules = {
  eyebrow: '운영 규칙',
  title: '함께 지키는 다섯 가지',
  items: [
    '원상태로를 통해 연결된 고객과는 원상태로를 거쳐 계약합니다.',
    '배정받은 일을 다른 업체에 다시 넘기려면 사전에 승인을 받습니다.',
    '착공 전·중·후 사진과 폐기물 처리 증빙을 남깁니다.',
    '범위확인서에 없는 작업은 고객 승인을 받은 뒤에 진행하고 청구합니다.',
    '완료 후 약정한 기간 안의 하자는 시공한 팀이 보완합니다.',
  ],
  note: '무단 불참, 무단 지연, 승인 없는 추가 청구는 경고, 배정 중지, 약정 해지 순으로 조치합니다.',
} as const

export const partnerFaq = {
  title: '자주 묻는 질문',
  items: [
    {
      id: 'sole',
      question: '개인사업자도 지원할 수 있나요?',
      answer:
        '가능합니다. 다만 공사 금액과 공종에 따라 건설업 등록이 필요한 현장은 등록 업체에만 배정합니다.',
    },
    {
      id: 'fee',
      question: '수수료는 얼마인가요?',
      answer:
        '요율은 약정 전에 안내합니다. 등록비나 광고비는 없고, 성사된 건에 대해서만 수수료가 있습니다.',
    },
    {
      id: 'start',
      question: '지원하면 바로 일을 받을 수 있나요?',
      answer:
        '서류 확인과 시범 현장을 거친 뒤 배정이 시작됩니다. 신규 파트너는 작은 현장부터 배정합니다.',
    },
    {
      id: 'region',
      question: '어느 지역에서 활동해야 하나요?',
      answer:
        '활동 지역을 알려 주시면 그 권역의 현장을 중심으로 배정합니다. 등록은 의뢰가 들어오는 권역부터 차례로 진행합니다.',
    },
    {
      id: 'contract',
      question: '공사 계약은 누구와 맺나요?',
      answer:
        '공사 계약은 고객과 파트너가 직접 체결합니다. 원상태로는 범위 정리, 배정, 공정 기록, 완료 검수와 정산 과정을 관리합니다.',
    },
  ],
} as const

export const partnerCta = {
  title: '현장팀으로 함께하실 분을 기다립니다.',
  sub: '지원 내용을 확인한 뒤 담당자가 연락드립니다.',
  note: '지원만으로 파트너 약정이 체결되지는 않습니다.',
} as const
