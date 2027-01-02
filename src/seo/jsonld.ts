/**
 * 구조화 데이터(JSON-LD) 생성.
 * 화면에 실제로 보이는 내용만 담습니다. 확정되지 않은 연락처·주소·평점·가격은 넣지 않습니다.
 */
import type { Article } from '../content/articles'
import type { TermGroup } from '../content/glossary'
import { DEFAULT_IMAGE, LOGO_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from './site'

export type JsonLd = Record<string, unknown>
export interface Crumb {
  name: string
  path: string
}

const ORG_ID = `${SITE_URL}/#organization`
const SITE_ID = `${SITE_URL}/#website`

export const organizationLd = (): JsonLd => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl(LOGO_IMAGE),
  image: absoluteUrl(DEFAULT_IMAGE),
  description: SITE_DESCRIPTION,
  slogan: '철거부터 원상복구까지, 한 번에 원상태로.',
  knowsAbout: [
    '상가 원상복구',
    '사무실 원상복구',
    '인테리어 철거',
    '간판 철거',
    '폐기물 처리',
    '공실 정비',
    '점포철거비 지원',
  ],
})

export const websiteLd = (): JsonLd => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  inLanguage: 'ko-KR',
  publisher: { '@id': ORG_ID },
})

export const webPageLd = (path: string, name: string, description: string): JsonLd => ({
  '@type': 'WebPage',
  '@id': `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name,
  description,
  inLanguage: 'ko-KR',
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
})

export const breadcrumbLd = (crumbs: Crumb[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
})

export const faqLd = (items: readonly { question: string; answer: string }[]): JsonLd => ({
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
})

export const serviceLd = (input: {
  path: string
  name: string
  description: string
  serviceType: string[]
  audience?: string
}): JsonLd => ({
  '@type': 'Service',
  '@id': `${absoluteUrl(input.path)}#service`,
  name: input.name,
  description: input.description,
  serviceType: input.serviceType,
  url: absoluteUrl(input.path),
  provider: { '@id': ORG_ID },
  ...(input.audience ? { audience: { '@type': 'Audience', audienceType: input.audience } } : {}),
})

export const howToLd = (input: {
  path: string
  name: string
  description: string
  steps: { name: string; text: string }[]
}): JsonLd => ({
  '@type': 'HowTo',
  '@id': `${absoluteUrl(input.path)}#howto`,
  name: input.name,
  description: input.description,
  step: input.steps.map((step, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: step.name,
    text: step.text,
  })),
})

export const itemListLd = (name: string, items: { name: string; path: string }[]): JsonLd => ({
  '@type': 'ItemList',
  name,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: absoluteUrl(item.path),
  })),
})

export const articleLd = (article: Article): JsonLd => {
  const url = absoluteUrl(`/guide/${article.slug}`)
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    abstract: article.answer,
    articleSection: article.category,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: 'ko-KR',
    image: absoluteUrl(DEFAULT_IMAGE),
    mainEntityOfPage: url,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': SITE_ID },
  }
}

export const glossaryLd = (groups: TermGroup[]): JsonLd => {
  const url = absoluteUrl('/glossary')
  return {
    '@type': 'DefinedTermSet',
    '@id': `${url}#terms`,
    name: '철거·원상복구 용어 사전',
    url,
    inLanguage: 'ko-KR',
    hasDefinedTerm: groups.flatMap((group) =>
      group.terms.map((term) => ({
        '@type': 'DefinedTerm',
        '@id': `${url}#${term.id}`,
        name: term.term,
        ...(term.also ? { alternateName: term.also } : {}),
        description: term.definition,
        inDefinedTermSet: `${url}#terms`,
      })),
    ),
  }
}

/** 여러 항목을 하나의 @graph 로 묶습니다. */
export const graph = (items: JsonLd[]): string =>
  JSON.stringify({ '@context': 'https://schema.org', '@graph': items })
