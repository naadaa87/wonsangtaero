import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { trackPageview } from '../lib/analytics'

/** 화면(경로)이 바뀔 때마다 페이지뷰를 기록합니다. 해시 이동은 세지 않습니다. */
export function RouteTracker() {
  const { pathname } = useLocation()
  useEffect(() => {
    trackPageview(pathname)
  }, [pathname])
  return null
}
