/**
 * 원상태로 홈페이지의 모든 대외 문구·운영값을 관리하는 단일 파일입니다.
 * 화면 문구를 바꿀 때는 컴포넌트가 아니라 이 파일을 수정합니다.
 *
 * ⚠️ 콘텐츠 원칙 (제작지시서 PART 06)
 * - 검증되지 않은 실적 수치·고객사 로고·후기·가격·응답시간은 넣지 않습니다.
 * - "분쟁 해결 보장", "추가비 0원", "책임시공", "법적 책임 판단", "지원금 보장" 표현을 쓰지 않습니다.
 * - 아직 확정되지 않은 정보는 LAUNCH_CHECKLIST.md에 기록하고, 여기서는 null/false로 둡니다.
 */

/** 검증 완료 전까지 숨기는 섹션 스위치. 기본값은 모두 false입니다. */
export const publicContentFlags = {
  showPricing: false, // 가격·수수료 (상품·포함범위·환불정책 확정 후)
  showProofNumbers: false, // 840곳·130명+ 등 실적 수치 (증빙 감사 후)
  showClientLogos: false, // 고객사 로고 (실거래·사용허락 확인 후)
  showTestimonials: false, // 고객 후기 (원문·동의 확인 후)
  showResponseSla: false, // "N시간 내 연락" 등 응답시간 (운영정책 확정 후)
  showOperatingAreaClaim: false, // "전국"·"수도권" 등 운영지역 단정 (지역정책 확정 후)
} as const

/**
 * 운영자가 확정한 뒤 채우는 값. null이면 해당 UI를 렌더링하지 않습니다.
 * (임의의 주소·전화번호·등록번호를 넣지 않습니다 — 지시서 4.10)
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
  category: '상업공간 퇴거·원상복구 관리 플랫폼',
  coreMessage: '원상복구, 견적보다 범위가 먼저입니다.',
  oneLiner:
    '계약과 현장자료를 바탕으로 원상복구 범위를 정리하고, 합의·동일조건 견적·시공관리·완료확인까지 연결합니다.',
} as const

export const cta = {
  primary: '무료 원복 상담 시작하기',
  secondary: '진행 절차 보기',
  landlord: '퇴거 인수대행 문의',
  b2b: 'B2B 문의',
  partner: '파트너 제휴 문의',
} as const

/** 신청만으로 계약이 체결되지 않는다는 고정 고지 (지시서 5.4) */
export const applyNotice =
  '신청만으로 유료 서비스 계약이 체결되지는 않습니다. 현장과 자료를 확인한 뒤 진행 범위와 비용을 먼저 안내드립니다.'

/**
 * 헤더 메뉴. anchor 는 메인 페이지 앵커, to 는 별도 경로입니다.
 * 둘 중 하나만 채웁니다.
 */
export const nav = {
  items: [
    { label: '서비스', anchor: '#services' },
    { label: '진행 절차', anchor: '#process' },
    { label: '이용 대상', anchor: '#audience' },
    { label: '폐업 지원금', to: '/support' },
    { label: '신뢰 원칙', anchor: '#trust' },
    { label: 'FAQ', anchor: '#faq' },
  ] as readonly { label: string; anchor?: string; to?: string }[],
} as const

export const hero = {
  eyebrow: brand.category,
  titleLine1: '복잡한 원상복구,',
  titleLine2Prefix: '견적보다 ',
  titleLine2Em: '범위가 먼저',
  titleLine2Suffix: '입니다.',
  description:
    '계약서와 입주·변경 자료를 바탕으로 어디까지 복구할지 정리하고, 범위 합의부터 견적·시공관리·완료확인까지 한 흐름으로 연결합니다.',
  flowSteps: [
    { icon: 'scope', label: '범위 진단' },
    { icon: 'agree', label: '범위 합의' },
    { icon: 'compare', label: '동일 범위 견적' },
    { icon: 'manage', label: '시공 관리' },
    { icon: 'handover', label: '완료·인수' },
  ],
} as const

