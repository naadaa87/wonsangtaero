import { useLocation, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Subhead, Band } from '../components/Design'
import { PreparationList } from '../components/PreparationList'
import { guideAnchors, plans } from '../content/preparation'
import { usePageMeta } from '../lib/usePageMeta'

export function GuidePage() {
  usePageMeta({
    title: '퇴거 준비 가이드 | 원상태로',
    description: '퇴거 예정일에 맞춰 일정표를 만들고 현장 체크리스트와 견적서 비교 항목을 확인하세요.',
  })
  const { hash } = useLocation()
  const navigate = useNavigate()
  const active = Math.max(
    0,
    guideAnchors.findIndex((id) => hash === '#' + id),
  )

  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead
          tag="퇴거 가이드"
          title="퇴거일을 기준으로 하나씩 준비하세요."
          description="현장마다 일정은 달라집니다. 아래 예시를 참고해 필요한 일을 체크하고 인쇄해 두세요."
          image="crew"
        />
        <section className="wrap checklist" aria-label="퇴거 준비 항목">
          <div className="scopeBtns" role="group" aria-label="가이드 종류">
            {guideAnchors.map((id, i) => (
              <button
                type="button"
                key={id}
                id={id}
                aria-pressed={active === i}
                aria-controls="checklist"
                onClick={() => navigate({ hash: '#' + id }, { replace: true })}
              >
                {plans[i][0]}
              </button>
            ))}
          </div>
          <PreparationList index={active} />
          <p className="note">
            일정은 퇴거 준비를 위한 예시입니다. 건물 조건과 공사 규모에 맞게 조정하세요. 체크한 항목은
            새로고침하면 초기화됩니다.
          </p>
        </section>
        <Band source="guide" />
      </main>
      <Footer />
    </div>
  )
}
