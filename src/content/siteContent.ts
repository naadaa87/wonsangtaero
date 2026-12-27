/**
 * 원상태로 홈페이지의 모든 대외 문구·운영값을 관리하는 단일 파일입니다.
 * 화면 문구를 바꿀 때는 컴포넌트가 아니라 이 파일을 수정합니다.
 * (서비스 상세는 servicesContent, 파트너 모집은 partnersContent, 가이드는 guideContent)
 *
 * ⚠️ 콘텐츠 원칙
 * - 검증되지 않은 실적 수치·고객사 로고·후기·가격·응답시간은 넣지 않습니다.
 * - "분쟁 해결 보장", "추가비 0원", "책임시공", "최저가", "법적 책임 판단", "지원금 보장" 표현을 쓰지 않습니다.
 * - 원상태로는 고객과 파트너 시공사를 연결·관리하는 역할이며 공사 계약의 당사자가 아닙니다.
 *   이 역할과 어긋나는 문구(직접 시공, 시공 책임 등)를 쓰지 않습니다.
 * - 아직 확정되지 않은 정보는 LAUNCH_CHECKLIST.md에 기록하고, 여기서는 null/false로 둡니다.
 */

/** 검증 완료 전까지 숨기는 섹션 스위치. 기본값은 모두 false입니다. */
export const publicContentFlags = {
  showPricing: false, // 가격·수수료율 (상품·포함범위·환불정책 확정 후)
  showProofNumbers: false, // 실적 수치 (증빙 감사 후)
  showClientLogos: false, // 고객사 로고 (실거래·사용허락 확인 후)
  showTestimonials: false, // 고객 후기 (원문·동의 확인 후)
  showResponseSla: false, // "N시간 내 연락" 등 응답시간 (운영정책 확정 후)
  showOperatingAreaClaim: false, // "전국"·"수도권" 등 운영지역 단정 (지역정책 확정 후)
} as const

/**
 * 운영자가 확정한 뒤 채우는 값. null이면 해당 UI를 렌더링하지 않습니다.
 * (임의의 주소·전화번호·등록번호를 넣지 않습니다)
 */
export const operational = {
  siteUrl: null as string | null, // 예: 'https://example.com' — 최종 도메인 확정 후
  phone: null as string | null,
  email: null as string | null,
  kakaoChannelUrl: null as string | null,
  businessInfo: null as {
    corpName: string
    ceo: string
    address: string
    registrationNumber: string
  } | null,
}

export const brand = {
  name: '원상태로',
  slogan: '분쟁 없이, 원상태로.',
  category: '철거·원상복구 관리 플랫폼',
  coreMessage: '철거·원상복구, 견적보다 범위가 먼저입니다.',
  oneLiner:
    '현장을 확인해 범위확인서를 먼저 만들고, 확인 절차를 거친 시공팀 배정부터 완료 검수·정산까지 한 흐름으로 관리합니다.',
} as const

export const cta = {
  primary: '무료 견적 신청하기',
  secondary: '진행 절차 보기',
  landlord: '공실 정비·인수 문의',
  b2b: '다점포·B2B 문의',
  partner: '파트너 지원하기',
  services: '서비스 자세히 보기',
} as const

/** 신청만으로 계약이 체결되지 않는다는 고정 고지 */
export const applyNotice =
  '신청만으로 계약이 체결되지는 않습니다. 현장과 자료를 확인한 뒤 범위와 비용을 먼저 안내드립니다.'

/**
 * 헤더 메뉴. anchor 는 메인 페이지 앵커, to 는 별도 경로입니다.
 * 둘 중 하나만 채웁니다.
 */
export const nav = {
  items: [
    { label: '서비스', to: '/services' },
    { label: '진행 절차', anchor: '#process' },
    { label: '폐업 지원금', to: '/support' },
    { label: '퇴거 가이드', to: '/guide' },
    { label: '파트너 모집', to: '/partners' },
    { label: 'FAQ', anchor: '#faq' },
  ] as readonly { label: string; anchor?: string; to?: string }[],
} as const

