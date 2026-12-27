import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { Icon } from '../components/Icon'
import { cta, applyNotice, plus, finalCta } from '../content/siteContent'
import { serviceList, servicesPage, plusServices } from '../content/servicesContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

export function ServicesPage() {
  usePageMeta({
    title: '서비스 안내 | 원상태로',
    description: servicesPage.description,
  })
  const navigate = useNavigate()

  const goApply = (service?: string) => {
    track('apply_cta_click', { placement: 'services' })
    const params = new URLSearchParams({ source: 'services' })
    if (service) params.set('service', service)
    navigate(`/apply?${params.toString()}`)
  }

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        <PageHero
          id="services-page-title"
          eyebrow={servicesPage.eyebrow}
          title={
            <>
              {servicesPage.titleLine1}
              <br />
              <span className="text-em">{servicesPage.titleEm}</span>
              {servicesPage.titleSuffix}
            </>
          }
          description={servicesPage.description}
        >
          <button type="button" className="btn btn--primary btn--lg" onClick={() => goApply()}>
            {cta.primary}
          </button>
          <a className="btn btn--secondary btn--lg" href="#plus">
            {servicesPage.plusTitle}
          </a>
        </PageHero>

        {/* 기본 서비스 5종 */}
        <section className="section section--soft" aria-labelledby="svc-list-title">
          <div className="container">
            <div className="section-head section-head--center">
              <h2 id="svc-list-title" className="section-title">
                {servicesPage.listTitle}
              </h2>
              <p className="section-lead">{servicesPage.listLead}</p>
            </div>

            <div className="svc-rows">
              {serviceList.map((item) => (
                <article key={item.slug} id={item.slug} className="svc-row">
                  <div className="svc-row__main">
                    <div className="svc-row__head">
                      <span className="icon-chip">
                        <Icon name={item.icon} />
                      </span>
                      <div>
                        <h3>{item.name}</h3>
                        <p className="svc-row__for">{item.forWhom}</p>
                      </div>
                    </div>
                    <p className="svc-row__desc">{item.short}</p>
                    <div className="svc-row__actions">
                      <Link className="btn btn--secondary" to={`/services/${item.slug}`}>
                        {servicesPage.detailLabel}
                        <Icon name="arrow-right" size={18} />
                      </Link>
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => goApply(item.slug)}
                      >
                        이 서비스로 견적 신청
                      </button>
                    </div>
                  </div>
                  <ul className="svc-row__chips" aria-label={`${item.name}에 포함되는 작업`}>
                    {item.includes.map((inc) => (
                      <li key={inc}>{inc}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="note-box svc-excluded" role="note">
              <Icon name="info" size={19} />
              <span>
                <strong>{servicesPage.excludedTitle}</strong>
                {servicesPage.excluded}
              </span>
            </div>
          </div>
        </section>

        {/* 플러스 서비스 */}
        <section id="plus" className="section" aria-labelledby="plus-page-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{plus.eyebrow}</p>
              <h2 id="plus-page-title" className="section-title">
                {plus.title}
              </h2>
              <p className="section-lead">{servicesPage.plusLead}</p>
            </div>
            <div className="grid-2">
              {plusServices.map((item) => (
                <article key={item.name} className="card">
                  <span className="icon-chip">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.name}</h3>
                  <span className="card__label">{item.when}</span>
                  <p>{item.what}</p>
                </article>
              ))}
            </div>
            <div className="note-box plus-notice" role="note">
              <Icon name="shield" size={19} />
              <span>{plus.notice}</span>
            </div>
          </div>
        </section>

        <FinalCta
          id="services-cta-title"
          title={finalCta.titleLine1}
          sub={finalCta.titleLine2}
          label={cta.primary}
          note={applyNotice}
          onClick={() => goApply()}
        />
      </main>

      <Footer />
      <MobileCtaBar to="/apply?source=services" />
    </div>
  )
}
