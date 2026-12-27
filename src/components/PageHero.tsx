import type { ReactNode } from 'react'

/**
 * 하위 페이지 공용 히어로.
 * 지원금 안내(/support)와 같은 스타일(support-hero)을 그대로 씁니다.
 */
export function PageHero({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string
  eyebrow: string
  title: ReactNode
  description: string
  children?: ReactNode
}) {
  return (
    <section className="support-hero" aria-labelledby={id}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id={id} className="support-hero__title">
          {title}
        </h1>
        <p className="support-hero__desc">{description}</p>
        {children && <div className="support-hero__actions">{children}</div>}
      </div>
    </section>
  )
}
