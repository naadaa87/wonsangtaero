/**
 * 서비스 상세 페이지의 "○○란?" 정의와 관련 글.
 * 검색과 AI 답변에서 서비스의 뜻을 바로 확인할 수 있도록 한 문단으로 적습니다.
 */

export const serviceSummaries: Record<string, { question: string; answer: string; articles: string[] }> = {
  restoration: {
    question: '상가·사무실 원상복구란?',
    answer:
      '임대차가 끝날 때 매장이나 사무실을 임대인에게 돌려줄 수 있는 상태로 되돌리는 공사입니다. 임차인이 설치한 시설을 철거하고 천장·벽·바닥과 전기·설비 마감을 합의한 수준으로 복구합니다. 범위는 계약서 특약과 입주 당시 상태를 기준으로 정합니다.',
    articles: ['restoration-scope', 'previous-tenant-facilities', 'move-out-timeline'],
  },
  demolition: {
    question: '인테리어 철거란?',
    answer:
      '건물 구조는 그대로 두고 실내의 마감재와 시설을 떼어내는 공사입니다. 리모델링이나 업종 변경 전에 내부 전체를 비우거나 필요한 부분만 골라 철거하며, 남길 시설과 다음 공정이 요구하는 바탕 상태를 먼저 정합니다.',
    articles: ['demolition-cost-factors', 'compare-quotes', 'asbestos-check'],
  },
  signage: {
    question: '간판·외부 시설물 철거란?',
    answer:
      '건물 외부에 설치한 간판, 어닝, 유리 시트, 외벽 부착물을 떼어내고 고정 자국을 정리하는 작업입니다. 설치 높이와 작업 차량 접근 여부, 외벽을 어디까지 보수할지에 따라 작업 방식과 범위가 달라집니다.',
    articles: ['signage-removal', 'demolition-cost-factors'],
  },
  waste: {
    question: '폐기물·집기 처리란?',
    answer:
      '매장에 남은 집기와 철거 잔재를 분류해 반출하고 처리하는 일입니다. 재사용하거나 매각할 물품을 먼저 가려내고, 폐기물은 양과 종류에 맞는 방식으로 처리한 뒤 증빙을 남깁니다.',
    articles: ['waste-disposal-records', 'demolition-cost-factors'],
  },
  vacancy: {
    question: '공실 정비란?',
    answer:
      '임차인이 나간 공간을 점검해 다음 임차인에게 넘길 수 있는 상태로 만드는 일입니다. 남은 시설 중 재사용할 것과 철거·보수할 것을 나누고, 정비 후 상태를 사진으로 기록해 다음 임대차의 기준으로 삼습니다.',
    articles: ['landlord-handover-check', 'restoration-scope'],
  },
  plus: {
    question: '플러스 서비스란?',
    answer:
      '기본 진행에 더해 범위 정밀 진단, 임대인 협의 자료 준비, 완료 검수와 인수 확인, 지원금 증빙 정리를 따로 맡기는 유료 서비스입니다. 진행 전에 포함 항목과 비용을 안내하며, 법률·세무처럼 자격이 필요한 업무는 해당 전문가와 고객이 직접 계약합니다.',
    articles: ['restoration-scope', 'subsidy-before-demolition', 'move-in-records'],
  },
}
