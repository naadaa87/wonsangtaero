/**
 * 자주 묻는 질문 모음 (/faq)
 * 사이트 곳곳의 질문을 주제별로 한곳에 모읍니다. 내용은 각 원본 파일에서 가져오므로
 * 답변을 고칠 때는 원본(siteContent · servicesContent · partnersContent)만 고치면 됩니다.
 */
import { faq } from './siteContent'
import { serviceList } from './servicesContent'
import { partnerFaq } from './partnersContent'
import { articles } from './articles'

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface FaqGroup {
  id: string
  title: string
  items: FaqItem[]
}

const pick = (...ids: string[]): FaqItem[] =>
  ids.map((id) => faq.items.find((item) => item.id === id)).filter((item) => item !== undefined)

const fromService = (slug: string): FaqItem[] =>
  (serviceList.find((service) => service.slug === slug)?.faqs ?? []).map((item) => ({
    ...item,
    id: `${slug}-${item.id}`,
  }))

const fromArticle = (slug: string, ...ids: string[]): FaqItem[] =>
  (articles.find((article) => article.slug === slug)?.faqs ?? [])
    .filter((item) => ids.includes(item.id))
    .map((item) => ({ ...item, id: `${slug}-${item.id}` }))

export const faqGroups: FaqGroup[] = [
  {
    id: 'start',
    title: '신청과 견적',
    items: [
      ...pick('cost', 'timing', 'materials', 'region'),
      ...fromArticle('demolition-cost-factors', 'average'),
      ...fromArticle('compare-quotes', 'how-many', 'visit'),
    ],
  },
  {
    id: 'scope',
    title: '원상복구 범위',
    items: [
      ...fromService('restoration'),
      ...pick('landlord'),
      ...fromArticle('restoration-scope', 'no-photo', 'skeleton'),
      ...fromArticle('previous-tenant-facilities', 'premium'),
    ],
  },
  {
    id: 'process',
    title: '진행과 계약',
    items: [
      ...pick('compare', 'contractor', 'contract', 'extra'),
      ...fromArticle('move-out-timeline', 'period', 'late'),
    ],
  },
  {
    id: 'work',
    title: '철거·간판·폐기물',
    items: [
      ...fromService('demolition'),
      ...fromService('signage'),
      ...fromService('waste'),
      ...fromArticle('waste-disposal-records', 'who'),
      ...fromArticle('asbestos-check', 'tenant'),
    ],
  },
  {
    id: 'subsidy',
    title: '폐업 지원금',
    items: [
      ...pick('subsidy', 'subsidy-agency'),
      ...fromArticle('subsidy-before-demolition', 'already', 'amount'),
    ],
  },
  {
    id: 'landlord',
    title: '임대인·공실',
    items: [...fromService('vacancy'), ...fromArticle('landlord-handover-check', 'joint')],
  },
  {
    id: 'partner',
    title: '시공 파트너',
    items: [...pick('partner'), ...partnerFaq.items.map((item) => ({ ...item, id: `partner-${item.id}` }))],
  },
]

export const faqPage = {
  tag: '자주 묻는 질문',
  title: '철거·원상복구, 많이 묻는 질문을 모았습니다.',
  description:
    '견적과 범위, 계약, 폐기물, 지원금, 파트너 등록까지 주제별로 확인하세요. 찾는 답이 없으면 신청서에 질문을 남겨 주세요.',
} as const

export const faqCount = faqGroups.reduce((sum, group) => sum + group.items.length, 0)
