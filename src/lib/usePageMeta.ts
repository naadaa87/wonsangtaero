import { useEffect } from 'react'

/**
 * 페이지별 title·description 과 noindex 메타를 관리합니다.
 * /apply 계열·404 는 검색 노출 대상이 아닙니다.
 */
export function usePageMeta(options: { title: string; description?: string; noIndex?: boolean }) {
  const { title, description, noIndex = false } = options

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDesc = descEl?.content
    if (descEl && description) descEl.content = description

    let robots: HTMLMetaElement | null = null
    if (noIndex) {
      robots = document.createElement('meta')
      robots.name = 'robots'
      robots.content = 'noindex, nofollow'
      document.head.appendChild(robots)
    }

    return () => {
      document.title = previousTitle
      if (descEl && previousDesc !== undefined) descEl.content = previousDesc
      robots?.remove()
    }
  }, [title, description, noIndex])
}
