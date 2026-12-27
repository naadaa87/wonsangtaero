import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { nav, footer, roleNotices, operational } from '../content/siteContent'
import { Glyph } from './Design'

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footNav">
          <Link to="/" aria-label="원상태로 홈">
            <Logo inverse />
          </Link>
          <nav aria-label="바로가기">
            {nav.items.map((item) => (
              <Link key={item.label} to={item.to ?? '/' + item.anchor}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <p>
          {roleNotices[0]}
          <br />
          {roleNotices[1]}
        </p>
        <details className="roles">
          <summary>
            서비스 역할 안내
            <Glyph name="plus" size={18} />
          </summary>
          {roleNotices.slice(2).map((t) => (
            <p key={t}>{t}</p>
          ))}
          {operational.businessInfo === null && <p>{footer.pendingInfoNote}</p>}
        </details>
        <div className="legal">
          <span>{footer.copyright}</span>
          {footer.legalLinks.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
