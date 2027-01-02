import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { track } from '../lib/analytics'
import type { FaqEntry } from './FaqAccordion'
const icons = {
  file: (
    <>
      <path d="M14 2H5a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V8zM14 2v6h6M8 12h8M8 16h5" />
    </>
  ),
  write: (
    <>
      <path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M10 14l.7-3.3L19 2.4a1.5 1.5 0 0 1 2 .1l.5.5a1.5 1.5 0 0 1 .1 2l-8.3 8.3L10 14zM17 5l2.7 2.7" />
    </>
  ),
  left: (
    <>
      <path d="m15 5-7 7 7 7" />
    </>
  ),
  right: (
    <>
      <path d="m9 5 7 7-7 7" />
    </>
  ),
  menu: (
    <>
      <path d="M3 5h18M3 12h18M3 19h18" />
    </>
  ),
  close: (
    <>
      <path d="m5 5 14 14M19 5 5 19" />
    </>
  ),
  plus: (
    <>
      <path d="M5 12h14M12 5v14" />
    </>
  ),
  check: (
    <>
      <path d="m4 12 5 5L20 6" />
    </>
  ),
  print: (
    <>
      <path d="M5 17H3V8h18v9h-2M6 8V3h12v5M6 14h12v7H6zM17 11h1" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  chat: (
    <>
      <path d="M21 11c0 4.6-4.2 8-9.5 8-1 0-2-.1-2.9-.4L3 21l1.4-5.2A7.5 7.5 0 0 1 2 11c0-4.5 4.1-8 9.5-8S21 6.5 21 11ZM8 9h7M8 13h4" />
    </>
  ),
}

type GlyphName = keyof typeof icons
export function Glyph({ name, size = 20 }: { name: GlyphName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  )
}

interface ActionProps {
  to: string
  children: ReactNode
  tone?: string
  icon?: GlyphName
}
export function Action({ to, children, tone = '', icon }: ActionProps) {
  const placement = to.startsWith('/apply?') ? new URLSearchParams(to.split('?')[1]).get('source') : null
  return (
    <Link
      className={`btn ${tone}`}
      to={to}
      onClick={placement ? () => track('apply_cta_click', { placement }) : undefined}
    >
      {icon && <Glyph name={icon} />}
      {children}
    </Link>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>
}

export function Subhead({
  tag,
  title,
  description,
  image,
}: {
  tag: string
  title: ReactNode
  description: string
  image: 'crew' | 'plans'
}) {
  return (
    <section
      className="subhead withpic"
      style={{
        backgroundImage: `linear-gradient(90deg,#0f1215ee,#181a1d9c 49%,#12141618 88%),url(/brand/wst/${image}.webp)`,
      }}
    >
      <div className="wrap">
        <Label>{tag}</Label>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export function Band({ source }: { source: string }) {
  return (
    <section className="yellow">
      <div className="wrap">
        <div>
          <h2>퇴거 일정이 정해지셨나요?</h2>
          <p>면적과 대략적인 일정만으로도 상담을 시작할 수 있습니다.</p>
        </div>
        <Action to={`/apply?source=${source}`} tone="dark" icon="write">
          무료 견적 신청
        </Action>
      </div>
    </section>
  )
}

export function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="checks">
      {items.map((t) => (
        <li key={t}>
          <Glyph name="check" size={18} />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  )
}

export function Accordion({ items, prefix = 'faq' }: { items: readonly FaqEntry[]; prefix?: string }) {
  const { hash } = useLocation()
  return (
    <div>
      {items.map(({ id, question, answer }) => {
        const target = `${prefix}-${id}`
        return (
          <details
            key={target}
            id={target}
            open={hash === '#' + target || undefined}
            onToggle={(e) => {
              if (e.currentTarget.open) track('content_action', { name: `faq:${id}` })
            }}
          >
            <summary>
              {question}
              <Glyph name="plus" size={22} />
            </summary>
            <div className="desc">
              <p>{answer}</p>
            </div>
          </details>
        )
      })}
    </div>
  )
}
