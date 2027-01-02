# 관리자·통계·검색 노출 작업 내역 (2027-01-02)

## 추가한 것

**관리자 화면 `/admin`**
- 비밀번호 로그인 (Cloudflare 환경 변수 `ADMIN_PASSWORD`, 12시간 세션, 연속 실패 시 잠금)
- KPI: 방문자 · 방문 수 · 페이지뷰 · 방문당 페이지 · 견적 신청 접수 · 파트너 지원 · 신청 전환율 · 이탈률 (직전 기간 대비 증감), 일별 추이, 신청까지의 흐름, 많이 본 페이지, 처음 들어온 페이지, 유입 경로, 검색엔진·AI·소셜, 링크 사이트, 광고·캠페인, 버튼 위치, 콘텐츠 이용, 기기, 시간대, 접수 분석(주체·서비스·지역·상태·경로), 접수 실패
- 접수 관리: 목록·검색·필터, 상세, 진행 상태와 관리 메모, CSV 내려받기
- 검색·노출: 검색·AI 유입, 수집 파일 점검, 검색엔진 등록 안내, 목표 검색어, 페이지별 검색 제목·설명

**방문 통계**
- 자체 수집(`/api/track`), 쿠키 없음, IP 원문 미저장, 검색 로봇 제외
- D1 테이블과 컬럼은 처음 호출 때 자동 생성 (`server/schema.ts`)

**검색·AI 노출**
- 공개 페이지 24개를 본문이 들어 있는 HTML로 사전 렌더링, 없는 주소는 404 응답
- 페이지별 제목 · 설명 · canonical · 공유 태그 · 구조화 데이터(Organization, WebSite, Service, FAQPage, HowTo, Article, BreadcrumbList, ItemList, DefinedTermSet)
- `sitemap.xml` · `robots.txt`(검색·AI 수집기 허용) · `rss.xml` · `llms.txt` · `llms-full.txt` 자동 생성

**콘텐츠**
- 가이드 글 11편 (`/guide/:slug`), 용어 사전 31개 (`/glossary`), 자주 묻는 질문 모음 (`/faq`)
- 서비스 상세에 “○○란?” 정의와 관련 글, 메인에 가이드 글 소개, 푸터에 서비스·자료 링크

## 바뀐 것

- 모든 주소를 `index.html`로 보내던 `_redirects` 규칙 삭제 (페이지별 HTML로 대체)
- `public/sitemap.xml`, `public/robots.txt` 삭제 (빌드 때 생성)
- 페이지 제목 관리: `usePageMeta` → `src/seo/routes.ts` 한 곳
- 개인정보처리방침에 “자동으로 수집되는 방문 기록” 항목 추가, 문서 버전 `2027-01-02.draft`

## 운영자가 해야 하는 일

`LAUNCH_CHECKLIST.md` 2-1 참고: 관리자 비밀번호 등록, 네이버 서치어드바이저·구글 서치 콘솔 등록.