export const hero = {
  eyebrow: brand.category,
  titleLine1: '철거·원상복구,',
  titleLine2Prefix: '',
  titleLine2Em: '범위가 먼저',
  titleLine2Suffix: '입니다.',
  description:
    '견적을 받기 전에 현장을 확인해 철거·복구·존치 범위를 문서로 정리합니다. 그 범위 그대로 확인 절차를 거친 시공팀을 배정하고, 완료 검수와 정산까지 원상태로가 관리합니다.',
  note: '신청만으로 계약이 체결되지는 않습니다.',
} as const

/** 히어로 바로 아래 신뢰 요약 — 숫자 대신 실제로 지키는 절차를 한 문장씩 */
export const trustStrip = {
  label: '원상태로가 지키는 네 가지',
  items: [
    {
      icon: 'scope',
      keyword: '범위확인서',
      text: '견적 전에 철거·복구·존치 항목을 문서로 정리합니다.',
    },
    {
      icon: 'shield',
      keyword: '확인된 시공팀',
      text: '사업자·보험·실적을 확인한 파트너에게만 배정합니다.',
    },
    {
      icon: 'approve',
      keyword: '사전 승인',
      text: '범위 밖 작업은 사진과 사유를 확인받은 뒤 진행합니다.',
    },
    {
      icon: 'handover',
      keyword: '검수 후 정산',
      text: '완료 검수를 통과한 뒤에 잔금을 정산합니다.',
    },
  ],
} as const

export const problems = {
  eyebrow: 'WHY',
  title: '공사를 시작하기 전에,\n먼저 정해야 할 것이 있습니다.',
  lead: '철거·원상복구에서 비용이 커지는 이유는 대개 공사 단가가 아니라, 범위를 정하지 않은 채 공사를 시작하기 때문입니다.',
  /** 한 줄의 인과관계로 표현합니다 */
  chain: [
    {
      icon: 'scope',
      keyword: '서로 다른 범위',
      text: '임대인과 임차인, 업체가 생각하는 범위가 저마다 다릅니다.',
    },
    {
      icon: 'compare',
      keyword: '비교 안 되는 견적',
      text: '업체마다 포함·제외 조건이 달라 총액을 비교할 수 없습니다.',
    },
    {
      icon: 'change',
      keyword: '공사 중 추가비',
      text: '빠진 항목이 뒤늦게 나타나 비용과 일정이 늘어납니다.',
    },
    {
      icon: 'handover',
      keyword: '지연되는 정산',
      text: '완료 기준이 없어 인수확인과 보증금 정산이 밀립니다.',
    },
  ],
  bridgeBrand: '원상태로',
  bridgeRest: '는 견적을 받기 전에, 무엇을 철거하고 무엇을 남길지부터 문서로 정리합니다.',
} as const

/** 견적부터 받는 방식과의 차이 — 금액이 아니라 기준·배정·변경·완료·정산의 차이 */
export const difference = {
  eyebrow: '무엇이 다른가',
  title: '업체를 고르기 전에,\n기준부터 맞춥니다.',
  lead: '여러 견적을 받아 비교하는 방식이 틀렸다는 이야기가 아닙니다. 범위를 먼저 정하고 시작하면 결과가 달라진다는 이야기입니다.',
  columns: {
    question: '고객의 질문',
    common: '견적부터 받는 방식',
    ours: '원상태로',
  },
  rows: [
    {
      question: '어디까지 해야 하나',
      common: '업체가 현장에서 각자 판단',
      ours: '범위확인서로 먼저 정리하고 고객이 확인',
    },
    {
      question: '누가 공사하나',
      common: '여러 견적 중에서 고객이 직접 선별',
      ours: '조건에 맞는 확인된 시공팀을 배정',
    },
    {
      question: '추가 공사는',
      common: '현장에서 구두 협의',
      ours: '사진·사유·비용을 작업 전 승인',
    },
    {
      question: '언제 끝난 것인가',
      common: '시공사가 작업을 마친 때',
      ours: '범위확인서 대비 검수를 통과한 때',
    },
    {
      question: '잔금은 언제',
      common: '업체마다 다른 조건',
      ours: '완료 검수를 통과한 뒤 정산',
    },
  ],
} as const

