import { useLocation, useNavigate } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Subhead, Band } from '../components/Design'
import { PreparationList } from '../components/PreparationList'
import { guideAnchors, plans } from '../content/preparation'
import { articles, articlesPage } from '../content/articles'
import { ArticleCards } from '../components/Content'
import { Link } from 'react-router-dom'

export function GuidePage() {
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
        <section className="block pale" id="articles">
          <div className="wrap">
            <h2 className="moreTitle">{articlesPage.title}</h2>
            <p className="lead">{articlesPage.description}</p>
            <ArticleCards items={articles} />
            <p className="moreLinks">
              <Link className="under" to="/glossary">
                용어 사전
              </Link>
              <Link className="under" to="/faq">
                자주 묻는 질문
              </Link>
              <Link className="under" to="/support">
                폐업 지원금 안내
              </Link>
            </p>
          </div>
        </section>
        <Band source="guide" />
      </main>
      <Footer />
    </div>
  )
}
