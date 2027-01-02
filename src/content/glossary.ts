/**
 * 용어 사전 (/glossary)
 * 철거·원상복구 견적서와 계약서에서 자주 만나는 말을 짧게 풀었습니다.
 * 정의는 한두 문장으로, 현장에서 쓰는 뜻을 기준으로 적습니다.
 */

export interface Term {
  id: string
  term: string
  /** 같이 쓰는 말 */
  also?: string
  definition: string
  /** 관련 글 (articles 의 slug) */
  article?: string
}

export interface TermGroup {
  title: string
  terms: Term[]
}

export const glossary: TermGroup[] = [
  {
    title: '계약·범위',
    terms: [
      {
        id: 'restoration',
        term: '원상복구',
        also: '원상회복',
        definition:
          '임대차가 끝날 때 임차인이 빌린 공간을 원래 상태로 되돌려 임대인에게 돌려주는 일입니다. 법률 용어는 원상회복이며, 어디까지 되돌릴지는 계약서와 입주 당시 상태에 따라 달라집니다.',
        article: 'restoration-scope',
      },
      {
        id: 'scope-sheet',
        term: '범위확인서',
        definition:
          '시설을 철거·복구·존치·협의로 나누고 수량과 기준을 적은 문서입니다. 원상태로는 이 문서를 먼저 만들고 견적과 완료 검수의 기준으로 씁니다. 사실과 기술 내용을 정리한 문서이며 법률 의견은 아닙니다.',
        article: 'restoration-scope',
      },
      {
        id: 'keep',
        term: '존치',
        definition:
          '철거하지 않고 그대로 두기로 한 시설입니다. 다음 임차인이 쓸 냉난방기나 유리 칸막이처럼 임대인과 합의한 시설이 해당합니다.',
      },
      {
        id: 'special-terms',
        term: '특약',
        definition:
          '표준 계약 조항 외에 당사자끼리 따로 정한 약속입니다. 원상복구의 기준 상태와 범위를 특약에 어떻게 적었는지가 퇴거 때 가장 중요한 자료가 됩니다.',
        article: 'move-in-records',
      },
      {
        id: 'handover',
        term: '인도',
        also: '명도',
        definition:
          '공간을 비우고 열쇠를 넘겨 임대인이 쓸 수 있는 상태로 돌려주는 일입니다. 인도일까지 공사와 검수를 마치는 것이 퇴거 일정의 기준입니다.',
        article: 'move-out-timeline',
      },
      {
        id: 'wear',
        term: '통상의 손모',
        also: '자연 마모',
        definition:
          '정상적으로 사용하면서 시간이 지나 생기는 닳음과 변색을 말합니다. 어디까지를 통상의 손모로 볼지는 계약과 사용 기간, 상태에 따라 판단이 달라집니다.',
      },
      {
        id: 'takeover',
        term: '시설 인수',
        definition:
          '전 임차인이 설치한 인테리어와 설비를 넘겨받아 쓰는 것입니다. 인수한 시설을 퇴거 때 누가 철거하는지는 계약서와 인수 경위에 따라 달라집니다.',
        article: 'previous-tenant-facilities',
      },
      {
        id: 'completion-sheet',
        term: '완료확인서',
        definition:
          '공사가 합의한 범위대로 끝났는지 현장과 대조해 확인하고 남기는 문서입니다. 공사 전후 사진과 함께 보관합니다.',
      },
    ],
  },
  {
    title: '공사·공정',
    terms: [
      {
        id: 'interior-demolition',
        term: '인테리어 철거',
        also: '내부 철거',
        definition:
          '건물 구조는 그대로 두고 실내의 마감과 시설을 떼어내는 공사입니다. 건물 전체를 허무는 해체 공사와 구분합니다.',
      },
      {
        id: 'partial',
        term: '부분 철거',
        definition:
          '남길 시설을 정하고 필요한 부분만 철거하는 방식입니다. 남기는 시설을 어떻게 보호할지도 함께 정해야 합니다.',
      },
      {
        id: 'protection',
        term: '보양',
        definition:
          '공사 중에 승강기, 복도, 남겨 둘 시설이 상하지 않도록 덮개와 보호재로 감싸는 작업입니다. 건물 규정으로 요구하는 경우가 많습니다.',
      },
      {
        id: 'base',
        term: '바탕 정리',
        definition:
          '마감재를 떼어낸 뒤 접착제 자국과 튀어나온 부분을 정리해 다음 마감을 할 수 있게 만드는 작업입니다. 견적서에서 복구 수준을 가르는 기준이 됩니다.',
        article: 'demolition-cost-factors',
      },
      {
        id: 'finish',
        term: '마감',
        definition:
          '천장, 벽, 바닥의 눈에 보이는 최종 면을 말합니다. 도장, 타일, 바닥재가 대표적이며 어느 마감 수준까지 되돌릴지에 따라 공사 범위가 달라집니다.',
      },
      {
        id: 'light-partition',
        term: '경량 칸막이',
        also: '가벽',
        definition:
          '경량 철골 틀에 석고보드를 붙여 만든 벽입니다. 공간을 나누려고 임차인이 설치한 경우가 많아 원상복구에서 철거 대상이 되기 쉽습니다.',
      },
      {
        id: 'tex',
        term: '천장 텍스',
        definition:
          '사무실과 상가 천장에 많이 쓰는 판 모양의 천장 마감재입니다. 오래된 건물은 철거 전에 석면 함유 여부를 확인합니다.',
        article: 'asbestos-check',
      },
      {
        id: 'deco-tile',
        term: '데코타일',
        definition:
          '접착제로 붙이는 얇은 바닥재입니다. 떼어낸 뒤 남는 접착제를 제거하는 바탕 정리가 함께 필요합니다.',
      },
      {
        id: 'panel-board',
        term: '분전반',
        definition:
          '전기를 회로별로 나누어 보내는 차단기 함입니다. 임차인이 전기 용량을 늘리거나 회로를 추가했다면 처리 범위를 협의합니다.',
      },
      {
        id: 'duct',
        term: '덕트',
        definition:
          '주방 배기나 환기, 냉난방 공기를 보내는 통로입니다. 음식점 철거에서 물량과 비용에 영향을 크게 주는 설비입니다.',
      },
      {
        id: 'plumbing',
        term: '급배수 막음',
        definition:
          '철거한 주방이나 세면대의 급수관과 배수관 끝을 막아 누수가 없게 마감하는 작업입니다.',
      },
    ],
  },
  {
    title: '간판·외부',
    terms: [
      {
        id: 'projecting-sign',
        term: '돌출 간판',
        definition:
          '건물 벽면에서 직각으로 튀어나오게 설치한 간판입니다. 높은 곳에 있어 작업 차량과 보행자 안전 조치가 필요합니다.',
        article: 'signage-removal',
      },
      {
        id: 'awning',
        term: '어닝',
        definition: '출입구나 창 위에 설치하는 천막형 차양입니다. 철거하면 외벽에 고정 자국이 남습니다.',
        article: 'signage-removal',
      },
      {
        id: 'anchor-hole',
        term: '타공 자리',
        also: '볼트 구멍',
        definition:
          '간판이나 시설을 고정하려고 벽에 뚫은 구멍입니다. 메움과 부분 보수까지 할지, 면 전체를 도장할지 범위를 정해야 합니다.',
      },
    ],
  },
  {
    title: '폐기물·안전',
    terms: [
      {
        id: 'construction-waste',
        term: '건설폐기물',
        definition:
          '건설 공사에서 나오는 폐기물로, 한 공사에서 5톤 이상 발생하면 처리계획 신고와 허가 업체 위탁 등 별도의 관리를 받습니다.',
        article: 'waste-disposal-records',
      },
      {
        id: 'site-waste',
        term: '공사장 생활폐기물',
        definition:
          '인테리어·리모델링 같은 소규모 공사에서 나오는 5톤 미만의 폐기물입니다. 신고와 배출 방법은 지자체마다 다릅니다.',
        article: 'waste-disposal-records',
      },
      {
        id: 'waste-proof',
        term: '폐기물 처리 증빙',
        definition:
          '폐기물을 누가 어디로 운반해 처리했는지 보여주는 자료입니다. 위탁 계약서, 처리 확인서, 반출 사진, 세금계산서가 해당합니다.',
        article: 'waste-disposal-records',
      },
      {
        id: 'asbestos-survey',
        term: '석면 조사',
        definition:
          '건축물이나 설비를 철거·해체하기 전에 석면이 들어 있는지 확인하는 조사입니다. 일정 규모 이상은 지정된 석면조사기관이 조사합니다.',
        article: 'asbestos-check',
      },
    ],
  },
  {
    title: '지원금·정산',
    terms: [
      {
        id: 'demolition-subsidy',
        term: '점포철거비 지원',
        definition:
          '폐업하는 소상공인의 임차 점포 철거·원상복구 비용 일부를 지원하는 제도입니다. 철거 전에 신청해야 하며 조건과 금액은 공고에 따라 달라집니다.',
        article: 'subsidy-before-demolition',
      },
      {
        id: 'hope-return',
        term: '희망리턴패키지',
        definition:
          '폐업 소상공인의 사업 정리와 재취업·재창업을 돕는 정부 지원 사업입니다. 점포철거비 지원이 여기에 포함됩니다.',
        article: 'subsidy-before-demolition',
      },
      {
        id: 'exclusive-area',
        term: '전용면적',
        definition:
          '공용 공간을 뺀, 임차인이 단독으로 쓰는 면적입니다. 견적과 지원금 산정에서 기준 면적으로 쓰입니다.',
      },
      {
        id: 'change-approval',
        term: '변경 승인',
        definition:
          '합의한 범위에 없던 작업이 필요해졌을 때 사유와 비용을 먼저 확인하고 승인한 뒤 진행하는 절차입니다.',
        article: 'compare-quotes',
      },
      {
        id: 'balance',
        term: '잔금 정산',
        definition: '공사가 끝나고 검수와 보완을 마친 뒤 남은 공사비를 지급하는 일입니다.',
      },
    ],
  },
]

export const glossaryPage = {
  tag: '용어 사전',
  title: '견적서와 계약서에 나오는 말, 쉽게 풀었습니다.',
  description:
    '원상복구, 존치, 바탕 정리, 보양처럼 철거·원상복구 과정에서 자주 만나는 용어를 현장에서 쓰는 뜻으로 정리했습니다.',
} as const

export const termCount = glossary.reduce((sum, group) => sum + group.terms.length, 0)