/** 메인의 서비스 메뉴 — 카드 목록은 servicesContent.serviceList 를 사용합니다 */
export const serviceMenu = {
  eyebrow: '서비스',
  title: '공간을 비우고 돌려주는 일,\n필요한 만큼만 맡기세요.',
  lead: '원상복구 전체를 맡기셔도 되고, 필요한 작업만 고르셔도 됩니다.',
  moreLabel: '서비스 전체 보기',
} as const

/** 관리 방식 — 어떤 서비스든 같은 순서로 남기는 네 가지 문서 */
export const services = {
  eyebrow: '관리 방식',
  title: '말이 아니라, 문서로 기준을 남깁니다.',
  cards: [
    {
      icon: 'scope',
      title: '범위확인서',
      description: '현장과 자료를 확인해 철거·복구·존치 항목과 수량을 정리하고 고객 확인을 받습니다.',
      output: '범위확인서',
    },
    {
      icon: 'choice',
      title: '시공팀 배정',
      description: '지역·공종·일정·자격이 맞는 파트너를 배정하고, 같은 범위를 기준으로 견적을 받습니다.',
      output: '범위 기준 견적서',
    },
    {
      icon: 'manage',
      title: '공정 관리',
      description: '착공 전·중·후를 사진으로 남기고, 범위 밖 작업은 작업 전에 승인받습니다.',
      output: '공정·변경 기록',
    },
    {
      icon: 'handover',
      title: '완료 검수',
      description: '범위확인서와 대조해 점검하고, 보완을 마친 뒤 정산으로 넘어갑니다.',
      output: '완료확인서',
    },
  ],
  caption: '어떤 서비스를 고르셔도 같은 순서로 관리합니다.',
} as const

export const audience = {
  eyebrow: '이용 대상',
  title: '입장은 달라도,\n기준은 하나여야 합니다.',
  cards: [
    {
      icon: 'store',
      name: '임차인',
      headline: '과하게 철거하지 말고,\n해야 할 범위부터 확인하세요.',
      description: '퇴거·이전·폐업을 앞둔 매장·사무실',
      ctaLabel: cta.primary,
      applicantType: 'tenant',
    },
    {
      icon: 'building',
      name: '임대인·관리자',
      headline: '다음 임차인을 받을 수 있는\n상태까지 정비하세요.',
      description: '공간을 돌려받거나 공실을 정비하려는 건물주·관리 담당자',
      ctaLabel: cta.landlord,
      applicantType: 'landlord',
    },
    {
      icon: 'branches',
      name: '프랜차이즈·PM',
      headline: '점포가 달라도 같은 기준,\n같은 기록으로 관리하세요.',
      description: '여러 현장의 폐점·이전을 관리하는 본사·자산관리사',
      ctaLabel: cta.b2b,
      applicantType: 'franchise',
    },
  ],
} as const

export const process = {
  eyebrow: '진행 절차',
  title: '신청부터 정산까지, 한 흐름으로 진행합니다.',
  steps: [
    {
      title: '견적 신청',
      description: '공간과 일정, 필요한 서비스를 알려 주세요.',
    },
    {
      title: '현장 확인',
      description: '사진이나 방문으로 현장 상태와 건물 조건을 확인합니다.',
    },
    {
      title: '범위확인서',
      description: '철거·복구·존치 항목을 정리해 드리고 확인을 받습니다.',
    },
    {
      title: '배정·계약',
      description: '조건에 맞는 시공팀을 배정하고, 견적을 확인한 뒤 계약합니다.',
    },
    {
      title: '시공',
      description: '공정을 사진으로 기록하고 변경은 사전에 승인받습니다.',
    },
    {
      title: '검수·정산',
      description: '범위확인서대로 끝났는지 확인한 뒤 잔금을 정산합니다.',
    },
  ],
  note: '공사 계약은 고객과 파트너 시공사가 직접 체결하며, 원상태로는 그 과정을 연결하고 관리합니다. 임대인과 범위 의견이 다르거나 법률·기술 쟁점이 있는 현장은 별도의 진단·전문가 검토 경로로 안내할 수 있습니다.',
} as const

