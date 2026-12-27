import { Link } from 'react-router-dom'
import { footer, roleNotices, operational } from '../content/siteContent'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo inverse />
            <p>{footer.description}</p>
          </div>
          <nav className="site-footer__links" aria-label="바로가기">
            {[...footer.siteLinks, ...footer.legalLinks].map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__notice">
          <h3>서비스 역할 안내</h3>
          <ul>
            {roleNotices.map((notice) => (
              <li key={notice}>{notice}</li>
            ))}
          </ul>
        </div>

        <div className="site-footer__bottom">
          <span>{footer.copyright}</span>
          {/* 사업자 정보·연락처는 확정 전까지 게시하지 않습니다 (지시서 4.10·10.2) */}
          {operational.businessInfo === null && <span>{footer.pendingInfoNote}</span>}
        </div>
      </div>
    </footer>
  )
}
