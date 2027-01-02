import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Accordion, Band, Subhead } from '../components/Design'
import { Crumbs } from '../components/Content'
import { faqGroups, faqPage } from '../content/faqPage'
import { seoFor } from '../seo/routes'

export function FaqPage() {
  const { crumbs } = seoFor('/faq')
  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead tag={faqPage.tag} title={faqPage.title} description={faqPage.description} image="crew" />
        <div className="wrap faqAll">
          <Crumbs items={crumbs} />
          <nav className="jump" aria-label="질문 분류">
            {faqGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.title}
              </a>
            ))}
          </nav>
          {faqGroups.map((group) => (
            <section key={group.id} id={group.id}>
              <h2>{group.title}</h2>
              <Accordion items={group.items} prefix="a" />
            </section>
          ))}
          <p className="moreLinks">
            <Link className="under" to="/guide#articles">
              가이드 글에서 더 자세히 보기
            </Link>
            <Link className="under" to="/glossary">
              용어 사전
            </Link>
          </p>
        </div>
        <Band source="final" />
      </main>
      <Footer />
    </div>
  )
}
