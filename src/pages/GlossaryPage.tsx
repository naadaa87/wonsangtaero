import { Link } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Band, Subhead } from '../components/Design'
import { Crumbs } from '../components/Content'
import { findArticle } from '../content/articles'
import { glossary, glossaryPage } from '../content/glossary'
import { seoFor } from '../seo/routes'

export function GlossaryPage() {
  const { crumbs } = seoFor('/glossary')
  return (
    <div className="ws">
      <Header />
      <main id="main">
        <Subhead
          tag={glossaryPage.tag}
          title={glossaryPage.title}
          description={glossaryPage.description}
          image="plans"
        />
        <div className="wrap glossary">
          <Crumbs items={crumbs} />
          <nav className="jump" aria-label="용어 분류">
            {glossary.map((group, i) => (
              <a key={group.title} href={`#terms-${i + 1}`}>
                {group.title}
              </a>
            ))}
          </nav>
          {glossary.map((group, i) => (
            <section key={group.title} id={`terms-${i + 1}`}>
              <h2>{group.title}</h2>
              <dl>
                {group.terms.map((term) => {
                  const article = findArticle(term.article)
                  return (
                    <div key={term.id} id={term.id}>
                      <dt>
                        {term.term}
                        {term.also && <small>{term.also}</small>}
                      </dt>
                      <dd>
                        {term.definition}
                        {article && (
                          <Link className="under" to={`/guide/${article.slug}`}>
                            관련 글: {article.title}
                          </Link>
                        )}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </section>
          ))}
        </div>
        <Band source="guide" />
      </main>
      <Footer />
    </div>
  )
}
