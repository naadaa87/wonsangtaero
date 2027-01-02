# 원상태로 홈페이지

철거·원상복구 관리 플랫폼 「원상태로」의 공식 홈페이지입니다. 서비스 소개, 무료 견적 신청 접수, 파트너(시공팀) 지원 접수, 가이드 글, 관리자 화면(KPI·접수 관리·검색 노출)이 들어 있으며, Cloudflare Pages(정적 호스팅 + Functions + D1)에 올리는 것을 전제로 만들어져 있습니다.

## 기술 구성

- 프런트엔드: React 19 + TypeScript + Vite, react-router-dom
- 백엔드: Cloudflare Pages Functions (`functions/api/` — 접수, 방문 통계, 관리자 API)
- 검색 노출: 빌드 때 페이지별 HTML을 미리 만들고(사전 렌더링) sitemap·robots·RSS·llms.txt를 함께 생성
- 데이터베이스: Cloudflare D1 (`migrations/0001_create_consultations.sql`, `0002_add_service_and_partner.sql`)
- 봇 방지: Cloudflare Turnstile (위젯 + 서버 Siteverify 이중 검증)
- 폰트: Pretendard 다이내믹 서브셋 자체 호스팅 (`public/fonts/pretendard/`)

## 폴더 구조

```
├─ functions/api/
│  ├─ consultations.ts              # 견적 신청·파트너 지원 접수 (POST /api/consultations)
│  ├─ track.ts                      # 방문 통계 수집 (POST /api/track, 쿠키 없음)
│  └─ admin/                        # 관리자 API: 로그인, KPI, 접수 목록·상세·수정, CSV
├─ server/                          # Functions 공용 코드: 인증, 스키마 자동 보정, 유입 분류
├─ migrations/                      # D1 테이블 생성 SQL (이후 컬럼·테이블은 자동으로 추가됩니다)
├─ shared/                          # 프런트·서버 공용: 신청서 선택지/검증, 관리자 타입
├─ scripts/prerender.mjs            # 빌드 마지막에 페이지별 HTML·sitemap 등을 만드는 스크립트
├─ src/
│  ├─ pages/                        # 홈, 서비스, 파트너 모집, 퇴거 가이드, 가이드 글, 용어 사전,
│  │                                # FAQ, 지원금, 신청(4단계), 완료, 약관, 404
│  ├─ admin/                        # 관리자 화면 (/admin): KPI, 접수 관리, 검색·노출
│  ├─ seo/                          # 페이지별 제목·설명·구조화 데이터, sitemap·RSS·llms.txt 생성
│  ├─ components/                   # 헤더, 푸터, 공용 요소, Turnstile 위젯 등
│  ├─ content/                      # 문구: siteContent, design, servicesContent, articles(가이드 글),
│  │                                # glossary(용어), faqPage, subsidyContent, legalContent(약관 초안)
│  └─ styles/                       # design.css(화면 디자인), content.css(글·용어·FAQ)
├─ public/                          # 이미지, 폰트, _headers, _redirects
└─ wrangler.toml                    # Pages/D1 바인딩 설정
```

## 페이지 구성

| 경로 | 내용 |
| --- | --- |
| `/` | 메인: 약속 네 가지, 서비스, 관리 방식, 진행 절차, 지원금, 결과물, 이용 대상, 플러스 서비스, 신뢰 원칙, 파트너 모집, FAQ |
| `/services`, `/services/:slug` | 기본 서비스 5종(원상복구·인테리어 철거·간판·폐기물·공실 정비)과 플러스 서비스 |
| `/partners` | 파트너(시공팀) 모집: 혜택, 등록 절차, 배정 방식, 평가 기준, 운영 규칙 |
| `/guide` | 퇴거 준비 가이드: 일정표, 현장 체크리스트, 견적서 비교, 가이드 글 목록 |
| `/guide/:slug` | 가이드 글 (원상복구 범위, 비용, 견적 비교, 지원금, 폐기물, 석면 등) |
| `/glossary`, `/faq` | 용어 사전, 자주 묻는 질문 모음 |
| `/admin` | 관리자 화면 (비밀번호 로그인). 검색에 노출되지 않습니다 |
| `/support` | 폐업·철거 지원금 안내 |
| `/apply` | 4단계 신청 폼. 신청 주체에서 "파트너 지원"을 고르면 2~3단계가 업체 정보·자격으로 바뀝니다 |
| `/privacy`, `/terms` | 개인정보처리방침, 이용약관 (초안) |

화면 문구는 모두 `src/content/` 아래 파일에서 고칩니다. 컴포넌트를 건드릴 필요가 없습니다.

## 로컬에서 띄우기

Node 22.16.0을 사용합니다(`.nvmrc` 참고).

