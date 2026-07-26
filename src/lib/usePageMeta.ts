import { useEffect } from 'react'

/**
 * 페이지별 title 과 noindex 메타를 관리합니다.
 * /apply 계열·404 는 검색 노출 대상이 아닙니다 (지시서 2.1).
 */
export function usePageMeta(options: { title: string; noIndex?: boolean }) {
  const { title, noIndex = false } = options

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    let meta: HTMLMetaElement | null = null
    if (noIndex) {
      meta = document.createElement('meta')
      meta.name = 'robots'
      meta.content = 'noindex, nofollow'
      document.head.appendChild(meta)
    }

    return () => {
      document.title = previousTitle
      meta?.remove()
    }
  }, [title, noIndex])
}
