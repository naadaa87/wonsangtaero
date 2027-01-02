/**
 * 목표 검색어와 그 검색어를 맡는 페이지.
 * 관리자 화면의 "검색·노출" 메뉴에서 확인용으로 보여줍니다.
 * 새 글을 쓰면 여기에 검색어와 주소를 함께 추가합니다.
 */
export const keywordMap: { group: string; keywords: string[]; path: string }[] = [
  { group: '대표', keywords: ['원상태로', '상가 철거 원상복구', '철거 원상복구 업체'], path: '/' },
  { group: '서비스', keywords: ['상가 원상복구', '사무실 원상복구', '원상복구 업체'], path: '/services/restoration' },
  { group: '서비스', keywords: ['인테리어 철거', '상가 철거', '매장 철거'], path: '/services/demolition' },
  { group: '서비스', keywords: ['간판 철거', '어닝 철거', '간판 철거 비용'], path: '/services/signage' },
  { group: '서비스', keywords: ['폐기물 처리', '매장 집기 처리', '폐업 집기 정리'], path: '/services/waste' },
  { group: '서비스', keywords: ['공실 정비', '공실 원상복구', '임대인 원상복구'], path: '/services/vacancy' },
  { group: '지원금', keywords: ['점포철거비 지원', '폐업 지원금', '희망리턴패키지 철거비'], path: '/support' },
  { group: '가이드', keywords: ['원상복구 범위', '상가 원상복구 어디까지'], path: '/guide/restoration-scope' },
  { group: '가이드', keywords: ['전 임차인 시설 원상복구', '권리금 원상복구'], path: '/guide/previous-tenant-facilities' },
  { group: '가이드', keywords: ['철거 비용', '원상복구 비용', '평당 철거비'], path: '/guide/demolition-cost-factors' },
  { group: '가이드', keywords: ['철거 견적서', '철거 견적 비교'], path: '/guide/compare-quotes' },
  { group: '가이드', keywords: ['상가 퇴거 준비', '퇴거 체크리스트', '폐업 절차 철거'], path: '/guide/move-out-timeline' },
  { group: '가이드', keywords: ['점포철거비 신청 방법', '철거 전 신청'], path: '/guide/subsidy-before-demolition' },
  { group: '가이드', keywords: ['상가 입주 사진', '원상복구 특약'], path: '/guide/move-in-records' },
  { group: '가이드', keywords: ['철거 폐기물 처리', '공사장 생활폐기물', '건설폐기물 5톤'], path: '/guide/waste-disposal-records' },
  { group: '가이드', keywords: ['철거 석면 조사', '천장 텍스 석면'], path: '/guide/asbestos-check' },
  { group: '가이드', keywords: ['간판 철거 방법', '간판 철거 외벽 보수'], path: '/guide/signage-removal' },
  { group: '가이드', keywords: ['임차인 퇴거 확인', '상가 인수 점검'], path: '/guide/landlord-handover-check' },
  { group: '자료', keywords: ['원상복구 뜻', '존치 뜻', '철거 용어'], path: '/glossary' },
  { group: '자료', keywords: ['원상복구 질문', '철거 FAQ'], path: '/faq' },
  { group: '파트너', keywords: ['철거 업체 모집', '철거 파트너', '원상복구 협력업체'], path: '/partners' },
]
