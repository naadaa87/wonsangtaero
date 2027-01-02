/**
 * 검색엔진·AI 가 읽는 파일 만들기: sitemap.xml · robots.txt · rss.xml · llms.txt · llms-full.txt
 * 빌드 때 scripts/prerender.mjs 가 호출해 dist/ 에 씁니다.
 */
import { articles } from '../content/articles'
import { services } from '../content/design'
import { glossary } from '../content/glossary'
import { faqGroups } from '../content/faqPage'
import { serviceSummaries } from '../content/serviceSummaries'
import { roleNotices } from '../content/siteContent'
import { indexableRoutes } from './routes'
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, absoluteUrl } from './site'

const xml = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function sitemapXml(): string {
  const urls = indexableRoutes()
    .map(
      (meta) => `  <url>
    <loc>${xml(absoluteUrl(meta.path))}</loc>
    <lastmod>${meta.lastmod}</lastmod>${meta.priority ? `\n    <priority>${meta.priority.toFixed(1)}</priority>` : ''}
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

/** 수집을 명시적으로 허용하는 검색·AI 수집기 */
const CRAWLERS = [
  'Googlebot',
  'Yeti', // 네이버
  'Daum', // 다음
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
]

export function robotsTxt(): string {
  const rules = `Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /apply`
  return `# ${SITE_NAME} — 검색엔진과 AI 검색·답변 서비스의 수집을 허용합니다.
# 신청 화면과 관리자 화면, API 는 수집 대상이 아닙니다.

User-agent: *
${rules}

${CRAWLERS.map((name) => `User-agent: ${name}`).join('\n')}
${rules}

Sitemap: ${SITE_URL}/sitemap.xml
`
}

export function rssXml(): string {
  const items = [...articles]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map((article) => {
      const url = absoluteUrl(`/guide/${article.slug}`)
      return `    <item>
      <title>${xml(article.title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <category>${xml(article.category)}</category>
      <pubDate>${new Date(`${article.published}T09:00:00+09:00`).toUTCString()}</pubDate>
      <description>${xml(article.answer)}</description>
    </item>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${SITE_NAME} 퇴거 가이드`)}</title>
    <link>${SITE_URL}/guide</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>${xml('상가·사무실 퇴거와 철거·원상복구를 준비하는 분을 위한 가이드 글')}</description>
    <language>ko-KR</language>
${items}
  </channel>
</rss>
`
}

/** llms.txt — AI 가 사이트 구조와 핵심 내용을 빠르게 파악하도록 돕는 안내 파일 */
export function llmsTxt(): string {
  const link = (name: string, path: string, note: string) => `- [${name}](${absoluteUrl(path)}): ${note}`
  return `# ${SITE_NAME}

> ${SITE_NAME}는 ${SITE_TAGLINE}입니다. ${SITE_DESCRIPTION}

## 서비스의 역할

${roleNotices.map((notice) => `- ${notice}`).join('\n')}
- 평균 단가나 확정 금액은 사이트에 게시하지 않습니다. 비용은 현장 확인과 범위 정리 후 항목별 견적으로 안내합니다.

## 서비스

${link('서비스 안내', '/services', '전체 서비스 목록')}
${services.map((s) => link(s.name, `/services/${s.slug}`, s.intro)).join('\n')}

## 퇴거 가이드 글

${link('퇴거 준비 가이드', '/guide', '퇴거 일정표, 현장 체크리스트, 견적서 비교 항목')}
${articles.map((a) => link(a.title, `/guide/${a.slug}`, a.answer)).join('\n')}

## 참고 자료

${link('용어 사전', '/glossary', '철거·원상복구 견적서와 계약서에 나오는 용어 풀이')}
${link('자주 묻는 질문', '/faq', '견적, 범위, 계약, 폐기물, 지원금, 파트너 등록에 관한 질문과 답')}
${link('폐업 지원금 안내', '/support', '점포철거비 지원 신청 순서와 준비 서류')}
${link('시공 파트너 모집', '/partners', '철거·원상복구 시공팀 등록 절차와 운영 기준')}

## 전체 내용

- [llms-full.txt](${SITE_URL}/llms-full.txt): 서비스 정의, 가이드 글, 용어, 자주 묻는 질문의 본문 전체
`
}

/** llms-full.txt — 본문 전체를 마크다운으로 */
export function llmsFullTxt(): string {
  const parts: string[] = [
    `# ${SITE_NAME} — ${SITE_TAGLINE}`,
    `> ${SITE_DESCRIPTION}`,
    `출처: ${SITE_URL}/`,
    '## 서비스의 역할',
    roleNotices.map((notice) => `- ${notice}`).join('\n'),
    '## 서비스',
  ]

  for (const service of services) {
    const summary = serviceSummaries[service.slug]
    parts.push(
      `### ${summary?.question ?? service.name}`,
      `${summary?.answer ?? service.intro}\n\n- 대상: ${service.audience}\n- 주요 작업: ${service.work.join(' / ')}\n- 준비 자료: ${service.prep.join(' / ')}\n- 참고: ${service.tip}\n- 페이지: ${absoluteUrl(`/services/${service.slug}`)}`,
    )
  }

  parts.push('## 퇴거 가이드 글')
  for (const article of articles) {
    parts.push(`### ${article.title}`, `${article.answer}\n\n페이지: ${absoluteUrl(`/guide/${article.slug}`)} (최종 수정 ${article.updated})`)
    parts.push(`핵심 정리\n\n${article.points.map((point) => `- ${point}`).join('\n')}`)
    for (const section of article.sections) {
      const body: string[] = [`#### ${section.heading}`]
      if (section.paragraphs) body.push(section.paragraphs.join('\n\n'))
      if (section.table) {
        body.push(
          [
            `| ${section.table.head.join(' | ')} |`,
            `| ${section.table.head.map(() => '---').join(' | ')} |`,
            ...section.table.rows.map((row) => `| ${row.join(' | ')} |`),
          ].join('\n'),
        )
      }
      if (section.list) {
        body.push(section.list.map((item, i) => `${section.ordered ? `${i + 1}.` : '-'} ${item}`).join('\n'))
      }
      if (section.note) body.push(`참고: ${section.note}`)
      parts.push(body.join('\n\n'))
    }
    parts.push(article.faqs.map((item) => `Q. ${item.question}\nA. ${item.answer}`).join('\n\n'))
  }

  parts.push('## 용어 사전')
  for (const group of glossary) {
    parts.push(
      `### ${group.title}`,
      group.terms
        .map((term) => `- **${term.term}${term.also ? ` (${term.also})` : ''}**: ${term.definition}`)
        .join('\n'),
    )
  }

  parts.push('## 자주 묻는 질문')
  for (const group of faqGroups) {
    parts.push(
      `### ${group.title}`,
      group.items.map((item) => `Q. ${item.question}\nA. ${item.answer}`).join('\n\n'),
    )
  }

  return parts.join('\n\n') + '\n'
}