export const deliverables = {
  eyebrow: '결과물',
  title: '공사가 끝난 뒤에도\n남는 자료를 만듭니다.',
  description:
    '진행 과정에서 정리한 기준과 기록은 문서로 남습니다. 임대인 인수확인과 보증금 정산, 지원금 정산에 근거로 쓸 수 있습니다.',
  /** 문서 3종 — 실제 계약서처럼 보이는 가짜 내용은 쓰지 않습니다 */
  docs: [
    {
      icon: 'scope',
      name: '범위확인서',
      alias: '공사 전',
      summary: '무엇을 철거하고, 복구하고, 남길지 정리한 기준 문서',
      items: [
        '공간·시설별 철거·복구·존치 항목',
        '수량과 주요 비용·일정 변수',
        '석면·폐기물·건물 규정 등 확인 사항',
      ],
    },
    {
      icon: 'approve',
      name: '공정·변경 기록',
      alias: '공사 중',
      summary: '공사 중에 일어난 일과 변경을 남기는 기록',
      items: [
        '착공 전·중·후 현장 사진',
        '작업 전에 승인받은 변경 사유와 비용',
        '폐기물 처리 증빙',
      ],
    },
    {
      icon: 'handover',
      name: '완료확인서',
      alias: '공사 후',
      summary: '검수부터 인수·정산까지 이어지는 마무리 자료',
      items: [
        '범위확인서 대비 점검 결과',
        '보완 목록과 재확인 결과',
        '인수확인과 정산에 쓸 수 있는 자료',
      ],
    },
  ],
  termNote:
    '임대인과 범위를 미리 맞춰야 하는 현장은 계약·입주 자료를 근거로 한 범위 정밀 진단을 더할 수 있습니다.',
} as const

/** 메인에 넣는 폐업·철거 지원금 요약 — 상세는 /support 로 연결 */
export const subsidyTeaser = {
  eyebrow: '폐업·철거 지원금',
  title: '공사 일정을 잡기 전에,\n받을 수 있는 지원금부터 확인하세요.',
  lead: '점포철거비 지원은 공사를 시작하기 전에 신청해야 합니다. 임대인의 명도 요구에 쫓겨 철거부터 하면, 자격이 되는 분도 지원을 받지 못합니다.',
  points: [
    {
      icon: 'alert',
      title: '순서가 전부입니다',
      text: '신청과 사전 확인을 거친 뒤에 철거해야 합니다. 공사를 먼저 끝내면 지원 대상에서 빠집니다.',
    },
    {
      icon: 'evidence',
      title: '증빙은 범위확인서와 겹칩니다',
      text: '철거 전 사진과 계약·면적 자료는 범위를 정리할 때 쓰는 자료와 거의 같습니다.',
    },
    {
      icon: 'approve',
      title: '서류 준비를 함께합니다',
      text: '적격 확인부터 정산 서류 정리까지 함께 챙깁니다. 지원 여부와 금액은 보장하지 않습니다.',
    },
  ],
  linkLabel: '폐업·철거 지원금 자세히 보기',
} as const

/** 플러스 서비스 — 기본 서비스에 선택해서 더하는 상품 (가격은 showPricing 전까지 비공개) */
export const plus = {
  eyebrow: '플러스 서비스',
  title: '범위에 이견이 있을 때는,\n한 단계 더 들어갑니다.',
  lead: '기본 서비스에 선택해서 더할 수 있습니다. 자격이 필요한 업무는 고객이 해당 전문가와 직접 계약합니다.',
  items: [
    {
      icon: 'scope',
      name: '범위 정밀 진단',
      text: '임대인 요구가 과하다고 느낄 때, 계약서와 입주 자료를 근거로 항목별 범위를 정리합니다.',
    },
    {
      icon: 'agree',
      name: '범위 합의 지원',
      text: '공사 전에 임대인과 범위와 완료 기준을 맞출 수 있도록 공동 확인 자료를 준비합니다.',
    },
    {
      icon: 'handover',
      name: '완료 검수·인수 확인',
      text: '다른 업체로 공사했거나 임대인이 직접 발주한 현장도 검수와 인수 자료를 정리합니다.',
    },
    {
      icon: 'document',
      name: '지원금 서류 준비',
      text: '점포철거비 지원에 필요한 공사 전후 사진과 견적·계약·증빙을 함께 챙깁니다.',
    },
  ],
  notice:
    '법률 의견과 대리, 세무 대리, 행정 서류 대행, 보험 모집은 해당 자격 전문가와 고객이 직접 계약합니다. 지원금의 지원 여부와 금액은 보장하지 않습니다.',
} as const

