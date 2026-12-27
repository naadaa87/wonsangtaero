import { useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { FaqAccordion } from '../components/FaqAccordion'
import { Icon } from '../components/Icon'
import { roleNotices } from '../content/siteContent'
import {
  partnersHero,
  partnerBenefits,
  partnerTargets,
  partnerSteps,
  partnerAssignment,
  partnerEvaluation,
  partnerRules,
  partnerFaq,
  partnerCta,
} from '../content/partnersContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

const APPLY_URL = '/apply?applicantType=partner&source=partners'

export function PartnersPage() {
  usePageMeta({
    title: '파트너 모집 | 원상태로',
    description: partnersHero.description,
  })
  const navigate = useNavigate()

  const goApply = () => {
    track('apply_cta_click', { placement: 'partners' })
    navigate(APPLY_URL)
  }

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        <PageHero
          id="partners-title"
          eyebrow={partnersHero.eyebrow}
          title={
            <>
              {partnersHero.titleLine1}
              <br />
              <span className="text-em">{partnersHero.titleEm}</span>
              {partnersHero.titleSuffix}
            </>
          }
          description={partnersHero.description}
        >
          <button type="button" className="btn btn--primary btn--lg" onClick={goApply}>
            {partnersHero.ctaLabel}
          </button>
          <a className="btn btn--secondary btn--lg" href="#partner-steps">
            {partnersHero.secondaryLabel}
          </a>
        </PageHero>

        {/* 파트너가 얻는 것 */}
        <section className="section section--soft" aria-labelledby="benefits-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerBenefits.eyebrow}</p>
              <h2 id="benefits-title" className="section-title">
                {partnerBenefits.title}
              </h2>
            </div>
            <div className="grid-4">
              {partnerBenefits.items.map((item) => (
                <article key={item.title} className="card">
                  <span className="icon-chip">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="note-box partner-fee" role="note">
              <Icon name="info" size={19} />
              <span>{partnerBenefits.feeNote}</span>
            </div>
          </div>
        </section>

        {/* 모집 대상 */}
        <section className="section" aria-labelledby="targets-title">
          <div className="container container--narrow">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerTargets.eyebrow}</p>
              <h2 id="targets-title" className="section-title">
                {partnerTargets.title}
              </h2>
            </div>
            <ul className="check-list check-list--cols check-list--boxed">
              {partnerTargets.items.map((item) => (
                <li key={item}>
                  <Icon name="check" size={17} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
            <div className="note-box partner-target-note" role="note">
              <Icon name="shield" size={19} />
              <span>{partnerTargets.note}</span>
            </div>
          </div>
        </section>

        {/* 등록 절차 */}
        <section id="partner-steps" className="section section--green" aria-labelledby="steps-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerSteps.eyebrow}</p>
              <h2 id="steps-title" className="section-title">
                {partnerSteps.title}
              </h2>
            </div>
            <ol className="timeline">
              {partnerSteps.steps.map((step, i) => (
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
          </div>
        </section>

        {/* 배정 방식 */}
        <section className="section" aria-labelledby="assign-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerAssignment.eyebrow}</p>
              <h2 id="assign-title" className="section-title">
                {partnerAssignment.title}
              </h2>
              <p className="section-lead">{partnerAssignment.lead}</p>
            </div>
            <ol className="grid-4 order-grid">
              {partnerAssignment.order.map((item, i) => (
                <li key={item.title} className="card">
                  <span className="order-grid__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <div className="note-box partner-assign-note" role="note">
              <Icon name="info" size={19} />
              <span>{partnerAssignment.note}</span>
            </div>
          </div>
        </section>

        {/* 평가 기준 */}
        <section className="section section--soft" aria-labelledby="eval-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerEvaluation.eyebrow}</p>
              <h2 id="eval-title" className="section-title">
                {partnerEvaluation.title}
              </h2>
            </div>
            <div className="grid-3">
              {partnerEvaluation.items.map((item) => (
                <article key={item.title} className="card">
                  <span className="icon-chip">
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 운영 규칙 */}
        <section className="section" aria-labelledby="rules-title">
          <div className="container container--narrow">
            <div className="section-head section-head--center">
              <p className="eyebrow">{partnerRules.eyebrow}</p>
              <h2 id="rules-title" className="section-title">
                {partnerRules.title}
              </h2>
            </div>
            <ol className="num-list">
              {partnerRules.items.map((item, i) => (
                <li key={item}>
                  <span className="num-list__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <div className="note-box partner-rule-note" role="note">
              <Icon name="alert" size={19} />
              <span>{partnerRules.note}</span>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--soft" aria-labelledby="partner-faq-title">
          <div className="container">
            <div className="section-head section-head--center">
              <h2 id="partner-faq-title" className="section-title">
                {partnerFaq.title}
              </h2>
            </div>
            <FaqAccordion items={partnerFaq.items} idPrefix="partner-faq" />
            <p className="page-footnote">{roleNotices[0]}</p>
          </div>
        </section>

        <FinalCta
          id="partner-cta-title"
          title={partnerCta.title}
          sub={partnerCta.sub}
          label={partnersHero.ctaLabel}
          note={partnerCta.note}
          onClick={goApply}
        />
      </main>

      <Footer />
      <MobileCtaBar label={partnersHero.ctaLabel} to={APPLY_URL} />
    </div>
  )
}
