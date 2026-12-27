import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { Icon } from '../components/Icon'
import { TurnstileWidget, type TurnstileHandle } from '../components/TurnstileWidget'
import { applyPage, applyNotice } from '../content/siteContent'
import {
  APPLICANT_TYPES,
  SPACE_TYPES,
  AREA_RANGES,
  STAGES,
  CONCERNS,
  MATERIALS,
  CONTACT_METHODS,
  TIME_RANGES,
  SIDO_LIST,
  APPLY_SOURCES,
  POLICY_VERSION,
  PARTNER_APPLICANT,
  SERVICE_TYPES,
  PARTNER_TRADES,
  PARTNER_TEAM_SIZES,
  PARTNER_BIZ_TYPES,
  PARTNER_LICENSES,
  PARTNER_EXPERIENCES,
  PARTNER_INSURANCES,
  validateConsultation,
  type FieldErrors,
  type Option,
} from '../../shared/consultationSchema'
import { loadDraft, saveDraft, clearDraft } from '../lib/applyStorage'
import { formatPhoneInput } from '../lib/format'
import { track } from '../lib/analytics'
import { usePageMeta } from '../lib/usePageMeta'

const TOTAL_STEPS = 4

const contactFields: Array<keyof FieldErrors> = [
  'name', 'phone', 'email', 'method', 'timeRange', 'note', 'privacyConsent', 'turnstileToken',
]

/** 단계별로 어떤 필드의 오류를 보여줄지 정의 (고객 신청) */
const customerStepFields: Array<Array<keyof FieldErrors>> = [
  ['applicantType'],
  ['serviceTypes', 'spaceType', 'sido', 'sigungu', 'areaRange', 'exitDate', 'stage'],
  ['concerns', 'materials'],
  contactFields,
]

/** 파트너 지원은 2~3단계가 업체 정보·자격으로 바뀝니다 */
const partnerStepFields: Array<Array<keyof FieldErrors>> = [
  ['applicantType'],
  ['trades', 'sido', 'sigungu', 'teamSize'],
  ['bizType', 'license', 'experience', 'insurances'],
  ['company', ...contactFields],
]

type SubmitErrorKind = 'network' | 'server' | 'duplicate' | 'turnstile' | 'invalid' | null