/** 메인의 파트너 모집 띠 — 상세는 /partners */
export const partnerBand = {
  eyebrow: '파트너 모집',
  title: '영업은 원상태로가 합니다.\n정리된 현장에서 일하세요.',
  lead: '철거·원상복구 현장팀을 찾습니다. 범위와 수량이 정리된 현장을 배정받고, 검수를 통과하면 약정한 날에 정산받습니다.',
  points: [
    '등록비·광고비·견적 참여비 없음',
    '범위확인서 기준으로 견적과 시공',
    '검수 통과 후 약정일 정산',
  ],
  linkLabel: '파트너 모집 안내 보기',
} as const

export const trust = {
  eyebrow: '신뢰 원칙',
  title: '숫자를 앞세우는 대신,\n지킬 수 있는 원칙부터 약속합니다.',
  principles: [
    {
      icon: 'scope',
      title: '범위 먼저, 견적은 그다음',
      description: '범위확인서를 고객이 확인한 뒤에 견적과 계약으로 넘어갑니다.',
    },
    {
      icon: 'shield',
      title: '확인 절차를 거친 시공팀',
      description: '사업자·보험·실적을 확인하고, 공사 규모와 공종에 맞는 자격을 갖춘 팀에만 배정합니다.',
    },
    {
      icon: 'approve',
      title: '작업 전 변경 승인',
      description: '범위 밖 작업과 비용은 작업을 시작하기 전에 확인받고 기록합니다.',
    },
    {
      icon: 'document',
      title: '검수 후 정산',
      description: '완료 검수를 통과해야 잔금 정산으로 넘어갑니다.',
    },
    {
      icon: 'choice',
      title: '선택의 자유',
      description: '범위확인서만 받아 다른 업체 견적과 비교하셔도 됩니다. 배정받은 시공팀과의 계약도 고객이 결정합니다.',
    },
    {
      icon: 'split',
      title: '역할의 분리',
      description: '공사 계약은 고객과 시공사가 맺고, 법률·세무·행정은 자격 전문가와 직접 계약합니다. 원상태로는 연결과 관리를 맡습니다.',
    },
  ],
} as const

/** 서비스 역할 고지 — 신뢰 섹션 하단, 푸터, 이용약관에 함께 사용 */
export const roleNotices = [
  '원상태로는 고객과 파트너 시공사를 연결하고 진행을 관리하는 서비스이며, 공사 계약은 고객과 파트너 시공사가 직접 체결합니다.',
  '시공과 하자에 대한 책임은 고객과 계약한 시공사의 계약조건에 따릅니다.',
  '범위확인서는 현장과 자료를 바탕으로 한 사실·기술 정리이며 법률의견이 아닙니다.',
  '법률·세무·행정·보험 고유업무는 해당 자격 전문가와 고객이 직접 계약합니다.',
  '실제 범위·비용·일정은 계약조건, 현장상태, 상대방 참여 여부, 건물규정에 따라 달라질 수 있습니다.',
] as const

