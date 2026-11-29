import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { nav, cta, applyNotice } from '../content/siteContent'
import { Logo } from './Logo'
import { Icon } from './Icon'
import { track } from '../lib/analytics'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    toggleRef.current?.focus()
  }, [])

  // 메뉴 열림: 배경 스크롤 잠금 + Esc 닫기 + 포커스를 메뉴 안에 유지 (지시서 7.3)
  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const menuEl = menuRef.current
    const focusables = menuEl?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    focusables?.[0]?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        closeMenu()
        return
      }
      if (e.key === 'Tab' && focusables && focusables.length > 0) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, closeMenu])

  const goApply = (placement: string) => {
    track('apply_cta_click', { placement })
    setMenuOpen(false)
    navigate(`/apply?source=${placement === 'header' ? 'header' : 'mobile_bar'}`)
  }

  const onAnchorClick = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        본문으로 바로가기
      </a>
      <header className="site-header" data-scrolled={scrolled}>
        <div className="container site-header__inner">
          <Link to="/" aria-label="원상태로 홈으로 이동">
            <Logo />
          </Link>

          <nav className="site-nav" aria-label="주요 메뉴">
            {nav.items.map((item) =>
              item.to ? (
                <Link key={item.to} to={item.to} onClick={onAnchorClick}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.anchor} href={`/${item.anchor}`} onClick={onAnchorClick}>
                  {item.label}
                </a>
              ),
            )}
          </nav>

          <div className="header-cta">
            <button type="button" className="btn btn--primary" onClick={() => goApply('header')}>
              {cta.primary}
            </button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="메뉴 열기"
            onClick={() => setMenuOpen(true)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="메뉴"
          ref={menuRef}
        >
          <div className="mobile-menu__top">
            <Logo />
            <button
              type="button"
              className="mobile-menu__close"
              aria-label="메뉴 닫기"
              onClick={closeMenu}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="주요 메뉴">
            {nav.items.map((item) =>
              item.to ? (
                <Link key={item.to} to={item.to} onClick={onAnchorClick}>
                  {item.label}
                  <Icon name="chevron-right" size={18} />
                </Link>
              ) : (
                <a key={item.anchor} href={`/${item.anchor}`} onClick={onAnchorClick}>
                  {item.label}
                  <Icon name="chevron-right" size={18} />
                </a>
              ),
            )}
          </nav>
          <div className="mobile-menu__cta">
            <button
              type="button"
              className="btn btn--primary btn--lg btn--block"
              onClick={() => goApply('menu')}
            >
              {cta.primary}
            </button>
            <p className="mobile-menu__note">{applyNotice}</p>
          </div>
        </div>
      )}
    </>
  )
}
