# 디자인 개선 변경 내역 (v2.0)

개선지시서 「원상태로 홈페이지 PC·모바일 디자인 및 레이아웃 개선지시서 v2.0」을 기준으로 작업했습니다. 기존 라우팅·상담 폼·Pages Function·D1·Turnstile·법적 페이지는 그대로 두고 디자인과 레이아웃만 손봤습니다.

## GitHub에 올릴 때

**주의: `wrangler.toml`은 절대 덮어쓰지 마세요.** 그 파일에는 직접 넣으신 D1 데이터베이스 ID가 들어 있습니다. 덮어쓰면 배포가 다시 실패합니다.

압축을 풀면 아래 10개 파일만 들어 있습니다. 이 작업에서 바뀐 것만 담았으니, GitHub에서 같은 위치의 파일을 이 내용으로 교체하시면 됩니다. 폴더 구조가 그대로 유지되어 있어 폴더째 드래그해서 올려도 됩니다.

```
DESIGN_AUDIT.md
CHANGELOG_DESIGN.md
src/content/siteContent.ts
src/pages/HomePage.tsx
src/pages/ApplyPage.tsx
src/styles/tokens.css
src/styles/base.css
src/styles/chrome.css
src/styles/home.css
src/styles/pages.css
```

교체 후 GitHub에 저장(Commit)하면 Cloudflare가 자동으로 다시 배포합니다.

## 수정한 파일 (6개)

| 파일 | 무엇을 바꿨나 |
| --- | --- |
| `src/styles/tokens.css` | 컬러·타이포·간격·라운드·그림자 토큰을 v2.0 기준으로 교체. Deep Green(#176B4B)·Warning(#F29E2F) 추가, Light Green을 #EAF7F0으로, 보조 텍스트를 #667085로, 경계선을 #DDE8E1로 변경. H1 34~56px, H2 27~40px으로 상향하고 섹션 리드(17~21px)·카드 본문(15~17px) 토큰 신설 |
| `src/styles/home.css` | 전면 재작성. 새 섹션 스타일(Quick trust·비교표·인과 연쇄·가로 타임라인·문서 카드·전문서비스)과 360/768/1024/1280px 반응형 규칙 |
| `src/styles/base.css` | 앵커 여백을 96px로 통일 |
| `src/styles/chrome.css` | 모바일 앵커 여백 84px로 조정 |
| `src/content/siteContent.ts` | 새 섹션 카피 3종(`trustStrip`·`difference`·`professional`) 추가, `problems`를 인과 연쇄 구조로, `deliverables`를 문서 3종으로 재구성. 서비스 카드에 산출물 필드 추가, 신뢰 원칙에 자격영역 분리 추가 |
| `src/pages/HomePage.tsx` | 섹션 순서를 지시서 13섹션 구조로 재작성 |
| `src/pages/ApplyPage.tsx` | PC 좌측 단계 레일 추가(폼 로직은 변경 없음) |
| `src/styles/pages.css` | 상담 폼 PC 2단 레이아웃(1,080px / 레일 280px / 폼 696px) |

## 추가한 문서 (2개)

| 파일 | 내용 |
| --- | --- |
| `DESIGN_AUDIT.md` | 개선 전 감사 결과와 개선 후 계측값·검증 결과 |
| `CHANGELOG_DESIGN.md` | 이 문서 |

## 손대지 않은 것

- 라우팅 6경로, 상담 4단계 폼 로직, 검증 규칙
- `functions/api/consultations.ts`, `migrations/`, `shared/consultationSchema.ts`
- Turnstile 서버 검증, D1 스키마, 개인정보 동의 처리, 성공·실패 분기
- `publicContentFlags`(미검증 수치·후기·가격·SLA 숨김 구조)
- SEO 메타·JSON-LD·robots·sitemap·보안 헤더
- `wrangler.toml`(이미 넣으신 D1 ID 그대로 유지)

## 화면 구성 (13섹션)

01 헤더 · 02 히어로 · 03 Quick trust strip · 04 문제 인과 연쇄 · 05 차이 비교표 · 06 핵심 서비스 4단계 · 07 진행 절차 5단계 · 08 결과물 문서 3종 · 09 이용 대상 · 10 전문서비스 · 11 신뢰 원칙 · 12 FAQ · 13 최종 CTA·푸터

## 검증 결과 요약

- `npm run typecheck` / `npm run lint` / `npm run build` 통과
- 360 / 390 / 768 / 1024 / 1440px 가로 스크롤 없음
- 모바일 첫 화면(390×844)에서 H1·설명·주 CTA·비주얼이 모두 노출
- 폼 4단계 진행, API 403·400·405 분기 실제 호출로 확인
- 접근성: H1 1개, 제목 순서 정상, 14px 미만 글자 0개, 44px 미만 터치 영역 0개