```bash
nvm use            # 또는 Node 22.16.0 직접 설치
npm install
cp .env.example .env.local
npm run dev        # http://localhost:5173
```

`.env.example`에 들어 있는 `VITE_TURNSTILE_SITE_KEY` 값은 Cloudflare가 제공하는 "항상 통과" 테스트 키라서 그대로 두면 됩니다. 이 키가 없으면 신청 폼 4단계에서 보안 확인 모듈 경고가 뜨고 제출이 막힙니다(의도된 동작).

`npm run dev`는 화면만 띄우는 모드라 실제 접수 API는 동작하지 않습니다. API와 D1까지 로컬에서 테스트하려면:

```bash
# 1) 로컬 D1에 테이블 생성 (최초 1회)
npm run db:migrate:local

# 2) 서버 비밀키를 .dev.vars 에 저장 (커밋 금지, 아래는 테스트용 키)
echo 'TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA' > .dev.vars

# 3) 빌드 후 wrangler로 실행
npm run cf:dev     # http://localhost:8788
```

## 배포 전 1회 작업

### 1. D1 데이터베이스 만들기

```bash
npx wrangler d1 create wonsangtaero-db
```

출력되는 `database_id`를 `wrangler.toml`의 `REPLACE_WITH_YOUR_D1_DATABASE_ID` 자리에 붙여넣고 커밋한 뒤, 원격 DB에 테이블을 만듭니다.

```bash
npm run db:migrate:remote
```

### 1-1. 테이블 확장 (2026-12 개편)

견적 신청의 "필요한 서비스"와 파트너 지원 정보를 별도 컬럼에 저장하려면 `migrations/0002_add_service_and_partner.sql`을 한 번 실행합니다. 터미널 없이 하려면 Cloudflare 대시보드 → D1 → wonsangtaero-db → Console에 아래 두 줄을 붙여 넣고 실행하면 됩니다.

```sql
ALTER TABLE consultations ADD COLUMN service_types TEXT;
ALTER TABLE consultations ADD COLUMN partner_info TEXT;
```

실행하지 않아도 접수는 됩니다. 이 경우 접수 API가 같은 내용을 `note` 맨 앞에 `[서비스] …` 또는 `[파트너 지원] …` 형태로 붙여 저장합니다.

### 2. Turnstile 위젯 만들기

Cloudflare 대시보드 → Turnstile → 위젯 추가에서 서비스 도메인(배포 후 생기는 `*.pages.dev` 포함)을 등록하고, Site Key와 Secret Key를 받아 둡니다.

## GitHub → Cloudflare Pages 연동

1. 이 저장소를 GitHub에 올립니다(`main` 브랜치 기준).
2. Cloudflare 대시보드 → Workers & Pages → Create → Pages → Connect to Git에서 저장소를 선택합니다.
3. 빌드 설정
   - Framework preset: None (또는 Vite)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. 환경 변수 (Settings → Environment variables, Production 기준)
   - `VITE_TURNSTILE_SITE_KEY` : Turnstile Site Key. 빌드 시점에 번들에 들어가는 공개 값이므로 일반 변수로 등록합니다.
   - `TURNSTILE_SECRET_KEY` : Turnstile Secret Key. 반드시 **Secret**으로 등록합니다.
   - `SITE_URL` (선택) : 최종 도메인(예: `https://example.com`). 등록하면 API의 Origin 검증에 함께 사용됩니다.
   - `LEAD_NOTIFICATION_URL` (선택) : 새 상담이 접수되면 호출할 웹훅 URL. 개인정보 없는 요약만 전송됩니다.
5. 배포가 끝나면 D1 바인딩이 `wrangler.toml` 기준으로 잡혔는지 Pages 프로젝트의 Settings → Bindings에서 확인합니다.

환경 변수를 바꾸면 `VITE_` 값은 빌드에 반영되어야 하므로 재배포가 필요합니다.

## 확인용 스크립트

```bash
npm run typecheck   # 타입 검사 (앱 + Functions)
npm run lint        # ESLint
npm run build       # 프로덕션 빌드 + 페이지별 HTML·sitemap·robots·RSS·llms.txt 생성
```

## 관리자 화면 (/admin)

주소 뒤에 `/admin`을 붙여 들어갑니다. 메뉴는 세 가지입니다.

| 메뉴 | 내용 |
| --- | --- |
| KPI | 방문자·방문 수·페이지뷰·접수·전환율·이탈률, 일별 추이, 신청까지의 흐름, 많이 본 페이지, 유입 경로(검색·AI·소셜·광고), 기기·시간대, 접수 분석 |
| 접수 관리 | 견적 신청·파트너 지원 조회, 상태 변경(신규 → 연락 완료 → … → 완료), 관리 메모, 엑셀용 CSV 내려받기 |
| 검색·노출 | 검색·AI 유입, sitemap·robots 등 수집 파일 점검, 검색엔진 등록 안내, 목표 검색어와 담당 페이지, 페이지별 검색 제목·설명 |