/** 히어로 바로 아래 신뢰 요약 — 숫자 대신 실제로 관리하는 범위를 한 문장씩 (지시서 5.3) */
export const trustStrip = {
  label: '원상태로가 관리하는 네 가지',
  items: [
    {
      icon: 'scope',
      keyword: '범위',
      text: '계약과 현장자료로 복구 쟁점을 정리합니다.',
    },
    {
      icon: 'agree',
      keyword: '합의',
      text: '임대인·임차인의 완료기준을 맞춥니다.',
    },
    {
      icon: 'manage',
      keyword: '관리',
      text: '같은 범위로 견적·변경·일정을 통제합니다.',
    },
    {
      icon: 'handover',
      keyword: '인수',
      text: '검수·보완·완료자료까지 연결합니다.',
    },
  ],
} as const

export const problems = {
  eyebrow: 'WHY',
  title: '공사를 시작하기 전에,\n먼저 정해야 할 것이 있습니다.',
  lead: '원상복구에서 비용이 커지는 이유는 대개 공사 단가가 아니라, 범위를 정하지 않은 채 공사를 시작하기 때문입니다.',
  /** 4개 병렬 카드 대신 한 줄의 인과관계로 표현합니다 (지시서 5.4) */
  chain: [
    {
      icon: 'scope',
      keyword: '서로 다른 범위',
      text: '임대인과 임차인이 생각하는 원래 상태가 다릅니다.',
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
  bridgeRest: '는 공사비를 비교하기 전에, 무엇을 왜 복구해야 하는지부터 문서로 정리합니다.',
} as const

/** 일반적인 방식과의 차이 — 금액이 아니라 기준·합의·변경·인수의 차이 (지시서 5.4) */
export const difference = {
  eyebrow: '무엇이 다른가',
  title: '견적서를 비교하기 전에,\n기준부터 맞춥니다.',
  lead: '경쟁사가 잘못됐다는 이야기가 아닙니다. 범위를 언제 정하느냐에 따라 결과가 달라진다는 이야기입니다.',
  columns: {
    question: '고객의 질문',
    common: '일반적인 방식',
    ours: '원상태로',
  },
  rows: [
    {
      question: '어디까지 해야 하나',
      common: '업체가 견적 현장에서 판단',
      ours: '계약·사진·현장자료로 범위를 먼저 정리',
    },
    {
      question: '무엇을 비교하나',
      common: '업체마다 다른 총액',
      ours: '같은 수량과 조건의 견적',
    },
    {
      question: '추가 공사는',
      common: '현장에서 구두 협의',
      ours: '사진·사유·비용을 작업 전 승인',
    },
    {
      question: '완료 기준은',
      common: '시공사 작업 종료',
      ours: '검수·보완·인수자료 확인',
    },
  ],
} as const

export const services = {
  eyebrow: '핵심 서비스',
  title: '말이 아니라, 문서로 기준을 남깁니다.',
  cards: [
    {
      icon: 'scope',
      title: '범위 진단',
      description: '계약·특약·사진·변경 이력을 확인해 복구 쟁점을 정리합니다.',
      output: '복구·존치 항목표',
    },
    {
      icon: 'agree',
      title: '범위 합의',
      description: '철거·복구·존치·추가 검토 항목을 구분하고 완료기준을 맞춥니다.',
      output: '범위 합의서',
    },
    {
      icon: 'compare',
      title: '동일 범위 견적',
      description: '같은 수량과 조건을 기준으로 견적을 비교할 수 있게 만듭니다.',
      output: '동일 조건 수량서',
    },
    {
      icon: 'manage',
      title: '시공관리·완료확인',
      description: '변경 승인, 공정 기록, 완료검수와 인수자료까지 관리합니다.',
      output: '완료·인수자료',
    },
  ],
  caption: '네 가지는 각각 파는 상품이 아니라, 하나의 흐름으로 이어지는 과정입니다.',
} as const

export const audience = {
  eyebrow: '이용 대상',
  title: '입장은 달라도,\n기준은 하나여야 합니다.',
  cards: [
    {
      icon: 'store',
      name: '임차인',
      headline: '과하게 철거하지 말고,\n해야 할 범위부터 확인하세요.',
      description: '퇴거를 앞둔 매장·사무실 임차인',
      ctaLabel: cta.primary,
      applicantType: 'tenant',
    },
    {
      icon: 'building',
      name: '임대인·관리자',
      headline: '공제보다 먼저, 재임대 가능한\n완료기준을 확보하세요.',
      description: '공간을 돌려받는 건물주와 관리 담당자',
      ctaLabel: cta.landlord,
      applicantType: 'landlord',
    },
    {
      icon: 'branches',
      name: '프랜차이즈·PM',
      headline: '점포마다 다른 퇴거 업무를\n같은 기준으로 관리하세요.',
      description: '여러 현장을 운영하는 본사·자산관리사',
      ctaLabel: cta.b2b,
      applicantType: 'franchise',
    },
  ],
} as const

export const process = {
  eyebrow: '진행 절차',
  title: '상담부터 인수까지, 한 흐름으로 진행합니다.',
  steps: [
    {
      title: '상담 신청',
      description: '고객 유형·현장·퇴거 일정과 가장 큰 문제를 확인합니다.',
    },
    {
      title: '계약·현장자료 확인',
      description: '계약서, 입주사진, 승인자료, 요구내용의 보유 여부를 확인합니다.',
    },
    {
      title: '현장진단과 범위 정리',
      description: '복구·존치·합의·전문검토 항목과 완료기준을 구조화합니다.',
    },
    {
      title: '합의·견적·시공관리',
      description: '동일범위 견적, 일정, 변경승인과 공정기록을 연결합니다.',
    },
    {
      title: '완료검수와 인수자료',
      description: '보완·완료확인·인수와 정산에 필요한 자료를 정리합니다.',
    },
  ],
  note: '상대방이 참여하지 않거나 법률·기술 쟁점이 있는 사건은 별도의 진단·전문가 검토 경로로 진행될 수 있습니다.',
} as const

export const deliverables = {
  eyebrow: '결과물',
  title: '공사가 끝난 뒤에도\n남는 자료를 만듭니다.',
  description:
    '진행 과정에서 정리한 기준과 기록은 문서로 남습니다. 완료 이후의 인수확인과 보증금 정산, 다음 계약을 준비하는 근거가 됩니다.',
  /** 문서 3종 (지시서 5.6) — 실제 계약서처럼 보이는 가짜 내용은 쓰지 않습니다 */
  docs: [
    {
      icon: 'scope',
      name: '원복 범위 정리서',
      alias: 'Scope Pack',
      summary: '무엇을 왜 복구해야 하는지 근거와 함께 정리한 기준 문서',
      items: [
        '계약·사진·승인기록을 정리한 증거목록',
        '공간·시설별 복구·존치·전문검토 항목',
        '같은 조건의 수량과 주요 비용·일정 변수',
      ],
    },
    {
      icon: 'approve',
      name: '합의·변경 기록',
      alias: 'Agreement Log',
      summary: '양측이 맞춘 기준과 공사 중 변경을 남기는 기록',
      items: [
        '철거·존치·비용분담 합의 내용',
        '작업 전에 승인받은 변경 사유와 비용',
        '일정과 담당 범위의 변경 이력',
      ],
    },
    {
      icon: 'handover',
      name: '완료·인수자료',
      alias: 'Handover Pack',
      summary: '검수부터 인수·정산까지 이어지는 마무리 자료',
      items: [
        '사진 예시와 검사방법이 포함된 완료기준',
        '보완 목록과 재검수 결과',
        '인수확인과 정산에 필요한 자료',
      ],
    },
  ],
  termNote: '소비자 화면에서는 「원복 범위 정리서」를 기본 명칭으로 사용하고 영문은 보조로 표기합니다.',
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
      title: '증빙은 범위 진단과 같습니다',
      text: '철거 전 사진과 계약·면적 자료는 복구 범위를 정리할 때 쓰는 자료와 거의 같습니다.',
    },
    {
      icon: 'approve',
      title: '준비를 맡기셔도 됩니다',
      text: '적격 확인부터 정산 서류 정리까지 함께 진행합니다. 지원 여부와 금액은 보장하지 않습니다.',
    },
  ],
  linkLabel: '폐업·철거 지원금 자세히 보기',
} as const

