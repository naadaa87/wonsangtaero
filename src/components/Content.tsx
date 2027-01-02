import { Link } from 'react-router-dom'
import type { Article } from '../content/articles'
import type { Crumb } from '../seo/jsonld'
import { Glyph } from './Design'

/** 현재 위치 (상위 메뉴로 돌아가는 링크) */
export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumb" aria-label="현재 위치">
      {items.map((item, i) =>
        i < items.length - 1 ? (
          <span key={item.path}>
            <Link to={item.path}>{item.name}</Link>/{' '}
          </span>
        ) : (
          <span key={item.path} aria-current="page">
            {item.name}
          </span>
        ),
      )}
    </nav>
  )
}

const dateKo = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return `${y}년 ${m}월 ${d}일`
}

export function ArticleDate({ article }: { article: Article }) {
  return (
    <p className="postMeta">
      <span>{article.category}</span>
      <time dateTime={article.updated}>최종 수정 {dateKo(article.updated)}</time>
    </p>
  )
}

/** 가이드 글 카드 목록 */
export function ArticleCards({ items }: { items: Article[] }) {
  return (
    <div className="postCards">
      {items.map((article) => (
        <Link key={article.slug} to={`/guide/${article.slug}`} className="postCard">
          <small>{article.category}</small>
          <h3>{article.title}</h3>
          <p>{article.answer}</p>
          <b>
            읽어 보기
            <Glyph name="right" size={16} />
          </b>
        </Link>
      ))}
    </div>
  )
}