export function ApplyPage() {
  usePageMeta({ title: `${applyPage.title} | 원상태로`, noIndex: true })
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  // 쿼리로 전달된 고객 유형·유입 경로 (지시서 2.4)
  const initial = useMemo(() => {
    const saved = loadDraft()
    const qsType = searchParams.get('applicantType') ?? ''
    const qsSource = searchParams.get('source') ?? ''
    const qsService = searchParams.get('service') ?? ''
    // 상세 화면에서 넘어올 때 다른 신청 유형의 임시 저장값이 끼어들지 않도록 합니다.
    const hasService = SERVICE_TYPES.some((o) => o.value === qsService)
    const hasType = APPLICANT_TYPES.some((o) => o.value === qsType)
    const switchFlow = (hasType && saved.applicantType !== qsType) ||
      (saved.applicantType === PARTNER_APPLICANT && !hasType && (hasService || (qsSource && qsSource !== 'partners' && qsSource !== 'menu')))
    const draft = switchFlow ? {} : saved
    // 서비스 상세에서 넘어온 경우 해당 서비스를 미리 선택합니다
    const draftServices = draft.serviceTypes ?? []
    const serviceTypes =
      hasService && !draftServices.includes(qsService)
        ? qsService === 'unsure' ? [qsService] : [...draftServices.filter((s) => s !== 'unsure'), qsService]
        : draftServices
    return {
      draft,
      serviceTypes,
      applicantType: APPLICANT_TYPES.some((o) => o.value === qsType)
        ? qsType
        : (draft.applicantType ?? ''),
      source: (APPLY_SOURCES as readonly string[]).includes(qsSource)
        ? qsSource
        : (draft.source ?? 'direct'),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [step, setStep] = useState(() => {
    if (initial.applicantType === PARTNER_APPLICANT && initial.source === 'partners' && !initial.draft.step) return 2
    const saved = initial.draft.step
    return saved && saved >= 1 && saved <= 3 ? saved : 1
  })

  // 1~3단계 (비민감 · 새로고침 시 유지)
  const [applicantType, setApplicantType] = useState(initial.applicantType)
  const [serviceTypes, setServiceTypes] = useState<string[]>(initial.serviceTypes)
  const [spaceType, setSpaceType] = useState(initial.draft.spaceType ?? '')
  const [sido, setSido] = useState(initial.draft.sido ?? '')
  const [sigungu, setSigungu] = useState(initial.draft.sigungu ?? '')
  const [areaRange, setAreaRange] = useState(initial.draft.areaRange ?? '')
  const [exitDate, setExitDate] = useState(initial.draft.exitDate ?? '')
  const [stage, setStage] = useState(initial.draft.stage ?? '')
  const [concerns, setConcerns] = useState<string[]>(initial.draft.concerns ?? [])
  const [materials, setMaterials] = useState<string[]>(initial.draft.materials ?? [])

  // 파트너 지원 2~3단계 (비민감 · 새로고침 시 유지)
  const [trades, setTrades] = useState<string[]>(initial.draft.trades ?? [])
  const [teamSize, setTeamSize] = useState(initial.draft.teamSize ?? '')
  const [bizType, setBizType] = useState(initial.draft.bizType ?? '')
  const [license, setLicense] = useState(initial.draft.license ?? '')
  const [experience, setExperience] = useState(initial.draft.experience ?? '')
  const [insurances, setInsurances] = useState<string[]>(initial.draft.insurances ?? [])

  const isPartner = applicantType === PARTNER_APPLICANT
  const steps = isPartner ? applyPage.partnerSteps : applyPage.steps
  const stepFields = isPartner ? partnerStepFields : customerStepFields

  // 4단계 (민감 · 저장하지 않음 — 지시서 5.1)
  const [company, setCompany] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [method, setMethod] = useState('phone')
  const [timeRange, setTimeRange] = useState('')
  const [note, setNote] = useState('')
  const [privacyConsent, setPrivacyConsent] = useState(false)
  const [marketingConsent, setMarketingConsent] = useState(false)

  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<TurnstileHandle>(null)

  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitError, setSubmitError] = useState<SubmitErrorKind>(null)
  const [submitting, setSubmitting] = useState(false)

  const cardRef = useRef<HTMLDivElement>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!startedRef.current) {
      startedRef.current = true
      track('apply_start', { source: initial.source })
    }
  }, [initial.source])

  // 비민감 진행상태 저장
  useEffect(() => {
    saveDraft({
      step: Math.min(step, 3),
      applicantType,
      serviceTypes,
      spaceType,
      sido,
      sigungu,
      areaRange,
      exitDate,
      stage,
      concerns,
      materials,
      trades,
      teamSize,
      bizType,
      license,
      experience,
      insurances,
      source: initial.source,
    })
  }, [
    step, applicantType, serviceTypes, spaceType, sido, sigungu, areaRange, exitDate, stage,
    concerns, materials, trades, teamSize, bizType, license, experience, insurances,
    initial.source,
  ])

  const buildPayload = () => ({
    applicantType,
    serviceTypes,
    partner: isPartner
      ? { company, trades, teamSize, bizType, license, experience, insurances }
      : null,
    spaceType,
    region: { sido, sigungu },
    areaRange,
    exitDate,
    stage,
    concerns,
    materials,
    contact: { name, phone, email, method, timeRange },
    note,
    privacyConsent,
    marketingConsent,
    source: initial.source,
    policyVersion: POLICY_VERSION,
    turnstileToken,
  })

  /** 현재 단계에 해당하는 필드만 검증 */
  const validateStep = (targetStep: number): boolean => {
    const { errors: allErrors } = validateConsultation({
      ...buildPayload(),
      // 아직 도달하지 않은 단계의 필수값 오류가 섞이지 않게 현재 단계 필드만 남깁니다.
    })
    const fields = stepFields[targetStep - 1]
    const stepErrors: FieldErrors = {}
    for (const field of fields) {
      if (allErrors[field]) stepErrors[field] = allErrors[field]
    }
    setErrors(stepErrors)
    if (Object.keys(stepErrors).length > 0) {
      requestAnimationFrame(() => {
        summaryRef.current?.focus()
      })
      return false
    }
    return true
  }

  const goNext = () => {
    if (!validateStep(step)) return
    track('apply_step_complete', { step })
    setSubmitError(null)
    setStep((s) => Math.min(TOTAL_STEPS, s + 1))
    requestAnimationFrame(() => window.scrollTo({top:0, behavior:'instant'}))
  }

  const goPrev = () => {
    setErrors({})
    setSubmitError(null)
    if (step === 1) {
      navigate('/')
      return
    }
    setStep((s) => Math.max(1, s - 1))
    requestAnimationFrame(() => window.scrollTo({top:0, behavior:'instant'}))
  }

  const toggleIn = (list: string[], value: string, set: (v: string[]) => void) => {
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
  }

  /** '가입한 보험이 없습니다'는 다른 보험과 함께 선택할 수 없습니다 */
  const toggleInsurance = (value: string) => {
    if (value === 'none') {
      setInsurances(insurances.includes('none') ? [] : ['none'])
      return
    }
    const rest = insurances.filter((v) => v !== 'none')
    setInsurances(rest.includes(value) ? rest.filter((v) => v !== value) : [...rest, value])
  }

  /** '아직 잘 모르겠어요'는 다른 서비스와 함께 선택할 수 없습니다 */
  const toggleService = (value: string) => {
    if (value === 'unsure') {
      setServiceTypes(serviceTypes.includes('unsure') ? [] : ['unsure'])
      return
    }
    const rest = serviceTypes.filter((v) => v !== 'unsure')
    setServiceTypes(rest.includes(value) ? rest.filter((v) => v !== value) : [...rest, value])
  }

  const handleSubmit = async () => {
    if (submitting) return // 중복 클릭 차단 (지시서 5.7)
    if (!validateStep(4)) return

    setSubmitting(true)
    setSubmitError(null)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
        signal: controller.signal,
      })
      clearTimeout(timeout)

      let data: {
        success?: boolean
        consultationId?: string
        receivedAt?: string
        error?: string
        fieldErrors?: FieldErrors
      } = {}
      try {
        data = await res.json()
      } catch {
        /* JSON이 아니어도 아래 상태코드 분기로 처리 */
      }

      // API 성공 응답 전에는 완료 화면으로 이동하지 않습니다 (지시서 5.1)
      if (res.ok && data.success && data.consultationId && data.receivedAt) {
        track('apply_submit_success', {
          source: initial.source,
          applicant_category: applicantType,
        })
        clearDraft()
        navigate('/apply/complete', {
          replace: true,
          state: {
            consultationId: data.consultationId,
            receivedAt: data.receivedAt,
            summary: {
              applicantType,
              serviceTypes,
              spaceType,
              sido,
              sigungu,
              exitDate,
              concerns,
              trades,
            },
          },
        })
        return
      }

      if (res.status === 400) {
        setSubmitError('invalid')
        if (data.fieldErrors) setErrors(data.fieldErrors)
        track('apply_submit_error', { error_code: 'invalid_input' })
      } else if (res.status === 403 && data.error === 'turnstile_failed') {
        setSubmitError('turnstile')
        track('apply_submit_error', { error_code: 'turnstile_failed' })
      } else if (res.status === 409) {
        setSubmitError('duplicate')
        track('apply_submit_error', { error_code: 'duplicate' })
      } else {
        setSubmitError('server')
        track('apply_submit_error', { error_code: `http_${res.status}` })
      }
      // 새 토큰 발급 (지시서 5.7)
      setTurnstileToken('')
      turnstileRef.current?.reset()
      requestAnimationFrame(() => summaryRef.current?.focus())
    } catch {
      clearTimeout(timeout)
      // 네트워크 오류: 입력 유지 + 다시 접수 안내 (지시서 5.7)
      setSubmitError('network')
      track('apply_submit_error', { error_code: 'network' })
      setTurnstileToken('')
      turnstileRef.current?.reset()
      requestAnimationFrame(() => summaryRef.current?.focus())
    } finally {
      setSubmitting(false)
    }
  }

  const currentStep = steps[step - 1]
  const pageTitle = isPartner ? applyPage.partnerTitle : applyPage.title

  /** 현장 위치(고객)·주 활동 지역(파트너) 공용 입력 */
  const renderRegionField = (label: string, hint: string) => (
    <div className="field">
      <label htmlFor="region-sigungu">{label}</label>
      <div className="input-row">
        <select
          id="region-sido"
          className="select-input"
          aria-label="시·도"
          value={sido}
          onChange={(e) => setSido(e.target.value)}
          aria-invalid={Boolean(errors.sido)}
          aria-describedby={errors.sido ? 'error-sido' : undefined}
        >
          <option value="">시·도</option>
          {SIDO_LIST.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          id="region-sigungu"
          className="text-input"
          type="text"
          placeholder="시·군·구 (예: 마포구)"
          autoComplete="address-level2"
          value={sigungu}
          onChange={(e) => setSigungu(e.target.value)}
          aria-invalid={Boolean(errors.sigungu)}
          aria-describedby={errors.sigungu ? 'error-sigungu' : 'hint-sigungu'}
        />
      </div>
      <p className="field__hint" id="hint-sigungu">
        {hint}
      </p>
      {fieldError('sido', 'error-sido')}
      {fieldError('sigungu', 'error-sigungu')}
    </div>
  )
  const hasErrors = Object.keys(errors).length > 0 || submitError !== null

  const fieldError = (key: keyof FieldErrors, id: string) =>
    errors[key] ? (
      <p className="field__error" id={id} role="alert">
        <Icon name="alert" size={15} />
        {errors[key]}
      </p>
    ) : null

  const renderChoiceGroup = (opts: {
    legend: string
    options: Option[]
    type: 'radio' | 'checkbox'
    nameAttr: string
    selected: string | string[]
    onSelect: (value: string) => void
    errorKey: keyof FieldErrors
    columns?: 'default' | 'wide' | 'pills'
    helper?: string
    showDescription?: boolean
  }) => {
    const errorId = `error-${opts.nameAttr}`
    const isChecked = (value: string) =>
      Array.isArray(opts.selected) ? opts.selected.includes(value) : opts.selected === value
    const gridClass =
      opts.columns === 'wide'
        ? 'choice-grid choice-grid--wide'
        : opts.columns === 'pills'
          ? 'choice-grid choice-grid--pills'
          : 'choice-grid'
    return (
      <fieldset className="field" aria-describedby={errors[opts.errorKey] ? errorId : undefined}>
        <legend className="field__legend">{opts.legend}</legend>
        {opts.helper && <p className="field__hint" style={{ marginTop: 0, marginBottom: 10 }}>{opts.helper}</p>}
        <div className={gridClass}>
          {opts.options.map((option) => (
            <label key={option.value} className={`choice-card${opts.type === 'checkbox' ? ' choice-card--check' : ''}`}>
              <input
                type={opts.type}
                name={opts.nameAttr}
                value={option.value}
                checked={isChecked(option.value)}
                onChange={() => opts.onSelect(option.value)}
              />
              <span className="choice-card__body">
                <span className="choice-card__mark" aria-hidden="true">
                  <Icon name="check" size={13} strokeWidth={3} />
                </span>
                <span>
                  {option.label}
                  {opts.showDescription && option.description && <small>{option.description}</small>}
                </span>
              </span>
            </label>
          ))}
        </div>
        {fieldError(opts.errorKey, errorId)}
      </fieldset>
    )
  }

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
        <h1 className="sr-only">{pageTitle}</h1>

        <div className="apply-layout">
          {/* PC 좌측 진행 단계 안내 (지시서 7.1) — 모바일에서는 상단 진행바로 대체 */}
          <aside className="apply-rail" aria-hidden="true">
            <p className="apply-rail__title">{pageTitle}</p>
            <ol className="apply-rail__steps">
              {steps.map((s, i) => (
                <li
                  key={s.key}
                  className="apply-rail__step"
                  data-state={i + 1 < step ? 'done' : i + 1 === step ? 'current' : 'todo'}
                >
                  <span className="apply-rail__num">
                    {i + 1 < step ? <Icon name="check" size={15} strokeWidth={2.6} /> : i + 1}
                  </span>
                  <span className="apply-rail__label">{s.title}</span>
                </li>
              ))}
            </ol>
            <p className="apply-rail__note">
              <Icon name="info" size={16} />
              {isPartner ? applyPage.partnerNotice : applyNotice}
            </p>
          </aside>

          <div className="apply-body">

        {/* 진행률 1/4 – 4/4 (지시서 5.1) */}
        <div className="apply-progress">
          <strong className="form-title">{pageTitle}</strong>
          <div className="apply-progress__meta">
            <span className="apply-progress__count">
              {step}
              <span> / {TOTAL_STEPS}</span>
            </span>
            <span className="apply-progress__label">
              {steps.map((s, i) => (
                <span key={s.key} aria-hidden={i + 1 !== step}>
                  {i + 1 === step ? s.title : ''}
                </span>
              ))}
            </span>
          </div>
          <div
            className="apply-progress__bar"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
            aria-valuenow={step}
            aria-valuetext={`${TOTAL_STEPS}단계 중 ${step}단계: ${currentStep.title}`}
          >
            {steps.map((s, i) => (
              <span
                key={s.key}
                className="apply-progress__seg"
                data-state={i + 1 < step ? 'done' : i + 1 === step ? 'current' : 'todo'}
              />
            ))}
          </div>
          <div className="progress-labels" aria-hidden="true">
            {steps.map((s, i) => <span key={s.key} data-reached={i+1<=step}>{s.title}</span>)}
          </div>
        </div>

        <div className="apply-card" ref={cardRef}>
          {/* 오류 요약: 상단 요약 + 필드별 설명 (지시서 7.2) */}
          {hasErrors && (
            <div className="error-summary" role="alert" tabIndex={-1} ref={summaryRef}>
              <Icon name="alert" size={20} />
              <div>
                <strong>
                  {submitError ? applyPage.errors[submitError] : applyPage.errorSummaryTitle}
                </strong>
                {!submitError && <p>아래 표시된 항목을 확인해 주세요.</p>}
              </div>
            </div>
          )}

          <h2 className="apply-card__question">{currentStep.question}</h2>
          <p className="apply-card__helper">{currentStep.helper}</p>

          {step === 1 &&
            renderChoiceGroup({
              legend: '신청 주체 선택',
              options: [...APPLICANT_TYPES],
              type: 'radio',
              nameAttr: 'applicantType',
              selected: applicantType,
              onSelect: setApplicantType,
              errorKey: 'applicantType',
              showDescription: true,
            })}

          {step === 2 && !isPartner && (
            <>
              {renderChoiceGroup({
                legend: '필요한 서비스 (1개 이상)',
                options: [...SERVICE_TYPES],
                type: 'checkbox',
                nameAttr: 'serviceTypes',
                selected: serviceTypes,
                onSelect: toggleService,
                errorKey: 'serviceTypes',
                helper: applyPage.serviceHelper,
              })}

              {renderChoiceGroup({
                legend: '공간 업종',
                options: [...SPACE_TYPES],
                type: 'radio',
                nameAttr: 'spaceType',
                selected: spaceType,
                onSelect: setSpaceType,
                errorKey: 'spaceType',
                columns: 'pills',
              })}

              {renderRegionField('현장 위치', '상세 주소는 받지 않습니다. 시·군·구까지만 알려 주세요.')}

              {renderChoiceGroup({
                legend: '면적 구간',
                options: [...AREA_RANGES],
                type: 'radio',
                nameAttr: 'areaRange',
                selected: areaRange,
                onSelect: setAreaRange,
                errorKey: 'areaRange',
                columns: 'pills',
              })}

              <div className="field">
                <label htmlFor="exit-date">{applyPage.exitDateLabel}</label>
                <input
                  id="exit-date"
                  className="text-input"
                  type="date"
                  value={exitDate}
                  onChange={(e) => setExitDate(e.target.value)}
                  aria-invalid={Boolean(errors.exitDate)}
                  aria-describedby={errors.exitDate ? 'error-exitDate' : 'hint-exitDate'}
                />
                <p className="field__hint" id="hint-exitDate">
                  {applyPage.exitDateHelper}
                </p>
                {fieldError('exitDate', 'error-exitDate')}
              </div>

              {renderChoiceGroup({
                legend: '현재 단계',
                options: [...STAGES],
                type: 'radio',
                nameAttr: 'stage',
                selected: stage,
                onSelect: setStage,
                errorKey: 'stage',
                columns: 'wide',
              })}
            </>
          )}

          {step === 2 && isPartner && (
            <>
              {renderChoiceGroup({
                legend: '주 공종 (1개 이상)',
                options: [...PARTNER_TRADES],
                type: 'checkbox',
                nameAttr: 'trades',
                selected: trades,
                onSelect: (v) => toggleIn(trades, v, setTrades),
                errorKey: 'trades',
              })}

              {renderRegionField(applyPage.partnerRegionLabel, applyPage.partnerRegionHint)}

              {renderChoiceGroup({
                legend: '팀 규모',
                options: [...PARTNER_TEAM_SIZES],
                type: 'radio',
                nameAttr: 'teamSize',
                selected: teamSize,
                onSelect: setTeamSize,
                errorKey: 'teamSize',
                columns: 'pills',
              })}
            </>
          )}

          {step === 3 && isPartner && (
            <>
              {renderChoiceGroup({
                legend: '사업자 형태',
                options: [...PARTNER_BIZ_TYPES],
                type: 'radio',
                nameAttr: 'bizType',
                selected: bizType,
                onSelect: setBizType,
                errorKey: 'bizType',
                columns: 'pills',
              })}

              {renderChoiceGroup({
                legend: '건설업 등록 여부',
                options: [...PARTNER_LICENSES],
                type: 'radio',
                nameAttr: 'license',
                selected: license,
                onSelect: setLicense,
                errorKey: 'license',
                columns: 'wide',
                helper: '공사 금액과 공종에 따라 등록이 필요한 현장은 등록 업체에만 배정합니다.',
              })}

              {renderChoiceGroup({
                legend: '경력',
                options: [...PARTNER_EXPERIENCES],
                type: 'radio',
                nameAttr: 'experience',
                selected: experience,
                onSelect: setExperience,
                errorKey: 'experience',
                columns: 'pills',
              })}

              {renderChoiceGroup({
                legend: '보험 가입 현황',
                options: [...PARTNER_INSURANCES],
                type: 'checkbox',
                nameAttr: 'insurances',
                selected: insurances,
                onSelect: toggleInsurance,
                errorKey: 'insurances',
                columns: 'wide',
              })}
            </>
          )}

          {step === 3 && !isPartner && (
            <>
              {renderChoiceGroup({
                legend: '가장 걱정되는 문제 (1개 이상)',
                options: [...CONCERNS],
                type: 'checkbox',
                nameAttr: 'concerns',
                selected: concerns,
                onSelect: (v) => toggleIn(concerns, v, setConcerns),
                errorKey: 'concerns',
                columns: 'wide',
              })}

              {renderChoiceGroup({
                legend: applyPage.materialsQuestion,
                options: [...MATERIALS],
                type: 'checkbox',
                nameAttr: 'materials',
                selected: materials,
                onSelect: (v) => toggleIn(materials, v, setMaterials),
                errorKey: 'materials',
                helper: applyPage.materialsHelper,
              })}
            </>
          )}

          {step === 4 && (
            <>
              {isPartner && (
                <div className="field">
                  <label htmlFor="partner-company">{applyPage.companyLabel}</label>
                  <input
                    id="partner-company"
                    className="text-input"
                    type="text"
                    autoComplete="organization"
                    maxLength={60}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>
              )}

              <div className="field">
                <label htmlFor="contact-name">{isPartner ? '담당자 이름' : '이름'}</label>
                <input
                  id="contact-name"
                  className="text-input"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {fieldError('name', 'error-name')}
              </div>

              <div className="field">
                <label htmlFor="contact-phone">휴대전화</label>
                <input
                  id="contact-phone"
                  className="text-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder="010-0000-0000"
                  value={phone}
                  onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'error-phone' : undefined}
                />
                {fieldError('phone', 'error-phone')}
              </div>

              <div className="field">
                <label htmlFor="contact-email">이메일 (선택)</label>
                <input
                  id="contact-email"
                  className="text-input"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {fieldError('email', 'error-email')}
              </div>

              {renderChoiceGroup({
                legend: '편한 연락 방식',
                options: [...CONTACT_METHODS],
                type: 'radio',
                nameAttr: 'method',
                selected: method,
                onSelect: setMethod,
                errorKey: 'method',
                columns: 'pills',
              })}

              {renderChoiceGroup({
                legend: '통화 가능 시간대',
                options: [...TIME_RANGES],
                type: 'radio',
                nameAttr: 'timeRange',
                selected: timeRange,
                onSelect: setTimeRange,
                errorKey: 'timeRange',
              })}

              <div className="field">
                <label htmlFor="apply-note">{applyPage.noteLabel}</label>
                <textarea
                  id="apply-note"
                  className="textarea-input"
                  maxLength={1000}
                  placeholder={
                    isPartner ? applyPage.partnerNotePlaceholder : applyPage.notePlaceholder
                  }
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  aria-describedby="hint-note"
                />
                <p className="field__hint" id="hint-note">
                  {applyPage.noteCaution}
                </p>
              </div>

              <fieldset
                className="field"
                aria-describedby={errors.privacyConsent ? 'error-privacy' : undefined}
              >
                <legend className="field__legend">동의</legend>
                <div className="consent-group">
                  <label className="consent-item">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                    />
                    <span className="consent-item__mark" aria-hidden="true">
                      <Icon name="check" size={13} strokeWidth={3} />
                    </span>
                    <span>
                      {applyPage.privacyConsentLabel}{' '}
                      <Link to="/privacy" target="_blank" rel="noreferrer">
                        내용 보기
                      </Link>
                    </span>
                  </label>
                  <label className="consent-item">
                    <input
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                    />
                    <span className="consent-item__mark" aria-hidden="true">
                      <Icon name="check" size={13} strokeWidth={3} />
                    </span>
                    <span>{applyPage.marketingConsentLabel}</span>
                  </label>
                </div>
                {fieldError('privacyConsent', 'error-privacy')}
              </fieldset>

              <div className="field">
                <span className="field__legend">보안 확인</span>
                <TurnstileWidget
                  ref={turnstileRef}
                  onToken={(token) => {
                    setTurnstileToken(token)
                    setErrors((prev) => {
                      if (!prev.turnstileToken) return prev
                      const next = { ...prev }
                      delete next.turnstileToken
                      return next
                    })
                  }}
                  onExpire={() => setTurnstileToken('')}
                  onError={() => setTurnstileToken('')}
                />
                {fieldError('turnstileToken', 'error-turnstile')}
              </div>
            </>
          )}

          {/* 이전·다음은 항상 같은 위치 (지시서 5.1) */}
          <div className="apply-actions">
            <button type="button" className="btn btn--ghost" onClick={goPrev} disabled={submitting}>
              <Icon name="arrow-left" size={18} />
              {step === 1 ? applyPage.backToHomeLabel : applyPage.prevLabel}
            </button>
            {step < TOTAL_STEPS ? (
              <button type="button" className="btn btn--primary" onClick={goNext}>
                {applyPage.nextLabel}
                <Icon name="arrow-right" size={18} />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting && <span className="btn__spinner" aria-hidden="true" />}
                {submitting
                  ? applyPage.submittingLabel
                  : isPartner
                    ? applyPage.partnerSubmitLabel
                    : applyPage.submitLabel}
              </button>
            )}
          </div>

          {step === TOTAL_STEPS && (
            <p className="apply-submit-note">
              <Icon name="info" size={16} />
              {isPartner ? applyPage.partnerNotice : applyNotice}
            </p>
          )}
        </div>
          </div>
        </div>
      </main>
    </div>
  )
}
