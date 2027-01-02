import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyHead } from '../seo/head'
import { seoFor } from '../seo/routes'

/**
 * 화면이 바뀔 때마다 제목·설명·canonical·구조화 데이터를 해당 페이지 값으로 바꿉니다.
 * (처음 열린 페이지의 값은 빌드 때 이미 HTML 에 들어 있습니다)
 */
export function SeoManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    applyHead(seoFor(pathname))
  }, [pathname])
  return null
}
