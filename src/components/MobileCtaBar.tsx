import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cta } from '../content/siteContent'
import { track } from '../lib/analytics'

/**
 * 모바일 하단 고정 CTA (지시서 2.2·7.1).
 * 푸터가 보이면 내려가서 푸터 링크를 가리지 않습니다.
 */
export function MobileCtaBar() {
  const [hidden, setHidden] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const footerEl = document.querySelector('.site-footer')
    if (!footerEl || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => setHidden(entries[0]?.isIntersecting ?? false),
      { rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(footerEl)
    return () => observer.disconnect()
  }, [])

  const onClick = () => {
    track('apply_cta_click', { placement: 'mobile_bar' })
    navigate('/apply?source=mobile_bar')
  }

  return (
    <div className="mobile-cta-bar" data-hidden={hidden}>
      <button type="button" className="btn btn--primary btn--lg btn--block" onClick={onClick}>
        {cta.primary}
      </button>
    </div>
  )
}
