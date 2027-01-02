/**
 * 페이지별 검색 정보 (제목 · 설명 · 색인 여부 · 구조화 데이터).
 *
 * 한 곳에서 정의해 세 군데에 함께 씁니다.
 *  1) 빌드 때 페이지별 HTML 을 미리 만드는 사전 렌더링 (scripts/prerender.mjs)
 *  2) 화면 이동 시 브라우저의 제목·메타 갱신 (SeoManager)
 *  3) sitemap.xml · rss.xml · llms.txt 생성
 */
import { services, stages } from '../content/design'
import { plans } from '../content/preparation'
import { faq } from '../content/siteContent'
import { findService } from '../content/servicesContent'
import { partnerFaq } from '../content/partnersContent'
import { articles, findArticle } from '../content/articles'
import { glossary } from '../content/glossary'
import { faqGroups } from '../content/faqPage'
import { serviceSummaries } from '../content/serviceSummaries'
import { DEFAULT_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, absoluteUrl } from './site'
import {
  articleLd,
  breadcrumbLd,
  faqLd,
  glossaryLd,
  howToLd,
  itemListLd,
  organizationLd,
  serviceLd,
  webPageLd,
  websiteLd,
  type Crumb,
  type JsonLd,
} from './jsonld'

export interface SeoMeta {
  path: string
  title: string
  description: string
  /** 검색 결과에 노출할 페이지인지 */
  index: boolean
  type: 'website' | 'article'
  image: string
  crumbs: Crumb[]
  jsonLd: JsonLd[]
  /** 마지막 수정일 (sitemap) */
  lastmod?: string
  priority?: number
}

/** 사이트 콘텐츠를 마지막으로 크게 손본 날. 페이지 내용을 고치면 함께 올립니다. */
export const CONTENT_UPDATED = '2027-01-02'

/** 설명문이 검색 결과에서 잘리지 않도록 문장 단위로 150자 안쪽까지만 씁니다. */
function firstSentences(text: string, limit = 150): string {
  let out = ''
  for (const sentence of text.match(/[^.!?]+[.!?]+\s*/g) ?? [text]) {
    if (out && (out + sentence).trim().length > limit) break
    out += sentence
  }
  return out.trim()
}

const HOME: Crumb = { name: '홈', path: '/' }

function page(
  path: string,
  title: string,
  description: string,
  options: Partial<Pick<SeoMeta, 'index' | 'type' | 'crumbs' | 'jsonLd' | 'lastmod' | 'priority'>> = {},
): SeoMeta {
  const crumbs = options.crumbs ?? []
  const index = options.index ?? true
  return {
    path,
    title,
    description,
    index,
    type: options.type ?? 'website',
    image: DEFAULT_IMAGE,
    crumbs,
    jsonLd: index
      ? [
          organizationLd(),
          websiteLd(),
          ...(options.jsonLd ?? []),
          ...(crumbs.length > 1 ? [breadcrumbLd(crumbs)] : []),
        ]
      : [],
    lastmod: options.lastmod ?? CONTENT_UPDATED,
    priority: options.priority,
  }
}

const hidden = (path: string, title: string): SeoMeta =>
  page(path, title, SITE_DESCRIPTION, { index: false })

export const NOT_FOUND: SeoMeta = hidden('/404', `페이지를 찾을 수 없습니다 | ${SITE_NAME}`)