export const faq = {
  eyebrow: 'FAQ',
  title: '자주 묻는 질문',
  items: [
    {
      id: 'cost',
      question: '견적을 받는 데 비용이 드나요?',
      answer:
        '상담과 견적은 무료입니다. 사진으로 확인하기 어려운 현장은 방문 일정을 잡아 확인하고, 공사 계약 전에 범위확인서와 견적을 먼저 안내합니다. 범위 정밀 진단 같은 플러스 서비스는 유료이며, 진행 전에 비용과 포함 범위를 안내합니다.',
    },
    {
      id: 'timing',
      question: '언제 신청하는 것이 좋나요?',
      answer:
        '퇴거일이나 공사 일정이 정해지는 즉시 신청하는 편이 좋습니다. 일정이 촉박할수록 건물 승인, 지원금 신청, 시공팀 일정에서 선택지가 줄어듭니다.',
    },
    {
      id: 'compare',
      question: '비교견적 사이트와 무엇이 다른가요?',
      answer:
        '여러 업체의 견적을 모아 드리는 대신, 범위를 문서로 먼저 정리하고 조건에 맞는 시공팀을 배정합니다. 견적을 그 범위 기준으로 받기 때문에 포함·제외 항목이 분명하고, 공사가 끝났는지도 같은 문서로 확인합니다.',
    },
    {
      id: 'contractor',
      question: '배정받은 시공팀과 반드시 계약해야 하나요?',
      answer:
        '아닙니다. 견적을 확인한 뒤 계약 여부를 결정하시면 됩니다. 범위확인서를 가지고 다른 업체의 견적과 비교하셔도 됩니다.',
    },
    {
      id: 'contract',
      question: '공사 계약은 누구와 하나요?',
      answer:
        '공사 계약은 고객과 파트너 시공사가 직접 체결합니다. 원상태로는 범위 정리, 시공팀 배정, 공정 기록, 완료 검수와 정산 과정을 관리합니다.',
    },
    {
      id: 'extra',
      question: '공사 중에 추가 비용이 생기면 어떻게 하나요?',
      answer:
        '범위확인서에 없는 작업이 필요해지면 사진과 사유, 비용을 먼저 안내하고 고객이 승인한 뒤에 진행합니다. 뜯어 봐야 알 수 있는 부분은 범위확인서에 미리 표시해 둡니다.',
    },
    {
      id: 'materials',
      question: '어떤 자료를 준비해야 하나요?',
      answer:
        '현장 사진과 대략적인 면적만 있어도 신청할 수 있습니다. 임대차계약서의 원상복구 특약, 입주 당시 사진, 임대인 요구 내용, 기존 견적서가 있으면 범위를 더 정확히 정리할 수 있습니다.',
    },
    {
      id: 'landlord',
      question: '임대인과 범위 의견이 다르면 어떻게 하나요?',
      answer:
        '현장과 자료를 기준으로 확인 가능한 범위를 먼저 정리해 드립니다. 계약서와 입주 자료를 근거로 한 정밀 진단이나 임대인과의 공동 확인이 필요하면 플러스 서비스로 진행할 수 있습니다. 법률 의견이 필요한 쟁점은 변호사와 직접 계약해 진행합니다.',
    },
    {
      id: 'subsidy',
      question: '폐업지원금도 받을 수 있나요?',
      answer:
        '점포철거비 지원은 공사를 시작하기 전에 신청하고 확인을 받아야 합니다. 철거를 먼저 끝내면 요건을 갖춰도 대상에서 빠지므로, 범위를 정리하는 단계에서 함께 확인하는 편이 안전합니다. 원상태로는 요건 확인과 자료 준비를 돕지만 지원 여부와 금액은 보장하지 않습니다. 자세한 내용은 폐업 지원금 안내 페이지에서 확인하실 수 있습니다.',
    },
    {
      id: 'subsidy-agency',
      question: '지원금 신청을 대신 해 주실 수 있나요?',
      answer:
        '적격 확인, 일정 역산, 증빙·서류 준비, 정산 자료 정리까지 원상태로가 함께 진행합니다. 다만 보수를 받고 행정기관 제출 서류를 대신 작성·제출하는 업무는 자격이 필요하므로, 그 부분이 필요하면 제휴 행정사와 고객이 직접 계약합니다.',
    },
    {
      id: 'region',
      question: '어느 지역까지 가능한가요?',
      answer: '접수 후 지역과 현장 조건을 확인해 가능 여부를 안내합니다.',
    },
    {
      id: 'partner',
      question: '시공팀으로 참여하고 싶습니다.',
      answer:
        '파트너 모집 페이지에서 등록 절차를 확인하고 지원하실 수 있습니다. 사업자·보험·실적 확인과 시범 현장을 거쳐 등록됩니다.',
    },
  ],
} as const

