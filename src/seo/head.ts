/**
 * <head> 태그 만들기.
 *  - headHtml(): 빌드 때 페이지별 HTML 에 넣는 문자열
 *  - applyHead(): 브라우저에서 화면이 바뀔 때 같은 값을 반영
 */
import { graph } from './jsonld'
import type { SeoMeta } from './routes'
import { GOOGLE_VERIFICATION, NAVER_VERIFICATION, SITE_NAME, absoluteUrl } from './site'

const esc = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const robotsOf = (meta: SeoMeta): string =>
  meta.index ? 'index, follow, max-image-preview:large, max-snippet:-1' : 'noindex, nofollow'

/** name/property → content */
function metaPairs(meta: SeoMeta): Array<['name' | 'property', string, string]> {
  const url = absoluteUrl(meta.path)
  const image = absoluteUrl(meta.image)
  return [
    ['name', 'description', meta.description],
    ['name', 'robots', robotsOf(meta)],
    ['property', 'og:type', meta.type],
    ['property', 'og:site_name', SITE_NAME],
    ['property', 'og:locale', 'ko_KR'],
    ['property', 'og:title', meta.title],
    ['property', 'og:description', meta.description],
    ['property', 'og:url', url],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', meta.title],
    ['name', 'twitter:description', meta.description],
    ['name', 'twitter:image', image],
  ]
}

export function headHtml(meta: SeoMeta): string {
  const lines = [
    `<title>${esc(meta.title)}</title>`,
    ...metaPairs(meta).map(([attr, key, content]) => `<meta ${attr}="${key}" content="${esc(content)}" />`),
  ]
  if (meta.index) lines.push(`<link rel="canonical" href="${esc(absoluteUrl(meta.path))}" />`)
  if (NAVER_VERIFICATION) {
    lines.push(`<meta name="naver-site-verification" content="${esc(NAVER_VERIFICATION)}" />`)
  }
  if (GOOGLE_VERIFICATION) {
    lines.push(`<meta name="google-site-verification" content="${esc(GOOGLE_VERIFICATION)}" />`)
  }
  if (meta.jsonLd.length > 0) {
    // </script> 로 끊기지 않도록 < 를 이스케이프합니다
    lines.push(
      `<script type="application/ld+json" id="seo-jsonld">${graph(meta.jsonLd).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return lines.join('\n    ')
}

export function applyHead(meta: SeoMeta) {
  document.title = meta.title

  for (const [attr, key, content] of metaPairs(meta)) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(attr, key)
      document.head.appendChild(el)
    }
    el.content = content
  }

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (meta.index) {
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = absoluteUrl(meta.path)
  } else {
    canonical?.remove()
  }

  let ld = document.getElementById('seo-jsonld')
  if (meta.jsonLd.length > 0) {
    if (!ld) {
      ld = document.createElement('script')
      ld.id = 'seo-jsonld'
      ld.setAttribute('type', 'application/ld+json')
      document.head.appendChild(ld)
    }
    ld.textContent = graph(meta.jsonLd)
  } else {
    ld?.remove()
  }
}