/** 퇴거 과정에서 이어지는 전문서비스 (지시서 5.8) — 자격자 직접계약 원칙을 함께 고지 */
export const professional = {
  eyebrow: '확장 서비스',
  title: '퇴거는 공사만으로 끝나지 않습니다.',
  lead: '원상태로는 각 분야에 필요한 자료를 정리해 전달합니다. 자격이 필요한 업무는 고객이 해당 전문가와 직접 계약합니다.',
  items: [
    {
      icon: 'shield',
      name: '보험',
      text: '시공사 보험 유효성을 확인하고 공사 중 위험을 정리합니다.',
    },
    {
      icon: 'compare',
      name: '세무',
      text: '폐업비용·세금계산서·자산매각 자료를 세무사에게 전달할 형태로 정리합니다.',
    },
    {
      icon: 'document',
      name: '행정',
      text: '지원금 요건을 확인하고 제출자료 누락을 줄입니다.',
    },
    {
      icon: 'evidence',
      name: '법률',
      text: '미합의 쟁점의 사실관계를 정리해 변호사 검토 시간을 줄입니다.',
    },
  ],
  notice: '보험 모집, 세무 대리, 행정 서류 대행, 법률 의견과 대리는 해당 자격 전문가와 고객이 직접 계약합니다.',
} as const