export const finalCta = {
  titleLine1: '퇴거가 가까워질수록 선택할 수 있는 방법은 줄어듭니다.',
  titleLine2: '업체를 정하기 전에, 범위부터 확인해 보세요.',
} as const

export const footer = {
  description:
    '원상태로는 범위를 먼저 정리하고, 확인된 시공팀 배정부터 완료 검수·정산까지 관리하는 철거·원상복구 플랫폼입니다.',
  siteLinks: [
    { label: '서비스', to: '/services' },
    { label: '폐업 지원금', to: '/support' },
    { label: '퇴거 가이드', to: '/guide' },
    { label: '파트너 모집', to: '/partners' },
  ],
  legalLinks: [
    { label: '개인정보처리방침', to: '/privacy' },
    { label: '이용약관', to: '/terms' },
  ],
  pendingInfoNote: '사업자 정보와 연락처는 운영 준비가 완료되는 대로 게시할 예정입니다.',
  copyright: `© ${new Date().getFullYear()} 원상태로. All rights reserved.`,
} as const

/** 견적 신청 페이지 문구 */
export const applyPage = {
  title: '무료 견적 신청',
  partnerTitle: '파트너 지원',
  steps: [
    {
      key: 'who',
      title: '신청 주체',
      question: '어떤 입장에서 신청하시나요?',
      helper: '입장에 맞춰 확인 항목과 안내 내용을 준비합니다.',
    },
    {
      key: 'site',
      title: '현장 정보',
      question: '어떤 공간에 무엇이 필요한가요?',
      helper: '대략적인 정보만으로도 충분합니다. 정확하지 않아도 괜찮아요.',
    },
    {
      key: 'issue',
      title: '걱정·자료',
      question: '무엇이 가장 걱정되나요?',
      helper: '해당하는 항목을 모두 선택해 주세요. 자료는 없어도 신청할 수 있습니다.',
    },
    {
      key: 'contact',
      title: '연락·동의',
      question: '어떻게 연락드리면 될까요?',
      helper: '입력하신 연락처는 견적 안내 목적으로만 사용합니다.',
    },
  ],
  /** 파트너 지원을 고르면 2~3단계가 아래 내용으로 바뀝니다 */
  partnerSteps: [
    {
      key: 'who',
      title: '신청 주체',
      question: '어떤 입장에서 신청하시나요?',
      helper: '입장에 맞춰 확인 항목과 안내 내용을 준비합니다.',
    },
    {
      key: 'biz',
      title: '업체 정보',
      question: '어떤 일을 하고 계신가요?',
      helper: '주 공종과 활동 지역, 팀 규모를 알려 주세요.',
    },
    {
      key: 'qual',
      title: '자격·경력',
      question: '자격과 경력을 알려 주세요.',
      helper: '등록 심사에 필요한 서류는 접수 후 따로 안내드립니다. 지금은 선택만 해 주세요.',
    },
    {
      key: 'contact',
      title: '연락·동의',
      question: '어떻게 연락드리면 될까요?',
      helper: '입력하신 연락처는 파트너 등록 안내 목적으로만 사용합니다.',
    },
  ],
  serviceHelper: '여러 개를 함께 고르셔도 됩니다.',
  materialsQuestion: '지금 갖고 계신 자료가 있나요?',
  materialsHelper: '보유 여부만 알려 주세요. 사진과 파일은 접수 후 별도의 안전한 경로로 안내드립니다.',
  exitDateLabel: '계약 종료·퇴거 예정일 또는 희망 공사일 (선택)',
  exitDateHelper: '아직 정해지지 않았다면 비워 두셔도 됩니다.',
  partnerRegionLabel: '주 활동 지역',
  partnerRegionHint: '주로 일하시는 지역을 시·군·구까지 알려 주세요.',
  companyLabel: '상호 (선택)',
  noteLabel: '추가로 알려주실 내용 (선택)',
  notePlaceholder: '예) 임대인이 전체 철거를 요구하는데 계약서에는 관련 특약이 없습니다.',
  partnerNotePlaceholder: '예) 상가 철거와 텍스 복구를 주로 하고, 서울 서남권에서 활동합니다.',
  noteCaution: '주민등록번호·계좌번호 등 민감한 정보는 적지 말아 주세요.',
  privacyConsentLabel: '(필수) 개인정보 수집·이용에 동의합니다.',
  marketingConsentLabel: '(선택) 서비스 소식·정보 수신에 동의합니다.',
  submitLabel: '견적 신청 접수하기',
  partnerSubmitLabel: '파트너 지원 접수하기',
  submittingLabel: '접수 중…',
  prevLabel: '이전',
  nextLabel: '다음',
  backToHomeLabel: '메인으로',
  errorSummaryTitle: '확인하지 않은 항목이 있습니다.',
  partnerNotice:
    '지원만으로 파트너 약정이 체결되지는 않습니다. 서류 확인과 시범 현장을 거친 뒤 등록 여부를 안내드립니다.',
  errors: {
    network: '연결이 원활하지 않아 접수하지 못했습니다. 입력하신 내용은 그대로 유지되니, 잠시 후 다시 접수해 주세요.',
    server: '현재 접수를 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.',
    duplicate: '같은 번호로 진행 중인 접수가 있는지 확인이 필요합니다. 잠시 후 다시 시도하시거나, 이전 접수 내용을 기다려 주세요.',
    turnstile: '보안 확인을 다시 진행해 주세요.',
    invalid: '입력 내용을 다시 확인해 주세요.',
  },
} as const

