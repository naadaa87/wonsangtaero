import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { Icon } from '../components/Icon'
import { completePage, applyPage } from '../content/siteContent'
import {
  APPLICANT_TYPES,
  SPACE_TYPES,
  SERVICE_TYPES,
  PARTNER_TRADES,
  PARTNER_APPLICANT,
  CONCERNS,
  labelOf,
} from '../../shared/consultationSchema'
import { formatDateTimeKo } from '../lib/format'
import { usePageMeta } from '../lib/usePageMeta'

interface CompleteState {
  consultationId: string
  receivedAt: string
  summary: {
    applicantType: string
    serviceTypes?: string[]
    trades?: string[]
    spaceType: string
    sido: string
    sigungu: string
    exitDate: string
    concerns: string[]
  }
}

function isCompleteState(value: unknown): value is CompleteState {
  if (typeof value !== 'object' || value === null) return false
  const v = value as Record<string, unknown>
  return typeof v.consultationId === 'string' && typeof v.receivedAt === 'string'
}

export function ApplyCompletePage() {
  usePageMeta({ title: '접수 완료 | 원상태로', noIndex: true })
  const location = useLocation()
  const navigate = useNavigate()
  const state = isCompleteState(location.state) ? location.state : null

  // 접수 성공 없이 직접 진입한 경우 신청 페이지로 (가짜 완료 화면 금지 — 지시서 5.1)
  useEffect(() => {
    if (!state) navigate('/apply', { replace: true })
  }, [state, navigate])

  if (!state) return null

  const { summary } = state
  const isPartner = summary?.applicantType === PARTNER_APPLICANT
  const nextSteps = isPartner ? completePage.partnerNextSteps : completePage.nextSteps
  const listLabel = (options: typeof SERVICE_TYPES, values: string[] | undefined) =>
    (values ?? []).map((v) => labelOf(options, v)).join(', ') || '-'

  return (
    <div className="apply-page">
      <header className="apply-header">
        <div className="container apply-header__inner">
          <Link to="/" aria-label="원상태로 홈으로 이동">
            <Logo />
          </Link>
          <Link to="/" className="apply-header__back">
            <Icon name="arrow-left" size={17} />
            {applyPage.backToHomeLabel}
          </Link>
        </div>
      </header>

      <main className="apply-main" id="main">
        <div className="complete-hero">
          <span className="complete-hero__badge">
            <Icon name="check-circle" size={40} strokeWidth={1.9} />
          </span>
          <h1>{isPartner ? completePage.partnerTitle : completePage.title}</h1>
          <p>{isPartner ? completePage.partnerDescription : completePage.description}</p>
        </div>

        <div className="receipt-card">
          <div className="receipt-card__id">
            <small>{completePage.receiptLabel}</small>
            <strong>{state.consultationId}</strong>
          </div>
          <div className="receipt-card__at">
            <small>{completePage.receivedAtLabel}</small>
            <span>{formatDateTimeKo(state.receivedAt)}</span>
          </div>
        </div>

        {summary && (
          <section className="summary-card" aria-labelledby="summary-title">
            <h2 id="summary-title">{completePage.summaryTitle}</h2>
            {isPartner ? (
              <dl>
                <dt>신청 유형</dt>
                <dd>{labelOf(APPLICANT_TYPES, summary.applicantType)}</dd>
                <dt>주 공종</dt>
                <dd>{listLabel(PARTNER_TRADES, summary.trades)}</dd>
                <dt>활동 지역</dt>
                <dd>
                  {summary.sido} {summary.sigungu}
                </dd>
              </dl>
            ) : (
              <dl>
                <dt>고객 유형</dt>
                <dd>{labelOf(APPLICANT_TYPES, summary.applicantType)}</dd>
                <dt>필요한 서비스</dt>
                <dd>{listLabel(SERVICE_TYPES, summary.serviceTypes)}</dd>
                <dt>업종</dt>
                <dd>{labelOf(SPACE_TYPES, summary.spaceType)}</dd>
                <dt>지역</dt>
                <dd>
                  {summary.sido} {summary.sigungu}
                </dd>
                <dt>종료·공사 예정일</dt>
                <dd>{summary.exitDate || '미정'}</dd>
                <dt>선택한 문제</dt>
                <dd>{summary.concerns.map((c) => labelOf(CONCERNS, c)).join(', ')}</dd>
              </dl>
            )}
          </section>
        )}

        <section className="steps-card" aria-labelledby="next-title">
          <h2 id="next-title">{completePage.nextStepsTitle}</h2>
          <ol>
            {nextSteps.map((stepItem) => (
              <li key={stepItem.title}>
                <div>
                  <strong>{stepItem.title}</strong>
                  <p>{stepItem.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="note-box" role="note">
          <Icon name="shield" size={19} />
          <span>{completePage.maskingNotice}</span>
        </div>

        <div className="complete-actions">
          <Link to="/" className="btn btn--secondary btn--lg">
            {completePage.homeButton}
          </Link>
          {isPartner ? (
            <Link to="/partners#partner-steps" className="btn btn--primary btn--lg">
              {completePage.partnerGuideButton}
              <Icon name="arrow-right" size={18} />
            </Link>
          ) : (
            <Link to="/#faq-materials" className="btn btn--primary btn--lg">
              {completePage.materialsButton}
              <Icon name="arrow-right" size={18} />
            </Link>
          )}
        </div>
      </main>
    </div>
  )
}