export const trust = {
  eyebrow: '신뢰 원칙',
  title: '숫자를 앞세우는 대신,\n지킬 수 있는 원칙부터 약속합니다.',
  principles: [
    {
      icon: 'split',
      title: '진단과 시공의 분리',
      description: '범위를 정하는 일과 공사를 파는 일을 분리해 판단이 흔들리지 않게 합니다.',
    },
    {
      icon: 'choice',
      title: '시공사 선택의 자유',
      description: '범위 정리와 검수만 이용하고, 고객이 고른 외부 시공사로 공사할 수 있습니다.',
    },
    {
      icon: 'evidence',
      title: '근거가 남는 판단',
      description: '판단 근거를 계약과 사진으로 남겨 누구에게든 같은 기준을 설명할 수 있습니다.',
    },
    {
      icon: 'approve',
      title: '작업 전 변경 확인',
      description: '변경 범위와 비용은 작업을 시작하기 전에 확인받고 기록합니다.',
    },
    {
      icon: 'document',
      title: '완료의 문서화',
      description: '완료기준과 인수자료를 문서로 남겨 정산과 반환 절차로 연결합니다.',
    },
    {
      icon: 'shield',
      title: '자격영역의 분리',
      description: '법률·세무·행정·보험은 해당 자격 전문가와 고객이 직접 계약합니다.',
    },
  ],
} as const

/** 서비스 역할 고지 (지시서 6.5) — 신뢰 섹션 하단과 이용약관에 함께 사용 */
export const roleNotices = [
  '무료 계약서 확인은 원상복구 특약의 ‘확인 필요 항목’을 안내하는 사전 확인이며 법률의견이 아닙니다.',
  '시공 책임은 고객과 계약한 적격 시공사의 계약조건에 따릅니다.',
  '법률·세무·행정·보험 고유업무는 해당 자격 전문가와 고객이 직접 계약합니다.',
  '실제 결과는 계약조건, 현장상태, 상대방 참여 여부, 건물규정에 따라 달라질 수 있습니다.',
] as const

