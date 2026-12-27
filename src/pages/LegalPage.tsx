import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Icon } from '../components/Icon'
import type { LegalDoc } from '../content/legalContent'
import { usePageMeta } from '../lib/usePageMeta'

/** 개인정보처리방침·이용약관 공용 레이아웃 */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  usePageMeta({ title: `${doc.title} | 원상태로` })
  return (
    <div className="ws">
      <Header />
      <main id="main" className="legal-main">
        <div className="legal-head">
          <h1>
            {doc.title}
            {doc.isDraft && <span className="draft-badge">시행 전 초안</span>}
          </h1>
          <p className="legal-head__version">문서 버전 {doc.version}</p>
          {doc.isDraft && (
            <div className="note-box legal-draft-notice" role="note">
              <Icon name="info" size={19} />
              <span>{doc.draftNotice}</span>
            </div>
          )}
        </div>

        {doc.sections.map((section) => (
          <section key={section.heading} className="legal-section">
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
            {section.items && (
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="legal-back">
          <Link to="/" className="btn btn--secondary">
            <Icon name="arrow-left" size={18} />
            메인으로 돌아가기
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