export const completePage = {
  title: '견적 신청이 접수되었습니다.',
  description:
    '접수 내용을 확인한 뒤 담당자가 연락드립니다. 현장 사진과 계약서, 임대인의 요청 내용을 미리 준비해 두시면 범위 확인이 더 빨라집니다.',
  partnerTitle: '파트너 지원이 접수되었습니다.',
  partnerDescription:
    '접수 내용을 확인한 뒤 담당자가 연락드립니다. 사업자등록증, 보험 가입 증빙, 최근 시공 사진을 미리 준비해 두시면 등록 절차가 빨라집니다.',
  receiptLabel: '접수번호',
  receivedAtLabel: '접수 시각',
  summaryTitle: '신청 내용 요약',
  nextStepsTitle: '다음 절차',
  nextSteps: [
    { title: '접수 확인', description: '남겨주신 내용과 일정을 확인합니다.' },
    { title: '현장 확인', description: '사진이나 방문으로 현장을 확인하고, 필요한 자료의 제출 방법을 안내드립니다.' },
    { title: '범위확인서·견적 안내', description: '범위확인서를 정리해 확인받고, 그 범위를 기준으로 견적을 안내합니다.' },
  ],
  partnerNextSteps: [
    { title: '접수 확인', description: '남겨주신 공종과 활동 지역을 확인합니다.' },
    { title: '서류 확인', description: '사업자·자격·보험·실적 자료의 제출 방법을 안내드립니다.' },
    { title: '시범 현장과 약정', description: '소규모 현장을 함께 진행한 뒤 등록 여부와 약정 조건을 안내합니다.' },
  ],
  maskingNotice:
    '자료를 보내실 때는 주민등록번호·계좌번호 등 민감정보를 가린 뒤 제출해 주세요.',
  homeButton: '홈으로 돌아가기',
  materialsButton: '준비자료 확인하기',
  partnerGuideButton: '등록 절차 다시 보기',
} as const

export const notFoundPage = {
  code: '404',
  title: '요청하신 페이지를 찾을 수 없습니다.',
  description: '주소가 바뀌었거나 잘못 입력되었을 수 있습니다.',
  homeButton: '메인으로 이동',
  applyButton: '견적 신청하기',
} as const

export const meta = {
  title: '원상태로 | 철거·원상복구, 견적보다 범위가 먼저',
  description: brand.oneLiner,
  ogTitle: brand.coreMessage,
} as const
