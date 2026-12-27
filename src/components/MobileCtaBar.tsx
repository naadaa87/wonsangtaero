import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cta } from '../content/siteContent'
import { track } from '../lib/analytics'

/**
 * 모바일 하단 고정 CTA.
 * 푸터가 보이면 내려가서 푸터 링크를 가리지 않습니다.
 * label·to 를 넘기면 페이지에 맞는 버튼으로 바꿀 수 있습니다 (예: 파트너 모집).
 */
export function MobileCtaBar({
  label = cta.primary,
  to = '/apply?source=mobile_bar',
}: {
  label?: string
  to?: string
}) {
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
    navigate(to)
  }

  return (
    <div className="mobile-cta-bar" data-hidden={hidden}>
      <button type="button" className="btn btn--primary btn--lg btn--block" onClick={onClick}>
        {label}
      </button>
    </div>
  )
}
