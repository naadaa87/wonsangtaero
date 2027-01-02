import { Link, useParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Accordion, Band, Checks } from '../components/Design'
import { ArticleCards, ArticleDate, Crumbs } from '../components/Content'
import { articles, articlesPage, findArticle, type Article, type ArticleSection } from '../content/articles'
import { services } from '../content/design'
import { seoFor } from '../seo/routes'
import { NotFoundPage } from './NotFoundPage'

export function ArticlePage() {
  const { slug } = useParams()
  const article = findArticle(slug)
  return article ? <Post key={article.slug} article={article} /> : <NotFoundPage />
}

function Section({ section }: { section: ArticleSection }) {
  const List = section.ordered ? 'ol' : 'ul'
  return (
    <section>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
      {section.table && (
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) =>
                    i === 0 ? (
                      <th key={cell} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cell}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.list && (
        <List>
          {section.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      )}
      {section.note && <p className="postNote">{section.note}</p>}
    </section>
  )
}

function Post({ article }: { article: Article }) {
  const { crumbs } = seoFor(`/guide/${article.slug}`)
  const related = article.related
    .map((slug) => articles.find((item) => item.slug === slug))
    .filter((item) => item !== undefined)
  const linkedServices = services.filter((service) => article.services.includes(service.slug))

  return (
    <div className="ws">
      <Header />
      <main id="main">
        <article className="wrap post">
          <Crumbs items={crumbs} />
          <header>
            <ArticleDate article={article} />
            <h1>{article.title}</h1>
            <div className="answer">
              <b>먼저 답부터</b>
              <p>{article.answer}</p>
            </div>
          </header>

          <section className="postPoints" aria-label="핵심 정리">
            <h2>핵심 정리</h2>
            <Checks items={article.points} />
          </section>

          {article.sections.map((section) => (
            <Section key={section.heading} section={section} />
          ))}

          <section className="postFaq">
            <h2>자주 묻는 질문</h2>
            <Accordion items={article.faqs} prefix="q" />
          </section>

          {linkedServices.length > 0 && (
            <section className="postLinks">
              <h2>관련 서비스</h2>
              <ul>
                {linkedServices.map((service) => (
                  <li key={service.slug}>
                    <Link to={`/services/${service.slug}`}>{service.name}</Link>
                    <span>{service.intro}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.sources && (
            <section className="postSources">
              <h2>참고한 자료</h2>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.legal && <p className="note postLegal">{articlesPage.legalNote}</p>}
        </article>

        <section className="block pale">
          <div className="wrap">
            <h2 className="moreTitle">함께 읽으면 좋은 글</h2>
            <ArticleCards items={related} />
            <p className="moreLinks">
              <Link className="under" to="/guide#articles">
                가이드 글 전체 보기
              </Link>
              <Link className="under" to="/glossary">
                용어 사전
              </Link>
              <Link className="under" to="/faq">
                자주 묻는 질문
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
