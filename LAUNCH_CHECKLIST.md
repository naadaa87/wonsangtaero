# 출시 전 체크리스트

코드는 배포 가능한 상태지만, 아래 항목은 운영자가 확정해야 채울 수 있어서 비워 두거나 숨겨 두었습니다. 항목마다 손댈 파일 위치를 함께 적었으니 확정되는 대로 하나씩 지워 나가면 됩니다.

## 1. 인프라 (배포 전 필수)

- [ ] **D1 데이터베이스 생성** — `npx wrangler d1 create wonsangtaero-db` 실행 후, 출력된 ID를 `wrangler.toml`의 `REPLACE_WITH_YOUR_D1_DATABASE_ID` 자리에 넣고 커밋
- [ ] **원격 테이블 생성** — `npm run db:migrate:remote` 1회 실행
- [ ] **Turnstile 실제 키 발급** — Cloudflare 대시보드에서 위젯을 만들고 배포 도메인(`*.pages.dev` 포함) 등록
- [ ] **Pages 환경 변수 등록** — `VITE_TURNSTILE_SITE_KEY`(일반 변수), `TURNSTILE_SECRET_KEY`(반드시 Secret). 키 없이 배포하면 신청 폼 마지막 단계에서 제출이 막히므로, 이것이 사실상 접수 기능의 켜고 끄는 스위치 역할을 합니다
- [ ] **(선택) 알림 웹훅** — 새 접수를 슬랙 등으로 받으려면 `LEAD_NOTIFICATION_URL`을 Secret으로 등록. 개인정보 없는 요약만 전송됩니다

## 2. 도메인 확정 후

- [ ] `index.html` — 주석 처리된 canonical / og:url 두 줄의 주석을 풀고 `[FINAL_DOMAIN]`을 실제 도메인으로 교체
- [ ] `public/sitemap.xml` — `[FINAL_DOMAIN]` 3곳 교체
- [ ] `public/robots.txt` — 맨 아래 Sitemap 줄의 주석을 풀고 도메인 교체
- [ ] Pages 환경 변수 `SITE_URL`에 최종 도메인 등록 (API Origin 검증에 사용)
- [ ] Cloudflare Pages에서 커스텀 도메인 연결, www/루트 중 하나로 301 통일
- [ ] 기본 제공되는 `*.pages.dev` 주소를 최종 도메인으로 301 리디렉션 (Bulk Redirects)

## 3. 사업자 정보·연락처 (확정 전 게시 금지)

현재 푸터에는 "사업자 정보와 연락처는 운영 준비가 완료되는 대로 게시할 예정입니다"라는 안내만 나갑니다. 임의의 주소나 번호를 넣지 않았습니다.

- [ ] 법인명·대표자·주소·사업자등록번호 확정 → `src/content/siteContent.ts`의 `operational.businessInfo` 채우기 (푸터에 자동 반영)
- [ ] 대표 전화·이메일 확정 → 같은 파일의 `operational.phone` / `operational.email`
- [ ] 이용약관의 사업자 정보 자리 채우기 → `src/content/legalContent.ts`에서 `[확정 필요]` 검색

## 4. 약관·개인정보 (전문가 검토 필요)

두 문서 모두 지금은 "시행 전 초안" 배지가 붙은 상태로 게시됩니다.

- [ ] 개인정보처리방침 — 보유기간, 처리위탁 현황, 보호책임자 성명·연락처 확정 (`legalContent.ts`의 `[확정 필요]` 항목)
- [ ] 이용약관 — 서비스 상품·환불 정책 반영
- [ ] 변호사 등 전문가 검토 후 `legalContent.ts`의 `isDraft: true` 두 곳을 `false`로 변경하고 시행일 기입
- [ ] D1 접수 데이터 열람 권한자 지정, 보유기간 경과 데이터 삭제 절차 문서화

## 5. 검증 전까지 숨겨 둔 콘텐츠 (임의로 켜지 않기)

`src/content/siteContent.ts`의 `publicContentFlags`가 전부 `false`입니다. 각 플래그는 아래 조건이 충족된 뒤에만 켭니다.

- [ ] `showProofNumbers` — 840곳·130명+ 등 실적 수치: 산정 기준·귀속·증빙 감사 완료 후
- [ ] `showClientLogos` / `showTestimonials` — 실거래 확인과 사용 허락·후기 동의 확보 후
- [ ] `showPricing` — 상품 구성·포함 범위·환불 정책 확정 후
- [ ] `showResponseSla` — "N시간 내 연락" 문구: 실제 인력과 영업시간으로 지킬 수 있게 된 후
- [ ] `showOperatingAreaClaim` — 운영지역 단정 문구: 지역 정책 확정 후 (그 전까지는 "접수 후 확인" 안내 유지)

## 6. 브랜드 원본 교체

- [ ] 로고 — 현재는 지시서 방침대로 코드로 그린 마크+텍스트 로고입니다. 원본 SVG가 나오면 `src/components/Logo.tsx` 교체
- [ ] OG 이미지 — `public/og-image.png`는 임시 제작본입니다. 디자이너 제작 1200×630 이미지로 교체
- [ ] 파비콘 — `public/favicon.svg` / `apple-touch-icon.png`도 원본 아이콘으로 교체

## 7. 오픈 직전 최종 점검

- [ ] PR Preview 배포에서 실제 Turnstile 키로 상담 접수 1건 테스트 → D1에 저장 확인 (`README.md`의 조회 명령 참고)
- [ ] 360 / 768 / 1024 / 1440px 반응형과 폼 4단계·오류·완료 흐름 육안 확인
- [ ] iOS Safari, Android Chrome, Samsung Internet에서 한 번씩 접수 흐름 확인
- [ ] Lighthouse 모바일 기준 주요 항목 90점 이상 확인
- [ ] Cloudflare Web Analytics 활성화
- [ ] 상담 접수 후 응대 담당자와 연락 루틴 확정 (접수만 받고 응대가 늦으면 신뢰가 깎입니다)

## 출시 게이트

지시서 기준으로, 개인정보처리방침·이용약관·사업자 정보·D1 접근권한·응대 담당자가 확정되기 전에는 Production에서 접수를 받지 않는 것이 원칙입니다. 위 4번까지 끝나기 전에는 Production 환경 변수에 Turnstile 키를 넣지 않는 방법으로 접수를 잠가 둘 수 있습니다.
