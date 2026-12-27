import { Link, useNavigate, useParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { FaqAccordion } from '../components/FaqAccordion'
import { Icon } from '../components/Icon'
import { cta, applyNotice } from '../content/siteContent'
import {
  findService,
  serviceList,
  serviceDetail,
  servicesPage,
  type ServiceItem,
} from '../content/servicesContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'
import { NotFoundPage } from './NotFoundPage'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const service = findService(slug)
  // 없는 서비스 주소는 404 화면으로
  if (!service) return <NotFoundPage />
  // key 로 서비스가 바뀔 때 FAQ 열림 상태를 초기화합니다
  return <ServiceDetail key={service.slug} service={service} />
}

function ServiceDetail({ service }: { service: ServiceItem }) {
  usePageMeta({
    title: `${service.name} | 원상태로`,
    description: service.short,
  })
  const navigate = useNavigate()
  const applyUrl = `/apply?source=service_detail&service=${service.slug}`

  const goApply = () => {
    track('apply_cta_click', { placement: 'service_detail' })
    navigate(applyUrl)
  }

  const others = serviceList.filter((s) => s.slug !== service.slug)

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        <PageHero
          id="service-title"
          eyebrow={service.forWhom}
          title={service.name}
          description={service.description}
        >
          <button type="button" className="btn btn--primary btn--lg" onClick={goApply}>
            {cta.primary}
          </button>
          <Link className="btn btn--secondary btn--lg" to="/services">
            {servicesPage.listTitle} 전체 보기
          </Link>
        </PageHero>

        {/* 포함 작업 · 현장 확인 항목 */}
        <section className="section section--soft" aria-label={`${service.name} 작업 내용`}>
          <div className="container">
            <div className="grid-2 grid-2--top">
              <article className="card card--flat">
                <h2 className="card__title">{serviceDetail.includesTitle}</h2>
                <ul className="check-list">
                  {service.includes.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={17} strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="card card--flat">
                <h2 className="card__title">{serviceDetail.checksTitle}</h2>
                <ul className="check-list">
                  {service.checks.map((item) => (
                    <li key={item}>
                      <Icon name="scope" size={17} strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 견적 요인 · 주의점 */}
        <section className="section" aria-labelledby="cost-title">
          <div className="container container--narrow">
            <div className="section-head section-head--center">
              <h2 id="cost-title" className="section-title">
                {serviceDetail.costTitle}
              </h2>
              <p className="section-lead">{serviceDetail.costLead}</p>
            </div>
            <ol className="num-list">
              {service.costFactors.map((item, i) => (
                <li key={item}>
                  <span className="num-list__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="note-box detail-caution" role="note">
              <Icon name="alert" size={19} />
              <span>
                <strong>{serviceDetail.cautionTitle}</strong>
                {service.caution}
              </span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--soft" aria-labelledby="service-faq-title">
          <div className="container">
            <div className="section-head section-head--center">
              <h2 id="service-faq-title" className="section-title">
                {serviceDetail.faqTitle}
              </h2>
            </div>
            <FaqAccordion items={service.faqs} idPrefix="svc-faq" />
          </div>
        </section>

        {/* 다른 서비스 */}
        <section className="section" aria-labelledby="others-title">
          <div className="container">
            <div className="section-head section-head--center">
              <h2 id="others-title" className="section-title">
                {serviceDetail.othersTitle}
              </h2>
            </div>
            <div className="svc-menu svc-menu--compact">
              {others.map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`} className="svc-menu__card">
                  <span className="icon-chip">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.name}</h3>
                  <span className="svc-menu__more">
                    {servicesPage.detailLabel}
                    <Icon name="arrow-right" size={16} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCta
          id="service-cta-title"
          title={serviceDetail.ctaTitle}
          sub={serviceDetail.ctaSub}
          label={cta.primary}
          note={applyNotice}
          onClick={goApply}
        />
      </main>

      <Footer />
      <MobileCtaBar to={applyUrl} />
    </div>
  )
}