### 처음 한 번: 관리자 비밀번호 설정

비밀번호는 코드에 넣지 않고 Cloudflare에만 보관합니다. 설정하기 전에는 `/admin`에 안내 화면만 보입니다.

1. Cloudflare 대시보드 → Workers 및 Pages → wonsangtaero → 설정 → 변수 및 비밀
2. 유형 **비밀**, 이름 `ADMIN_PASSWORD`, 값은 8자 이상 비밀번호로 추가 (Production)
3. 배포 목록에서 최근 배포를 **다시 배포**

비밀번호를 바꾸면 기존 로그인은 모두 풀립니다. 15분 안에 8번 틀리면 잠시 잠깁니다.

### 방문 통계는 이렇게 모읍니다

- 외부 분석 도구 없이 자체 수집합니다(`/api/track` → D1 `events` 테이블). 쿠키를 쓰지 않습니다.
- IP 주소 원문은 저장하지 않고, 하루마다 바뀌는 익명 값으로 방문자를 구분합니다.
- 검색 로봇, 관리자 화면, ‘내 방문 제외’를 켠 브라우저는 집계에서 빠집니다.
- 필요한 테이블과 컬럼은 처음 호출될 때 자동으로 만들어집니다. SQL을 따로 실행할 필요가 없습니다.

## 검색·AI 노출 (SEO · AEO · GEO)

- **페이지별 HTML**: 빌드할 때 모든 공개 페이지를 본문이 들어 있는 HTML로 미리 만듭니다. 자바스크립트를 실행하지 않는 검색 로봇과 AI 수집기도 내용을 읽을 수 있습니다. 없는 주소는 404로 응답합니다.
- **제목·설명·구조화 데이터**: `src/seo/routes.ts` 한 곳에서 관리합니다. 서비스·FAQ·글·용어·진행 절차에 맞는 schema.org 데이터가 함께 들어갑니다.
- **자동 생성 파일**: `sitemap.xml`, `robots.txt`, `rss.xml`, `llms.txt`, `llms-full.txt`
- **사이트 주소**: 환경 변수 `VITE_SITE_URL` (기본값 `https://wonsangtaero.pages.dev`). 도메인을 바꾸면 이 값만 바꾸고 다시 배포합니다.
- **검색엔진 소유 확인**: `VITE_NAVER_SITE_VERIFICATION`, `VITE_GOOGLE_SITE_VERIFICATION` 에 확인 값을 넣으면 모든 페이지에 태그가 들어갑니다. 등록 순서는 관리자 화면의 검색·노출 메뉴에 있습니다.

### 가이드 글을 추가하려면

`src/content/articles.ts`의 목록에 글을 하나 더 넣으면 페이지, 목록, sitemap, RSS, llms.txt에 함께 반영됩니다. 글은 “먼저 답 → 핵심 정리 → 본문 → 자주 묻는 질문” 순서로 쓰고, 금액처럼 현장마다 달라지는 수치는 적지 않습니다. 새 글의 목표 검색어는 `src/admin/keywords.ts`에 함께 적어 둡니다.

## 접수 데이터 확인

접수 내역은 관리자 화면의 **접수 관리**에서 확인하는 것이 가장 편합니다. 원본은 D1의 `consultations` 테이블에 쌓이며, Cloudflare 대시보드 → D1 → wonsangtaero-db → Console에서 조회하거나, 터미널에서 확인할 수 있습니다.

```bash
npx wrangler d1 execute wonsangtaero-db --remote \
  --command "SELECT id, applicant_type, service_types, region_sido, created_at FROM consultations ORDER BY created_ts DESC LIMIT 20"
```

파트너 지원은 `applicant_type = 'partner'`로 같은 테이블에 들어오고, 공종·팀 규모 등은 `partner_info`(JSON)에 담깁니다. D1 Console에서 볼 때는 아래처럼 조회합니다. (`service_types`·`partner_info` 컬럼은 1-1의 SQL을 실행한 뒤부터 쓸 수 있습니다.)

```sql
SELECT id, region_sido, region_sigungu, contact_name, contact_phone, partner_info, created_at
FROM consultations WHERE applicant_type = 'partner' ORDER BY created_ts DESC;
```

## 출시 전 점검

도메인 교체, 사업자 정보 게시, 약관 확정처럼 오픈 전에 사람이 결정해야 하는 항목은 `LAUNCH_CHECKLIST.md`에 정리해 두었습니다. 배포 전에 한 번 훑어보세요.
