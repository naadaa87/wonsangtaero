import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Subhead, Band, Glyph } from '../components/Design'
import { PreparationList } from '../components/PreparationList'
import { supportQuestions } from '../content/preparation'
import { subsidyCalculator, subsidySources } from '../content/subsidyContent'
import { usePageMeta } from '../lib/usePageMeta'

function EligibilityCheck() {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const count = Object.keys(answers).length
  const pending = supportQuestions.filter((_, i) => answers[i] !== '예').map((q) => q[1])

  return (
    <div className="fundbody">
      <p>답변에 따라 공고에서 먼저 살펴볼 항목을 알려드립니다.</p>
      {supportQuestions.map(([question], i) => (
        <div key={question} className="quiz" role="group" aria-label={question}>
          <b>{question}</b>
          <div>
            {['예', '아니요', '모름'].map((label) => (
              <label key={label}>
                <input
                  type="radio"
                  name={'q' + i}
                  value={label}
                  checked={answers[i] === label}
                  onChange={() => setAnswers((prev) => ({ ...prev, [i]: label }))}
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      ))}
      <p className="result" role="status">
        {!count
          ? '네 가지 항목을 선택하세요.'
          : count < supportQuestions.length
            ? `${count} / ${supportQuestions.length} 선택`
            : pending.length
              ? `공고에서 우선 확인할 항목은 ${pending.join(', ')}입니다.`
              : '기초 항목 점검을 마쳤습니다. 공고에서 사업 기간과 업종, 접수 일정을 확인하세요.'}
      </p>
      <p className="note">
        사전 점검만으로 지원 자격이 확정되지 않습니다. 업종과 사업 기간 등 세부 조건은 공고를 확인하세요.
      </p>
    </div>
  )
}

function Calculator() {
  const [area, setArea] = useState('')
  const [unit, setUnit] = useState('평')
  const [cost, setCost] = useState('')
  const [period, setPeriod] = useState('')
  const { limits, perPyeong } = subsidyCalculator
  const limit = limits.find((option) => option.id === period)
  const pyeong = unit === '평' ? Number(area) : Number(area) / 3.3
  const byArea = pyeong * perPyeong
  const valid =
    Number(area) >= 0.01 &&
    Number(area) <= 100000 &&
    (!cost || (Number(cost) >= 0.01 && Number(cost) <= 10000000))
  const estimate = Math.floor(
    Math.min(byArea, limit?.cap ?? 0, cost ? Number(cost) * 10000 : Infinity) + 1e-7,
  )

  return (
    <div className="fundbody">
      <p>
        2026년 안내 기준으로 전용면적 1평(3.3㎡)당 20만 원과 폐업일별 상한, 입력한 공급가액 중 가장 작은
        금액을 보여드립니다. 철거비를 모르면 면적과 폐업일 기준 상한만 확인할 수 있습니다.
      </p>
      <fieldset>
        <legend>폐업일 기준</legend>
        <div className="opts">
          {limits.map((option) => (
            <label key={option.id}>
              <input
                type="radio"
                name="funddate"
                value={option.id}
                checked={period === option.id}
                onChange={() => setPeriod(option.id)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="two">
        <div className="field">
          <label htmlFor="calc-area">전용면적 ({unit})</label>
          <input
            type="number"
            inputMode="decimal"
            min="0.01"
            max="100000"
            step="any"
            id="calc-area"
            placeholder={unit === '평' ? '예) 20' : '예) 66'}
            value={area}
            onChange={(e) => setArea(e.target.value)}
          />
          <div className="scopeBtns" role="group" aria-label="면적 단위">
            {['평', '㎡'].map((u) => (
              <button key={u} type="button" aria-pressed={u === unit} onClick={() => setUnit(u)}>
                {u}
              </button>
            ))}
          </div>
        </div>
        <label className="field">
          철거비 공급가액 (만 원, 부가세 제외)
          <input
            type="number"
            inputMode="decimal"
            min="0.01"
            max="10000000"
            step="any"
            placeholder="예) 350"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
          />
        </label>
      </div>
      <div className="result" id="fundResult" role="status">
        {!limit || !area ? (
          '폐업일 구간과 전용면적을 입력하세요.'
        ) : !valid ? (
          '전용면적과 공급가액을 양수로 입력해 주세요.'
        ) : (
          <>
            {cost ? '참고용 상한' : '철거비 반영 전 상한'}
            <strong>{estimate.toLocaleString('ko-KR')}원</strong>
            <small>
              면적 기준 {(byArea / 10000).toLocaleString('ko-KR')}만 원 · 폐업일 기준 최대{' '}
              {limit.cap / 10000}만 원
            </small>
          </>
        )}
      </div>
      <p className="note">
        면적 환산과 인정 비용 등 실제 심사 기준에 따라 달라질 수 있습니다. 지급액이나 신청 가능 여부를
        확정하는 계산이 아닙니다.
      </p>
    </div>
  )
}

export function SupportPage() {
  usePageMeta({
    title: '폐업·철거 지원금 안내 | 원상태로',
    description:
      '희망리턴패키지 점포철거비 지원 공고, 간단 점검, 한도 계산기 및 준비 자료를 확인하세요.',
  })
  const { hash } = useLocation()

  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead
          tag="폐업 지원금"
          title="점포 철거비 지원, 신청 전에 확인하세요."
          description="신청 시점과 준비 자료는 공고에 따라 달라집니다. 공사 계약 전 최신 공고를 먼저 살펴보세요."
          image="plans"
        />
        <section className="wrap checklist" aria-label="점포철거비 지원 준비">
          <article className="help" id="programs">
            <h3 id="programs-title">희망리턴패키지 · 원스톱폐업지원</h3>
            <p>
              점포철거비 지원을 알아보고 계신다면 소상공인24에서 ‘점포철거비’를 검색하세요. 접수 기간,
              지원 대상과 제외 사유, 공사 시작 전 필요한 절차를 함께 확인하세요.
            </p>
            <div className="actions">
              <a
                className="btn dark sm"
                href={subsidySources[0].url}
                rel="noopener noreferrer"
                target="_blank"
              >
                소상공인24 공고 찾기
              </a>
              <a
                className="under"
                href="https://www.bizinfo.go.kr/sii/siia/selectSIIA200Detail.do?pblancId=PBLN_000000000117676"
                rel="noopener noreferrer"
                target="_blank"
              >
                2026년 공고 원문
              </a>
            </div>
          </article>
          <div className="funds">
            <details id="check-title" open={hash === '#check-title'}>
              <summary>
                신청 전 간단 점검
                <Glyph name="plus" size={22} />
              </summary>
              <EligibilityCheck />
            </details>
            <details id="calc-title" open={hash === '#calc-title' || hash === '#calc-area'}>
              <summary>
                점포철거비 지원 한도 계산기
                <Glyph name="plus" size={22} />
              </summary>
              <Calculator />
            </details>
            <p className="note" id="src-title">
              2026년 12월 28일 확인 ·{' '}
              <a
                className="under"
                href="https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1973&itrfldNo=4&itritmNo=1&itrrlNo=1"
                target="_blank"
                rel="noopener noreferrer"
              >
                찾기 쉬운 생활법령정보 지원 기준
              </a>
            </p>
          </div>
          <PreparationList index={3} />
          <p className="note">
            준비 자료 예시입니다. 실제 제출 서류는 담당 기관의 공고를 따르며, 원상태로는 지원 여부나
            금액을 보장하지 않습니다. 체크한 항목은 새로고침하면 초기화됩니다.
          </p>
        </section>
        <Band source="support_final" />
      </main>
      <Footer />
    </div>
  )
}
