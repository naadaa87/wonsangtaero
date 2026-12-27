import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { PageHero } from '../components/PageHero'
import { FinalCta } from '../components/FinalCta'
import { Icon } from '../components/Icon'
import { cta, applyNotice } from '../content/siteContent'
import {
  guideHero,
  guideTimeline,
  guideChecklist,
  guideQuote,
  guideCta,
} from '../content/guideContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

export function GuidePage() {
  usePageMeta({
    title: '퇴거 준비 가이드 | 원상태로',
    description: guideHero.description,
  })
  const navigate = useNavigate()

  const goApply = () => {
    track('apply_cta_click', { placement: 'guide' })
    navigate('/apply?source=guide')
  }

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        <PageHero
          id="guide-title"
          eyebrow={guideHero.eyebrow}
          title={
            <>
              {guideHero.titleLine1}
              <br />
              <span className="text-em">{guideHero.titleEm}</span>
              {guideHero.titleSuffix}
            </>
          }
          description={guideHero.description}
        >
          <a className="btn btn--secondary btn--lg" href="#guide-timeline">
            {guideTimeline.eyebrow}
          </a>
          <a className="btn btn--secondary btn--lg" href="#guide-checklist">
            {guideChecklist.eyebrow}
          </a>
          <a className="btn btn--secondary btn--lg" href="#guide-quote">
            {guideQuote.eyebrow}
          </a>
        </PageHero>

        {/* 일정표 */}
        <section id="guide-timeline" className="section section--soft" aria-labelledby="timeline-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{guideTimeline.eyebrow}</p>
              <h2 id="timeline-title" className="section-title">
                {guideTimeline.title}
              </h2>
            </div>
            <ol className="guide-steps">
              {guideTimeline.steps.map((step) => (
                <li key={step.when} className="guide-step">
                  <span className="guide-step__when">{step.when}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="note-box guide-note" role="note">
              <Icon name="info" size={19} />
              <span>{guideTimeline.note}</span>
            </div>
          </div>
        </section>

        {/* 범위 체크리스트 */}
        <section id="guide-checklist" className="section" aria-labelledby="checklist-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{guideChecklist.eyebrow}</p>
              <h2 id="checklist-title" className="section-title">
                {guideChecklist.title}
              </h2>
              <p className="section-lead">{guideChecklist.lead}</p>
            </div>
            <div className="grid-4">
              {guideChecklist.areas.map((area) => (
                <article key={area.name} className="card card--flat">
                  <h3 className="card__title card__title--sm">{area.name}</h3>
                  <ul className="check-list">
                    {area.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={16} strokeWidth={2.4} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 견적서 보는 법 */}
        <section id="guide-quote" className="section section--green" aria-labelledby="quote-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{guideQuote.eyebrow}</p>
              <h2 id="quote-title" className="section-title">
                {guideQuote.title}
              </h2>
              <p className="section-lead">{guideQuote.lead}</p>
            </div>
            <ol className="grid-3 order-grid">
              {guideQuote.items.map((item, i) => (
                <li key={item.title} className="card">
                  <span className="order-grid__num" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
            <div className="cta-links">
              {guideCta.links.map((link) => (
                <Link key={link.to} className="btn btn--secondary" to={link.to}>
                  {link.label}
                  <Icon name="arrow-right" size={18} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <FinalCta
          id="guide-cta-title"
          title={guideCta.title}
          sub={guideCta.sub}
          label={cta.primary}
          note={applyNotice}
          onClick={goApply}
        />
      </main>

      <Footer />
      <MobileCtaBar to="/apply?source=guide" />
    </div>
  )
}
