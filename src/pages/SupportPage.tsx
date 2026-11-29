import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { MobileCtaBar } from '../components/MobileCtaBar'
import { Icon, type IconName } from '../components/Icon'
import { cta, applyNotice } from '../content/siteContent'
import {
  subsidyAsOf,
  subsidySources,
  subsidyHero,
  subsidyWarning,
  subsidyPrograms,
  subsidyChecklist,
  subsidyCalculator,
  subsidyDocuments,
  subsidyService,
  subsidyNotices,
  subsidyFaq,
  subsidyCta,
} from '../content/subsidyContent'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

const won = (value: number) => `${value.toLocaleString('ko-KR')}원`

export function SupportPage() {
  usePageMeta({
    title: '폐업·철거 지원금 안내 | 원상태로',
  })
  const navigate = useNavigate()

  const goApply = (placement: string) => {
    track('apply_cta_click', { placement })
    navigate(`/apply?source=${placement}`)
  }

  return (
    <div className="has-mobile-cta">
      <Header />

      <main id="main">
        {/* 히어로 */}
        <section className="support-hero" aria-labelledby="support-title">
          <div className="container">
            <p className="eyebrow">{subsidyHero.eyebrow}</p>
            <h1 id="support-title" className="support-hero__title">
              {subsidyHero.titleLine1}
              <br />
              <span className="text-em">{subsidyHero.titleLine2Em}</span>
              {subsidyHero.titleLine2Suffix}
            </h1>
            <p className="support-hero__desc">{subsidyHero.description}</p>
            <div className="support-hero__actions">
              <button
                type="button"
                className="btn btn--primary btn--lg"
                onClick={() => goApply('support_hero')}
              >
                {subsidyHero.ctaLabel}
              </button>
              <a className="btn btn--secondary btn--lg" href="#programs">
                {subsidyHero.secondaryLabel}
              </a>
            </div>
            <p className="support-hero__asof">
              <Icon name="info" size={16} />
              {subsidyAsOf} 기준으로 정리한 참고 정보입니다. 신청 시점의 공식 공고를 다시 확인해야
              합니다.
            </p>
          </div>
        </section>

        {/* 핵심 경고: 신청 순서 */}
        <section className="section section--soft" aria-labelledby="order-title">
          <div className="container">
            <div className="support-warning">
              <div className="support-warning__head">
                <span className="support-warning__icon">
                  <Icon name="alert" size={24} />
                </span>
                <div>
                  <h2 id="order-title">{subsidyWarning.title}</h2>
                  <p>{subsidyWarning.body}</p>
                </div>
              </div>
              <ol className="support-order">
                {subsidyWarning.order.map((o, i) => (
                  <li key={o.step} className="support-order__item" data-first={i === 0}>
                    <span className="support-order__num">{o.step}</span>
                    <span className="support-order__label">{o.label}</span>
                    <span className="support-order__note">{o.note}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 제도 묶음 */}
        <section id="programs" className="section" aria-labelledby="programs-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">이용할 수 있는 제도</p>
              <h2 id="programs-title" className="section-title">
                폐업 과정에서 쓸 수 있는 제도는{'\n'}하나가 아닙니다.
              </h2>
              <p className="section-lead">
                철거비만 보고 넘어가는 경우가 많지만, 컨설팅과 재기 지원은 별도 항목으로 함께 신청할
                수 있습니다.
              </p>
            </div>

            <div className="program-grid">
              {subsidyPrograms.map((p) => (
                <article key={p.id} className="program-card">
                  <div className="program-card__head">
                    <span className="icon-chip">
                      <Icon name={p.icon as IconName} />
                    </span>
                    <span className="program-card__badge">{p.badge}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="program-card__owner">{p.owner}</p>
                  <p className="program-card__summary">{p.summary}</p>
                  <dl className="program-card__specs">
                    {p.highlights.map((h) => (
                      <div key={h.label}>
                        <dt>{h.label}</dt>
                        <dd>{h.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="program-card__note">{p.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 자격 체크리스트 */}
        <section className="section section--green" aria-labelledby="check-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">자격 확인</p>
              <h2 id="check-title" className="section-title">
                {subsidyChecklist.title}
              </h2>
              <p className="section-lead">{subsidyChecklist.lead}</p>
            </div>
            <div className="check-grid">
              <div className="check-card check-card--must">
                <h3>
                  <Icon name="check-circle" size={20} />
                  {subsidyChecklist.must.label}
                </h3>
                <ul>
                  {subsidyChecklist.must.items.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={16} strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="check-card check-card--exclude">
                <h3>
                  <Icon name="alert" size={20} />
                  {subsidyChecklist.exclude.label}
                </h3>
                <ul>
                  {subsidyChecklist.exclude.items.map((item) => (
                    <li key={item}>
                      <Icon name="close" size={16} strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 예상 금액 계산기 */}
        <SubsidyCalculator onApply={() => goApply('support_calc')} />

        {/* 준비 서류 */}
        <section className="section section--soft" aria-labelledby="docs-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">준비 자료</p>
              <h2 id="docs-title" className="section-title">
                {subsidyDocuments.title}
              </h2>
              <p className="section-lead">{subsidyDocuments.lead}</p>
            </div>
            <div className="docphase-grid">
              {subsidyDocuments.groups.map((g, i) => (
                <article key={g.phase} className="docphase-card">
                  <span className="docphase-card__step">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{g.phase}</h3>
                  <p className="docphase-card__caption">{g.caption}</p>
                  <ul>
                    {g.items.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={16} strokeWidth={2.3} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <div className="note-box docphase-tip">
              <Icon name="info" size={19} />
              <span>{subsidyDocuments.tip}</span>
            </div>
          </div>
        </section>

        {/* 원상태로가 돕는 방식 */}
        <section className="section" aria-labelledby="service-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">{subsidyService.eyebrow}</p>
              <h2 id="service-title" className="section-title">
                {subsidyService.title}
              </h2>
              <p className="section-lead">{subsidyService.lead}</p>
            </div>
            <ol className="svc-steps">
              {subsidyService.steps.map((s) => (
                <li key={s.step} className="svc-step">
                  <span className="svc-step__num">{s.step}</span>
                  <div className="svc-step__body">
                    <div className="svc-step__title">
                      <span className="icon-chip icon-chip--sm">
                        <Icon name={s.icon as IconName} size={20} />
                      </span>
                      <h3>{s.title}</h3>
                      <span className="svc-step__who">{s.who}</span>
                    </div>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="note-box svc-notice" role="note">
              <div>
                <h3>
                  <Icon name="shield" size={18} />
                  꼭 알아두실 점
                </h3>
                <ul>
                  {subsidyNotices.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section section--soft" aria-labelledby="sfaq-title">
          <div className="container">
            <div className="section-head section-head--center">
              <p className="eyebrow">FAQ</p>
              <h2 id="sfaq-title" className="section-title">
                {subsidyFaq.title}
              </h2>
            </div>
            <SupportFaq />
          </div>
        </section>

        {/* 출처 */}
        <section className="section section--sm" aria-labelledby="src-title">
          <div className="container">
            <div className="support-sources">
              <h2 id="src-title">공식 확인처</h2>
              <p>
                아래는 제도를 운영하는 공식 창구입니다. 금액과 요건은 공고 개정과 예산 상황에 따라
                바뀌므로, 신청 전에 공식 공고를 직접 확인해 주세요.
              </p>
              <ul>
                {subsidySources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.label}
                      <Icon name="link" size={15} />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="support-sources__asof">내용 확인 기준일 {subsidyAsOf}</p>
            </div>
          </div>
        </section>

        {/* 최종 CTA */}
        <section className="final-cta" aria-labelledby="support-cta-title">
          <div className="container final-cta__inner">
            <h2 id="support-cta-title">{subsidyCta.title}</h2>
            <p className="final-cta__sub">{subsidyCta.sub}</p>
            <button
              type="button"
              className="btn btn--inverse btn--lg"
              onClick={() => goApply('support_final')}
            >
              {cta.primary}
              <Icon name="arrow-right" size={20} />
            </button>
            <p className="final-cta__note">{applyNotice}</p>
            <p className="final-cta__note">
              <Link to="/">원상복구 범위 정리 서비스 보기</Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCtaBar />
    </div>
  )
}

/** 전용면적으로 예상 지원 범위를 가늠해 보는 참고용 계산기 */
function SubsidyCalculator({ onApply }: { onApply: () => void }) {
  const [areaText, setAreaText] = useState('')
  const [unit, setUnit] = useState<'m2' | 'pyeong'>('m2')
  const [limitId, setLimitId] = useState<string>(subsidyCalculator.limits[0].id)

  const result = useMemo(() => {
    const raw = Number(areaText.replace(/[^0-9.]/g, ''))
    if (!areaText.trim() || !Number.isFinite(raw) || raw <= 0) return null

    const pyeong = unit === 'm2' ? raw / subsidyCalculator.m2PerPyeong : raw
    const limit =
      subsidyCalculator.limits.find((l) => l.id === limitId) ?? subsidyCalculator.limits[0]

    const low = Math.max(1, Math.floor(pyeong))
    const high = Math.max(low, Math.ceil(pyeong))

    return {
      pyeong,
      capLabel: limit.label,
      min: Math.min(low * subsidyCalculator.perPyeong, limit.cap),
      max: Math.min(high * subsidyCalculator.perPyeong, limit.cap),
      capped: high * subsidyCalculator.perPyeong > limit.cap,
      cap: limit.cap,
    }
  }, [areaText, unit, limitId])

  return (
    <section className="section" aria-labelledby="calc-title">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="eyebrow">참고 계산</p>
          <h2 id="calc-title" className="section-title">
            {subsidyCalculator.title}
          </h2>
          <p className="section-lead">{subsidyCalculator.lead}</p>
        </div>

        <div className="calc">
          <div className="calc__form">
            <div className="field">
              <label htmlFor="calc-area">전용면적</label>
              <div className="calc__input-row">
                <input
                  id="calc-area"
                  className="text-input"
                  type="text"
                  inputMode="decimal"
                  placeholder="예) 66"
                  value={areaText}
                  onChange={(e) => setAreaText(e.target.value)}
                  aria-describedby="calc-area-hint"
                />
                <div className="calc__unit" role="group" aria-label="면적 단위">
                  <button
                    type="button"
                    className="calc__unit-btn"
                    aria-pressed={unit === 'm2'}
                    onClick={() => setUnit('m2')}
                  >
                    ㎡
                  </button>
                  <button
                    type="button"
                    className="calc__unit-btn"
                    aria-pressed={unit === 'pyeong'}
                    onClick={() => setUnit('pyeong')}
                  >
                    평
                  </button>
                </div>
              </div>
              <p className="field__hint" id="calc-area-hint">
                임대차계약서나 건축물대장의 전용면적을 기준으로 넣어 주세요.
              </p>
            </div>

            <fieldset className="field calc__limit">
              <legend className="field__legend">폐업(예정) 시점</legend>
              {subsidyCalculator.limits.map((l) => (
                <label key={l.id} className="calc__radio">
                  <input
                    type="radio"
                    name="calc-limit"
                    value={l.id}
                    checked={limitId === l.id}
                    onChange={() => setLimitId(l.id)}
                  />
                  <span>{l.label}</span>
                  <span className="calc__radio-cap">최대 {won(l.cap)}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <div className="calc__result" aria-live="polite">
            {result ? (
              <>
                <p className="calc__result-label">예상 지원 범위 (참고용)</p>
                <p className="calc__result-value">
                  {result.min === result.max ? (
                    won(result.max)
                  ) : (
                    <>
                      {won(result.min)}
                      <span className="calc__tilde"> ~ </span>
                      {won(result.max)}
                    </>
                  )}
                </p>
                <p className="calc__result-sub">
                  환산 면적 약 {result.pyeong.toFixed(1)}평
                  {result.capped && ` · 한도 ${won(result.cap)} 적용`}
                </p>
                <p className="calc__result-note">{subsidyCalculator.disclaimer}</p>
                <button type="button" className="btn btn--primary btn--block" onClick={onApply}>
                  내 현장 기준으로 확인받기
                </button>
              </>
            ) : (
              <div className="calc__empty">
                <Icon name="compare" size={28} />
                <p>전용면적을 입력하면 공고 단가 기준의 대략적인 범위를 보여드립니다.</p>
              </div>
            )}
          </div>
        </div>

        <p className="calc__caution">
          <Icon name="alert" size={16} />이 금액은 확정된 지원액이 아닙니다. 평수 환산 방식, 실제
          공사비, 심사 결과에 따라 달라지며 지급되지 않을 수도 있습니다.
        </p>
      </div>
    </section>
  )
}

/** 지원금 FAQ 아코디언 — 메인 FAQ와 같은 클래스 체계를 씁니다 */
function SupportFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <ul className="faq-list">
      {subsidyFaq.items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <li key={item.q} className="faq-item" id={`sfaq-${i}`}>
            <h3>
              <button
                type="button"
                className="faq-item__button"
                aria-expanded={isOpen}
                aria-controls={`sfaq-panel-${i}`}
                onClick={() => setOpenIndex(isOpen ? null : i)}
              >
                <span className="faq-item__q" aria-hidden="true">
                  Q.
                </span>
                {item.q}
                <span className="faq-item__icon">
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={`sfaq-panel-${i}`}
                className="faq-item__panel"
                role="region"
                aria-labelledby={`sfaq-${i}`}
              >
                {item.a}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