export const faq = {
  eyebrow: 'FAQ',
  title: '자주 묻는 질문',
  items: [
    {
      id: 'timing',
      question: '언제 신청하는 것이 좋나요?',
      answer:
        '공사나 계약종료 일정이 정해지는 즉시 문의하는 편이 좋습니다. 일정이 촉박할수록 합의·견적·건물승인을 준비할 선택지가 줄어들 수 있습니다.',
    },
    {
      id: 'materials',
      question: '어떤 자료를 준비해야 하나요?',
      answer:
        '임대차계약서·특약, 입주 당시 사진, 인테리어 승인자료, 임대인 요구내용, 기존 견적서가 있으면 확인이 빨라집니다. 처음부터 모든 자료가 있어야 신청할 수 있는 것은 아닙니다.',
    },
    {
      id: 'landlord',
      question: '임대인이 참여하지 않아도 진행할 수 있나요?',
      answer:
        '현재 자료와 현장상태를 바탕으로 확인 가능한 범위를 먼저 정리할 수 있습니다. 다만 합의·인수 결과는 상대방 참여와 계약조건에 따라 달라질 수 있습니다.',
    },
    {
      id: 'contractor',
      question: '원상태로가 안내한 시공사를 반드시 이용해야 하나요?',
      answer:
        '아닙니다. 범위 정리와 완료검수만 이용하고 고객이 선택한 외부 시공사로 공사할 수 있습니다.',
    },
    {
      id: 'legal',
      question: '법률적인 책임도 판단해 주나요?',
      answer:
        '원상태로는 사실·현장기술 자료를 구조화합니다. 법률의견·서면작성·협상대리·소송은 변호사와 직접 계약해 진행합니다.',
    },
    {
      id: 'subsidy',
      question: '폐업지원금도 받을 수 있나요?',
      answer:
        '점포철거비 지원은 공사를 시작하기 전에 신청하고 확인을 받아야 합니다. 철거를 먼저 끝내면 요건을 갖춰도 대상에서 빠지므로, 복구 범위를 정리하는 단계에서 함께 확인하는 편이 안전합니다. 원상태로는 요건 확인과 자료 준비를 돕지만 지원 여부와 금액은 보장하지 않습니다. 자세한 내용은 폐업 지원금 안내 페이지에서 확인하실 수 있습니다.',
    },
    {
      id: 'subsidy-agency',
      question: '지원금 신청을 대신 해 주실 수 있나요?',
      answer:
        '적격 확인, 일정 역산, 증빙·서류 준비, 정산 자료 정리까지 원상태로가 함께 진행합니다. 다만 보수를 받고 행정기관 제출 서류를 대신 작성·제출하는 업무는 자격이 필요하므로, 그 부분이 필요하면 제휴 행정사와 고객이 직접 계약합니다.',
    },
    {
      id: 'region',
      question: '수도권 외 지역도 가능한가요?',
      answer:
        '상담 접수 후 지역과 현장 조건을 확인해 가능 여부를 안내합니다.',
    },
    {
      id: 'price',
      question: '비용은 언제 안내되나요?',
      answer:
        '자료·면적·현장조건과 필요한 서비스 범위를 확인한 뒤, 유료 진행 전에 비용과 포함범위를 먼저 안내합니다.',
    },
  ],
} as const

export const finalCta = {
  titleLine1: '퇴거가 가까워질수록 선택할 수 있는 방법은 줄어듭니다.',
  titleLine2: '공사를 정하기 전에, 복구 범위부터 확인해 보세요.',
} as const

export const footer = {
  description:
    '원상태로는 계약과 현장자료를 바탕으로 원상복구 범위를 정리하고, 합의부터 완료확인·인수까지 연결하는 상업공간 퇴거 플랫폼입니다.',
  legalLinks: [
    { label: '개인정보처리방침', to: '/privacy' },
    { label: '이용약관', to: '/terms' },
  ],
  pendingInfoNote: '사업자 정보와 연락처는 운영 준비가 완료되는 대로 게시할 예정입니다.',
  copyright: `© ${new Date().getFullYear()} 원상태로. All rights reserved.`,
} as const