function staticRoutes(): SeoMeta[] {
  const servicesCrumbs = [HOME, { name: '서비스 안내', path: '/services' }]
  const guideCrumbs = [HOME, { name: '퇴거 가이드', path: '/guide' }]

  return [
    page('/', `${SITE_NAME} | ${SITE_TAGLINE}`, `${SITE_DESCRIPTION} 견적 상담은 무료입니다.`, {
      priority: 1,
      jsonLd: [
        webPageLd('/', `${SITE_NAME} | ${SITE_TAGLINE}`, SITE_DESCRIPTION),
        serviceLd({
          path: '/',
          name: '원상태로 철거·원상복구 관리',
          description: SITE_DESCRIPTION,
          serviceType: services.filter((s) => s.slug !== 'plus').map((s) => s.name),
        }),
        howToLd({
          path: '/',
          name: '원상태로 진행 절차',
          description: '견적 신청부터 완료 검수·정산까지 여섯 단계로 진행합니다.',
          steps: stages.map((stage) => ({ name: stage.label, text: stage.description })),
        }),
        faqLd(faq.items),
      ],
    }),
    page(
      '/services',
      `철거·원상복구 서비스 안내 | ${SITE_NAME}`,
      '상가·사무실 원상복구, 인테리어 철거, 간판·외부 시설물 철거, 폐기물·집기 처리, 공실 정비를 한곳에서 알아보세요. 필요한 작업만 골라 신청할 수 있습니다.',
      {
        priority: 0.9,
        crumbs: servicesCrumbs,
        jsonLd: [
          itemListLd(
            '원상태로 서비스',
            services.map((s) => ({ name: s.name, path: `/services/${s.slug}` })),
          ),
        ],
      },
    ),
    ...services.map((service) => {
      const path = `/services/${service.slug}`
      const summary = serviceSummaries[service.slug]
      const detail = findService(service.slug)
      const description = firstSentences(summary?.answer ?? service.intro)
      return page(path, `${service.name} | ${SITE_NAME}`, description, {
        priority: 0.8,
        crumbs: [...servicesCrumbs, { name: service.name, path }],
        jsonLd: [
          serviceLd({
            path,
            name: service.name,
            description: summary?.answer ?? service.intro,
            serviceType: [service.name],
            audience: service.audience,
          }),
          ...(detail && detail.faqs.length > 0 ? [faqLd(detail.faqs)] : []),
        ],
      })
    }),
    page(
      '/support',
      `폐업 지원금·점포철거비 지원 안내 | ${SITE_NAME}`,
      '폐업 소상공인 점포철거비 지원은 철거 전에 신청해야 합니다. 신청 순서와 사전 점검 항목, 준비 서류, 예상 범위 계산기를 확인하세요.',
      { priority: 0.8, crumbs: [HOME, { name: '폐업 지원금', path: '/support' }] },
    ),
    page(
      '/guide',
      `상가 퇴거 준비 가이드·체크리스트 | ${SITE_NAME}`,
      '퇴거 예정일을 넣으면 날짜가 계산되는 일정표와 현장 체크리스트, 견적서 비교 항목을 제공합니다. 원상복구 범위·비용·지원금 가이드 글도 함께 읽어 보세요.',
      {
        priority: 0.9,
        crumbs: guideCrumbs,
        jsonLd: [
          howToLd({
            path: '/guide',
            name: '상가 퇴거 준비 일정',
            description: '퇴거 90일 전부터 퇴거일까지 해야 할 일을 순서대로 정리했습니다.',
            steps: plans[0][1].map(([name, text]) => ({ name, text })),
          }),
          itemListLd(
            '퇴거 가이드 글',
            articles.map((a) => ({ name: a.title, path: `/guide/${a.slug}` })),
          ),
        ],
      },
    ),
    ...articles.map((article) => {
      const path = `/guide/${article.slug}`
      return page(path, `${article.title} | ${SITE_NAME}`, article.description, {
        type: 'article',
        priority: 0.7,
        lastmod: article.updated,
        crumbs: [...guideCrumbs, { name: article.title, path }],
        jsonLd: [articleLd(article), faqLd(article.faqs)],
      })
    }),
    page(
      '/glossary',
      `철거·원상복구 용어 사전 | ${SITE_NAME}`,
      '원상복구, 존치, 범위확인서, 바탕 정리, 보양, 건설폐기물 등 철거·원상복구 견적서와 계약서에 나오는 용어를 쉽게 풀었습니다.',
      {
        priority: 0.6,
        crumbs: [...guideCrumbs, { name: '용어 사전', path: '/glossary' }],
        jsonLd: [glossaryLd(glossary)],
      },
    ),
    page(
      '/faq',
      `철거·원상복구 자주 묻는 질문 | ${SITE_NAME}`,
      '견적 비용, 원상복구 범위, 계약 방식, 추가 비용, 폐기물 처리, 폐업 지원금, 파트너 등록까지 많이 묻는 질문과 답을 주제별로 모았습니다.',
      {
        priority: 0.7,
        crumbs: [HOME, { name: '자주 묻는 질문', path: '/faq' }],
        jsonLd: [faqLd(faqGroups.flatMap((group) => group.items))],
      },
    ),
    page(
      '/partners',
      `철거·원상복구 시공 파트너 모집 | ${SITE_NAME}`,
      '철거, 원상복구, 간판, 폐기물 처리 시공팀을 모집합니다. 등록비·광고비 없이 지원할 수 있으며, 범위가 정리된 현장을 지역과 공종에 맞춰 연결합니다.',
      {
        priority: 0.6,
        crumbs: [HOME, { name: '파트너 모집', path: '/partners' }],
        jsonLd: [faqLd(partnerFaq.items)],
      },
    ),
    // 시행 전 초안이므로 검색에는 노출하지 않습니다 (확정 후 index 를 켭니다)
    page('/privacy', `개인정보처리방침 | ${SITE_NAME}`, '원상태로 개인정보처리방침입니다.', { index: false }),
    page('/terms', `이용약관 | ${SITE_NAME}`, '원상태로 이용약관입니다.', { index: false }),
    hidden('/apply', `무료 견적 신청 | ${SITE_NAME}`),
    hidden('/apply/complete', `접수 완료 | ${SITE_NAME}`),
    hidden('/admin', `관리자 | ${SITE_NAME}`),
  ]
}

let cache: Map<string, SeoMeta> | null = null

function table(): Map<string, SeoMeta> {
  if (!cache) cache = new Map(staticRoutes().map((meta) => [meta.path, meta]))
  return cache
}

const normalize = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

/** 경로에 맞는 검색 정보를 돌려줍니다. 없는 경로는 404 정보입니다. */
export function seoFor(pathname: string): SeoMeta {
  return table().get(normalize(pathname)) ?? NOT_FOUND
}

/** 실제로 존재하는 화면인지 (사전 렌더링·404 판별용) */
export const isKnownPath = (pathname: string): boolean => table().has(normalize(pathname))

/** 모든 화면 */
export const allRoutes = (): SeoMeta[] => [...table().values()]

/** 검색에 노출하는 화면만 (sitemap 용) */
export const indexableRoutes = (): SeoMeta[] => allRoutes().filter((meta) => meta.index)

export { findArticle, absoluteUrl }
