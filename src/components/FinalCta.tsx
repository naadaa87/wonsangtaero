import { Icon } from './Icon'

/** 페이지 맨 아래 공용 CTA 띠 (메인의 최종 CTA와 같은 스타일) */
export function FinalCta({
  id,
  title,
  sub,
  label,
  note,
  onClick,
}: {
  id: string
  title: string
  sub: string
  label: string
  note: string
  onClick: () => void
}) {
  return (
    <section className="final-cta" aria-labelledby={id}>
      <div className="container final-cta__inner">
        <h2 id={id}>{title}</h2>
        <p className="final-cta__sub">{sub}</p>
        <button type="button" className="btn btn--inverse btn--lg" onClick={onClick}>
          {label}
          <Icon name="arrow-right" size={20} />
        </button>
        <p className="final-cta__note">{note}</p>
      </div>
    </section>
  )
}