/** 상담 신청 페이지 문구 */
export const applyPage = {
  title: '무료 원복 상담 신청',
  steps: [
    {
      key: 'who',
      title: '상담 주체',
      question: '누구의 입장에서 상담이 필요하신가요?',
      helper: '입장에 맞춰 확인 항목과 안내 내용을 준비합니다.',
    },
    {
      key: 'site',
      title: '현장 정보',
      question: '어떤 공간인가요?',
      helper: '대략적인 정보만으로도 충분합니다. 정확하지 않아도 괜찮아요.',
    },
    {
      key: 'issue',
      title: '문제·자료',
      question: '무엇이 가장 걱정되나요?',
      helper: '해당하는 항목을 모두 선택해 주세요. 자료는 없어도 신청할 수 있습니다.',
    },
    {
      key: 'contact',
      title: '연락·동의',
      question: '어떻게 연락드리면 될까요?',
      helper: '입력하신 연락처는 상담 안내 목적으로만 사용합니다.',
    },
  ],
  materialsQuestion: '지금 갖고 계신 자료가 있나요?',
  materialsHelper: '보유 여부만 알려 주세요. 파일은 상담 접수 후 별도의 안전한 경로로 안내드립니다.',
  exitDateHelper: '아직 정해지지 않았다면 비워 두셔도 됩니다.',
  noteLabel: '추가로 알려주실 내용 (선택)',
  notePlaceholder: '예) 임대인이 전체 철거를 요구하는데 계약서에는 관련 특약이 없습니다.',
  noteCaution: '주민등록번호·계좌번호 등 민감한 정보는 적지 말아 주세요.',
  privacyConsentLabel: '(필수) 개인정보 수집·이용에 동의합니다.',
  marketingConsentLabel: '(선택) 서비스 소식·정보 수신에 동의합니다.',
  submitLabel: '상담 신청 접수하기',
  submittingLabel: '접수 중…',
  prevLabel: '이전',
  nextLabel: '다음',
  backToHomeLabel: '메인으로',
  errorSummaryTitle: '확인하지 않은 항목이 있습니다.',
  errors: {
    network: '연결이 원활하지 않아 접수하지 못했습니다. 입력하신 내용은 그대로 유지되니, 잠시 후 다시 접수해 주세요.',
    server: '현재 접수를 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.',
    duplicate: '같은 번호로 진행 중인 상담이 있는지 확인이 필요합니다. 잠시 후 다시 시도하시거나, 이전 접수 내용을 기다려 주세요.',
    turnstile: '보안 확인을 다시 진행해 주세요.',
    invalid: '입력 내용을 다시 확인해 주세요.',
  },
} as const

export const completePage = {
  title: '상담 신청이 완료되었습니다.',
  description:
    '접수 내용을 확인한 뒤 담당자가 연락드립니다. 계약서, 입주 당시 사진, 임대인의 요청 내용을 미리 준비해 두시면 상담이 더 빨라집니다.',
  receiptLabel: '접수번호',
  receivedAtLabel: '접수 시각',
  summaryTitle: '신청 내용 요약',
  nextStepsTitle: '다음 절차',
  nextSteps: [
    { title: '접수 확인', description: '남겨주신 내용과 일정을 확인합니다.' },
    { title: '자료 안내', description: '필요한 자료와 안전한 제출 방법을 안내드립니다.' },
    { title: '진행범위·비용 안내', description: '확인된 내용을 바탕으로 진행 범위와 비용을 먼저 안내합니다.' },
  ],
  maskingNotice:
    '자료를 보내실 때는 주민등록번호·계좌번호 등 민감정보를 가린 뒤 제출해 주세요.',
  homeButton: '홈으로 돌아가기',
  materialsButton: '준비자료 확인하기',
} as const

export const notFoundPage = {
  code: '404',
  title: '요청하신 페이지를 찾을 수 없습니다.',
  description: '주소가 바뀌었거나 잘못 입력되었을 수 있습니다.',
  homeButton: '메인으로 이동',
  applyButton: '상담 신청하기',
} as const

export const meta = {
  title: '원상태로 | 상업공간 퇴거·원상복구, 범위부터',
  description: brand.oneLiner,
  ogTitle: brand.coreMessage,
} as const
