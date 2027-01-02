import { Link, useParams } from 'react-router-dom'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Action, Accordion, Label, Checks, Glyph } from '../components/Design'
import { services } from '../content/design'
import { findService } from '../content/servicesContent'
import { serviceSummaries } from '../content/serviceSummaries'
import { articles } from '../content/articles'
import { NotFoundPage } from './NotFoundPage'

export function ServiceDetailPage() {
  const { slug } = useParams()
  const index = services.findIndex((item) => item.slug === slug)
  return index < 0 ? <NotFoundPage /> : <Detail key={slug} index={index} />
}

function Detail({ index }: { index: number }) {
  const item = services[index]
  const original = findService(item.slug)
  const summary = serviceSummaries[item.slug]
  const related = articles.filter((article) => summary?.articles.includes(article.slug))
  const to = `/apply?source=${item.slug === 'plus' ? 'home_plus' : 'service_detail'}&service=${item.slug}`
  return (
    <div className="ws">
      <Header />
      <main id="main" className="wrap">
        <div className="crumb">
          <Link to="/services">서비스 안내</Link> / {item.label}
        </div>
        <section className="detailHero">
          <div>
            <Label>원상태로 서비스</Label>
            <h1>{item.name}</h1>
            <p>{item.intro}</p>
            <Action to={to} icon="write">
              {item.label} 상담
            </Action>
          </div>
          <img src={`/brand/wst/s${index}.webp`} alt="" />
        </section>
        {summary && (
          <section className="define">
            <h2>{summary.question}</h2>
            <p>{summary.answer}</p>
          </section>
        )}
        <div className="compare">
          <article>
            <h3>주요 작업 범위</h3>
            <Checks items={item.work} />
          </article>
          <article>
            <h3>미리 준비하면 좋은 자료</h3>
            <Checks items={item.prep} />
          </article>
        </div>
        <aside className="tip">
          <b>{item.audience}</b>
          <p>{item.tip}</p>
        </aside>
        {original && (
          <section className="moreDetails">
            <details id="cost-title">
              <summary>
                견적에 영향을 주는 조건
                <Glyph name="plus" size={22} />
              </summary>
              <div className="desc">
                <Checks items={original.costFactors} />
              </div>
            </details>
            <details>
              <summary>
                현장에서 확인하는 세부 항목
                <Glyph name="plus" size={22} />
              </summary>
              <div className="desc">
                <Checks items={original.checks} />
                <p>{original.caution}</p>
              </div>
            </details>
            <Accordion items={original.faqs} prefix="svc-faq" />
          </section>
        )}
        {related.length > 0 && (
          <section className="relatedPosts">
            <h2>함께 읽으면 좋은 글</h2>
            <ul>
              {related.map((article) => (
                <li key={article.slug}>
                  <Link to={`/guide/${article.slug}`}>{article.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="actions central">
          <Action to="/services" tone="line" icon="grid">
            서비스 전체 보기
          </Action>
          <Action tone="dark" to={to}>
            상담 신청하기
          </Action>
        </div>
      </main>
      <Footer />
    </div>
  )
}
