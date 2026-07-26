# 원상태로 홈페이지

상업공간 퇴거·원상복구 플랫폼 「원상태로」의 공식 홈페이지입니다. 서비스 소개와 무료 상담 신청 접수가 핵심 기능이며, Cloudflare Pages(정적 호스팅 + Functions + D1)에 올리는 것을 전제로 만들어져 있습니다.

## 기술 구성

- 프런트엔드: React 19 + TypeScript + Vite, react-router-dom
- 백엔드: Cloudflare Pages Functions (`functions/api/consultations.ts`)
- 데이터베이스: Cloudflare D1 (`migrations/0001_create_consultations.sql`)
- 봇 방지: Cloudflare Turnstile (위젯 + 서버 Siteverify 이중 검증)
- 폰트: Pretendard 다이내믹 서브셋 자체 호스팅 (`public/fonts/pretendard/`)

## 폴더 구조

```
├─ functions/api/consultations.ts   # 상담 접수 API (POST /api/consultations)
├─ migrations/                      # D1 테이블 생성 SQL
├─ shared/consultationSchema.ts     # 프런트·서버 공용 선택지/검증 로직
├─ src/
│  ├─ pages/                        # 홈, 신청(4단계), 완료, 약관, 404
│  ├─ components/                   # 헤더, 푸터, Turnstile 위젯 등
│  ├─ content/                      # 페이지 문구(siteContent), 약관 초안(legalContent)
│  └─ styles/                       # 디자인 토큰과 페이지별 CSS
├─ public/                          # robots, sitemap, OG 이미지, _headers, _redirects
└─ wrangler.toml                    # Pages/D1 바인딩 설정
```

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
npm run build       # 프로덕션 빌드
```

## 접수 데이터 확인

접수 내역은 D1의 `consultations` 테이블에 쌓입니다. Cloudflare 대시보드 → D1 → wonsangtaero-db → Console에서 조회하거나, 터미널에서 확인할 수 있습니다.

```bash
npx wrangler d1 execute wonsangtaero-db --remote \
  --command "SELECT consultation_id, applicant_type, sido, created_at FROM consultations ORDER BY created_ts DESC LIMIT 20"
```

## 출시 전 점검

도메인 교체, 사업자 정보 게시, 약관 확정처럼 오픈 전에 사람이 결정해야 하는 항목은 `LAUNCH_CHECKLIST.md`에 정리해 두었습니다. 배포 전에 한 번 훑어보세요.
