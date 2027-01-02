import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { nav, footer, roleNotices, operational } from '../content/siteContent'
import { Glyph } from './Design'
import { services } from '../content/design'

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
        <nav className="footMore" aria-label="서비스와 자료">
          <div>
            <b>서비스</b>
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>
                {service.label}
              </Link>
            ))}
          </div>
          <div>
            <b>자료</b>
            <Link to="/guide#articles">가이드 글</Link>
            <Link to="/glossary">용어 사전</Link>
            <Link to="/faq">자주 묻는 질문</Link>
            <Link to="/support">폐업 지원금</Link>
          </div>
        </nav>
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
        <div role="navigation" aria-label="패밀리 사이트" data-fam8="" style={{ gridColumn: "1/-1", width: "100%", margin: "26px 0 0", padding: "18px 0 4px", borderTop: "1px solid rgba(128,128,128,.32)", fontSize: 13, lineHeight: 1.55, textAlign: "left" }}><p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700 }}>패밀리 사이트</p><dl style={{ margin: 0, padding: 0, display: "grid", gap: 6 }}><div style={{ display: "flex", flexWrap: "wrap", gap: "2px 14px", alignItems: "baseline" }}><dt style={{ margin: 0, fontWeight: 600, opacity: 0.72, minWidth: "6.2em" }}>서비스 플랫폼</dt><dd style={{ margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "2px 16px" }}><a key="guspace" href="https://guspace.kr/" target="_blank" rel="noopener" title="건물관리 FM · PM" style={{ color: "inherit", textDecoration: "none", display: "inline-block", padding: "3px 0" }}>지유공간개발 <span style={{ opacity: 0.62, fontWeight: 400 }}>건물관리 FM · PM</span></a><a key="bandeut" href="https://bandeut24.com/" target="_blank" rel="noopener" title="특수청소 · 상가 청소" style={{ color: "inherit", textDecoration: "none", display: "inline-block", padding: "3px 0" }}>반듯 <span style={{ opacity: 0.62, fontWeight: 400 }}>특수청소 · 상가 청소</span></a><a key="coremood" href="https://coremood.kr/" target="_blank" rel="noopener" title="상업공간 브랜딩 · 인테리어" style={{ color: "inherit", textDecoration: "none", display: "inline-block", padding: "3px 0" }}>코어무드 <span style={{ opacity: 0.62, fontWeight: 400 }}>상업공간 브랜딩 · 인테리어</span></a></dd></div></dl></div>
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
