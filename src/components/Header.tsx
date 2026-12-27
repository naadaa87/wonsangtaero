import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { nav } from '../content/siteContent'
import { Logo } from './Logo'
import { Glyph, Action } from './Design'

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!open) return
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const first = header.current?.querySelector<HTMLAnchorElement>('nav a')
    first?.focus()
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])
  return (
    <>
      <a href="#main" className="skip">
        본문 바로가기
      </a>
      <header id="top" ref={header} className={open ? 'open' : ''}>
        <div className="wrap nav">
          <Link aria-label="원상태로 홈으로 이동" to="/" onClick={() => setOpen(false)}>
            <Logo />
          </Link>
          <nav id="nav" aria-label="주요 메뉴">
            {nav.items.map((n) => {
              const target = n.to ?? '/' + n.anchor
              const active = n.to
                ? pathname === n.to || pathname.startsWith(n.to + '/')
                : pathname === '/' && hash === n.anchor
              return (
                <Link
                  key={target}
                  to={target}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                >
                  {n.label}
                </Link>
              )
            })}
          </nav>
          <div className="act">
            <Action to="/apply?source=header" tone="sm" icon="write">
              무료 견적 신청
            </Action>
            <button
              ref={toggle}
              type="button"
              aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
              className="hamb"
              aria-controls="nav"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <Glyph name={open ? 'close' : 'menu'} size={26} />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
