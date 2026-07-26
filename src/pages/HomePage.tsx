import { Fragment } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { FaqAccordion } from '../components/FaqAccordion'
import { HeroIllustration } from '../components/HeroIllustration'
import { Icon, type IconName } from '../components/Icon'
import {
  hero,
  cta,
  applyNotice,
  problems,
  services,
  audience,
  process,
  deliverables,
  trust,
  roleNotices,
  faq,
  finalCta,
} from '../content/siteContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

export function HomePage() {
  usePageMeta({ title: '원상태로 | 상업공간 퇴거·원상복구, 범위부터' })
  const navigate = useNavigate()

  const goApply = (placement: string, applicantType?: string) => {
    track('apply_cta_click', { placement })
    const params = new URLSearchParams({ source: placement })
    if (applicantType) params.set('applicantType', applicantType)
    navigate(`/apply?${params.toString()}`)
  }

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        {/* 02 히어로 — 10초 안에 카테고리와 차별점 전달 */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="container">
            <div className="hero__grid">
              <div>
                <p className="hero__eyebrow">{hero.eyebrow}</p>
                <h1 id="hero-title" className="hero__title">
                  {hero.titleLine1}
                  <br />
                  {hero.titleLine2Prefix}
                  <span className="text-em">{hero.titleLine2Em}</span>
                  {hero.titleLine2Suffix}
                </h1>
                <p className="hero__desc">{hero.description}</p>
                <div className="hero__actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--lg"
                    onClick={() => goApply('hero')}
                  >
                    {cta.primary}
                  </button>
                  <a className="btn btn--secondary btn--lg" href="#process">
                    {cta.secondary}
                  </a>
                </div>
                <p className="hero__note">
                  <Icon name="info" size={17} />
                  {applyNotice}
                </p>
              </div>
              <div className="hero__visual">
                <HeroIllustration />
              </div>
            </div>

            <div className="hero-flow" role="list" aria-label="원상태로 진행 흐름 요약">
              {hero.flowSteps.map((step, i) => (
                <Fragment key={step.label}>
                  {i > 0 && (
                    <span className="hero-flow__arrow" aria-hidden="true">
                      <Icon name="chevron-right" size={16} />
                    </span>
                  )}
                  <span className="hero-flow__item" role="listitem">
                    <Icon name={step.icon as IconName} size={22} />
                    {step.label}
                  </span>
                </Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* 03 문제 — 견적 전에 범위를 정해야 하는 이유 */}
        <section className="section" aria-labelledby="problems-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{problems.eyebrow}</p>
              <h2 id="problems-title" className="section-title">
                {problems.title}
              </h2>
            </div>
            <div className="problem-grid">
              {problems.cards.map((card) => (
                <article key={card.keyword} className="problem-card">
                  <span className="icon-chip">
                    <Icon name={card.icon as IconName} />
                  </span>
                  <span className="problem-card__keyword">{card.keyword}</span>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
            <p className="problem-bridge">
              <span className="text-em">{problems.bridgeBrand}</span>
              {problems.bridgeRest}
            </p>
          </div>
        </section>

        {/* 04 핵심 서비스 — 하나의 연결된 과정 */}
        <section id="services" className="section section--soft" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2 id="services-title" className="section-title">
                {services.title}
              </h2>
            </div>
            <div className="service-grid">
              {services.cards.map((card) => (
                <article key={card.title} className="service-card">
                  <span className="icon-chip">
                    <Icon name={card.icon as IconName} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
            <p className="service-caption">
              <Icon name="link" size={18} />
              {services.caption}
            </p>
          </div>
        </section>

        {/* 05 이용 대상 — 임차인·임대인·B2B 분기 */}
        <section id="audience" className="section" aria-labelledby="audience-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{audience.eyebrow}</p>
              <h2 id="audience-title" className="section-title">
                {audience.title}
              </h2>
            </div>
            <div className="audience-grid">
              {audience.cards.map((card) => (
                <article key={card.name} className="audience-card">
                  <span className="icon-chip">
                    <Icon name={card.icon as IconName} />
                  </span>
                  <span className="audience-card__name">{card.name}</span>
                  <h3>{card.headline}</h3>
                  <p>{card.description}</p>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => goApply('audience', card.applicantType)}
                  >
                    {card.ctaLabel}
                    <Icon name="arrow-right" size={18} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 06 진행 절차 — 상담부터 완료까지 5단계 */}
        <section id="process" className="section section--green" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{process.eyebrow}</p>
              <h2 id="process-title" className="section-title">
                {process.title}
              </h2>
            </div>
            <ol className="process-grid">
              {process.steps.map((step) => (
                <li key={step.title} className="process-step">
                  <span className="process-step__num" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
            <div className="note-box process-note">
              <Icon name="info" size={19} />
              <span>{process.note}</span>
            </div>
          </div>
        </section>

        {/* 07 결과물 — 공사 뒤에도 남는 문서 */}
        <section className="section" aria-labelledby="deliverables-title">
          <div className="container deliverables-grid">
            <div className="deliverables-copy">
              <div className="section-head">
                <p className="eyebrow">{deliverables.eyebrow}</p>
                <h2 id="deliverables-title" className="section-title">
                  {deliverables.title}
                </h2>
                <p className="section-desc">{deliverables.description}</p>
              </div>
            </div>
            <div className="deliverables-list">
              <div className="deliverables-list__head">
                <Icon name="document" size={22} />
                {deliverables.listTitle}
              </div>
              <ul>
                {deliverables.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={18} strokeWidth={2.2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 08 신뢰 원칙 — 숫자보다 운영구조 */}
        <section id="trust" className="section section--soft" aria-labelledby="trust-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{trust.eyebrow}</p>
              <h2 id="trust-title" className="section-title">
                {trust.title}
              </h2>
            </div>
            <div className="trust-grid">
              {trust.principles.map((principle) => (
                <article key={principle.title} className="trust-card">
                  <span className="icon-chip">
                    <Icon name={principle.icon as IconName} />
                  </span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
            <div className="note-box trust-role" role="note">
              <div>
                <h3>
                  <Icon name="shield" size={18} />
                  서비스 역할 안내
                </h3>
                <ul>
                  {roleNotices.map((notice) => (
                    <li key={notice}>{notice}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 09 FAQ */}
        <section id="faq" className="section" aria-labelledby="faq-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{faq.eyebrow}</p>
              <h2 id="faq-title" className="section-title">
                {faq.title}
              </h2>
            </div>
            <FaqAccordion />
          </div>
        </section>

        {/* 10 최종 CTA */}
        <section className="final-cta" aria-labelledby="final-cta-title">
          <div className="container final-cta__inner">
            <h2 id="final-cta-title">{finalCta.titleLine1}</h2>
            <p className="final-cta__sub">{finalCta.titleLine2}</p>
            <button
              type="button"
              className="btn btn--inverse btn--lg"
              onClick={() => goApply('final')}
            >
              {cta.primary}
              <Icon name="arrow-right" size={20} />
            </button>
            <p className="final-cta__note">{applyNotice}</p>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCtaBar />
    </div>
  )
}
