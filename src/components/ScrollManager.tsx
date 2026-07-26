import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * 라우트 이동 시 스크롤 위치를 정리합니다.
 * - 해시(#services 등)가 있으면 해당 섹션으로,
 * - 없으면 페이지 상단으로 이동합니다.
 * - 브라우저 뒤로가기(POP)는 기본 복원 동작을 존중합니다. (지시서 2.4)
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
