import { Fragment } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
  trustStrip,
  problems,
  difference,
  serviceMenu,
  services,
  audience,
  process,
  deliverables,
  subsidyTeaser,
  plus,
  partnerBand,
  trust,
  roleNotices,
  faq,
  finalCta,
  meta,
} from '../content/siteContent'
import { serviceList, servicesPage } from '../content/servicesContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

export function HomePage() {
  usePageMeta({ title: meta.title, description: meta.description })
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
              <div className="hero__copy">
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
                  {hero.note}
                </p>
              </div>
              <div className="hero__visual">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* 03 Quick trust strip — 범위확인서·확인된 시공팀·사전 승인·검수 후 정산 */}
        <section className="trust-strip" aria-label={trustStrip.label}>
          <div className="container">
            <ul className="trust-strip__grid">
              {trustStrip.items.map((item) => (
                <li key={item.keyword} className="trust-strip__item">
                  <span className="trust-strip__icon">
                    <Icon name={item.icon as IconName} size={26} />
                  </span>
                  <div>
                    <span className="trust-strip__keyword">{item.keyword}</span>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 문제 — 범위를 정하지 않으면 생기는 연쇄 */}
        <section className="section section--soft" aria-labelledby="problems-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{problems.eyebrow}</p>
              <h2 id="problems-title" className="section-title">
                {problems.title}
              </h2>
              <p className="section-lead">{problems.lead}</p>
            </div>

            <ol className="chain" aria-label="범위를 정하지 않았을 때 생기는 연쇄">
              {problems.chain.map((node, i) => (
                <Fragment key={node.keyword}>
                  {i > 0 && (
                    <li className="chain__arrow" aria-hidden="true">
                      <Icon name="chevron-right" size={20} strokeWidth={2.2} />
                    </li>
                  )}
                  <li className="chain__node">
                    <span className="chain__icon">
                      <Icon name={node.icon as IconName} size={24} />
                    </span>
                    <span className="chain__keyword">{node.keyword}</span>
                    <p>{node.text}</p>
                  </li>
                </Fragment>
              ))}
            </ol>

            <p className="problem-bridge">
              <span className="text-em">{problems.bridgeBrand}</span>
              {problems.bridgeRest}
            </p>
          </div>
        </section>

        {/* 05 차이 — 견적부터 받는 방식과의 비교 */}
        <section className="section" aria-labelledby="difference-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{difference.eyebrow}</p>
              <h2 id="difference-title" className="section-title">
                {difference.title}
              </h2>
              <p className="section-lead">{difference.lead}</p>
            </div>

            <div className="compare">
              <div className="compare__head" aria-hidden="true">
                <span className="compare__head-q">{difference.columns.question}</span>
                <span className="compare__head-a">{difference.columns.common}</span>
                <span className="compare__head-b">
                  <Icon name="check-circle" size={18} strokeWidth={2.1} />
                  {difference.columns.ours}
                </span>
              </div>
              <ul className="compare__rows">
                {difference.rows.map((row) => (
                  <li key={row.question} className="compare__row">
                    <span className="compare__q">{row.question}</span>
                    <span className="compare__a">
                      <span className="compare__label">{difference.columns.common}</span>
                      {row.common}
                    </span>
                    <span className="compare__b">
                      <span className="compare__label">{difference.columns.ours}</span>
                      <Icon name="check" size={17} strokeWidth={2.4} />
                      {row.ours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 06 서비스 메뉴 — 필요한 작업만 고르기 */}
        <section id="services" className="section section--green" aria-labelledby="services-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{serviceMenu.eyebrow}</p>
              <h2 id="services-title" className="section-title">
                {serviceMenu.title}
              </h2>
              <p className="section-lead">{serviceMenu.lead}</p>
            </div>
            <div className="svc-menu">
              {serviceList.map((item) => (
                <Link key={item.slug} to={`/services/${item.slug}`} className="svc-menu__card">
                  <span className="icon-chip">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.name}</h3>
                  <p>{item.short}</p>
                  <span className="svc-menu__more">
                    {servicesPage.detailLabel}
                    <Icon name="arrow-right" size={16} />
                  </span>
                </Link>
              ))}
              <Link to="/services#plus" className="svc-menu__card svc-menu__card--plus">
                <span className="icon-chip">
                  <Icon name="plus" />
                </span>
                <h3>{servicesPage.plusTitle}</h3>
                <p>{servicesPage.plusLead}</p>
                <span className="svc-menu__more">
                  {serviceMenu.moreLabel}
                  <Icon name="arrow-right" size={16} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 06-B 관리 방식 — 어떤 서비스든 같은 순서, 같은 문서 */}
        <section className="section" aria-labelledby="manage-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{services.eyebrow}</p>
              <h2 id="manage-title" className="section-title">
                {services.title}
              </h2>
              <p className="section-lead">{services.caption}</p>
            </div>
            <ol className="service-flow">
              {services.cards.map((card, i) => (
                <li key={card.title} className="service-card">
                  <span className="service-card__step" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="icon-chip">
                    <Icon name={card.icon as IconName} />
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="service-card__output">
                    <Icon name="document" size={15} strokeWidth={2} />
                    {card.output}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 07 진행 절차 — 신청부터 정산까지 6단계 */}
        <section id="process" className="section section--soft" aria-labelledby="process-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{process.eyebrow}</p>
              <h2 id="process-title" className="section-title">
                {process.title}
              </h2>
            </div>
            <ol className="timeline">
              {process.steps.map((step, i) => (
                <li key={step.title} className="timeline__step">
                  <span className="timeline__marker" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div className="timeline__body">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="note-box process-note">
              <Icon name="info" size={19} />
              <span>{process.note}</span>
            </div>
          </div>
        </section>

        {/* 07-B 폐업·철거 지원금 — 상세는 /support */}
        <section className="section section--green" aria-labelledby="subsidy-title">
          <div className="container">
            <div className="subsidy-teaser">
              <div className="subsidy-teaser__copy">
                <p className="eyebrow">{subsidyTeaser.eyebrow}</p>
                <h2 id="subsidy-title" className="section-title">
                  {subsidyTeaser.title}
                </h2>
                <p className="section-lead">{subsidyTeaser.lead}</p>
                <Link className="btn btn--primary btn--lg" to="/support">
                  {subsidyTeaser.linkLabel}
                  <Icon name="arrow-right" size={18} />
                </Link>
              </div>
              <ul className="subsidy-teaser__points">
                {subsidyTeaser.points.map((p) => (
                  <li key={p.title}>
                    <span className="icon-chip icon-chip--sm">
                      <Icon name={p.icon as IconName} size={20} />
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 08 결과물 — 남는 문서 3종 */}
        <section className="section" aria-labelledby="deliverables-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{deliverables.eyebrow}</p>
              <h2 id="deliverables-title" className="section-title">
                {deliverables.title}
              </h2>
              <p className="section-lead">{deliverables.description}</p>
            </div>
            <div className="doc-grid">
              {deliverables.docs.map((doc) => (
                <article key={doc.name} className="doc-card">
                  <div className="doc-card__head">
                    <span className="icon-chip">
                      <Icon name={doc.icon as IconName} />
                    </span>
                    <div>
                      <h3>{doc.name}</h3>
                      <span className="doc-card__alias">{doc.alias}</span>
                    </div>
                  </div>
                  <p className="doc-card__summary">{doc.summary}</p>
                  <ul className="doc-card__items">
                    {doc.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={16} strokeWidth={2.3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="doc-note">{deliverables.termNote}</p>
          </div>
        </section>

        {/* 09 이용 대상 — 임차인·임대인·B2B 분기 */}
        <section id="audience" className="section section--soft" aria-labelledby="audience-title">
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

        {/* 10 플러스 서비스 — 범위에 이견이 있을 때 더하는 상품 */}
        <section className="section section--deep" aria-labelledby="plus-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow eyebrow--inverse">{plus.eyebrow}</p>
              <h2 id="plus-title" className="section-title">
                {plus.title}
              </h2>
              <p className="section-lead">{plus.lead}</p>
            </div>
            <ul className="pro-grid">
              {plus.items.map((item) => (
                <li key={item.name} className="pro-card">
                  <span className="pro-card__icon">
                    <Icon name={item.icon as IconName} size={24} />
                  </span>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="pro-notice">
              <Icon name="info" size={17} />
              {plus.notice}
            </p>
          </div>
        </section>

        {/* 11 신뢰 원칙 — 숫자보다 운영구조 */}
        <section id="trust" className="section" aria-labelledby="trust-title">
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

        {/* 11-B 파트너 모집 — 상세는 /partners */}
        <section className="section section--green" aria-labelledby="partner-band-title">
          <div className="container">
            <div className="partner-band">
              <div className="partner-band__copy">
                <p className="eyebrow">{partnerBand.eyebrow}</p>
                <h2 id="partner-band-title" className="section-title">
                  {partnerBand.title}
                </h2>
                <p className="section-lead">{partnerBand.lead}</p>
              </div>
              <div className="partner-band__side">
                <ul className="partner-band__points">
                  {partnerBand.points.map((point) => (
                    <li key={point}>
                      <Icon name="check-circle" size={20} strokeWidth={2} />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link className="btn btn--secondary btn--lg" to="/partners">
                  {partnerBand.linkLabel}
                  <Icon name="arrow-right" size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 12 FAQ */}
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

        {/* 13 최종 CTA */}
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
