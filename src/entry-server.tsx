/**
 * 사전 렌더링용 진입점 (빌드 때만 사용).
 * scripts/prerender.mjs 가 이 파일의 빌드 결과를 불러 페이지별 HTML 을 만듭니다.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { headHtml } from './seo/head'
import { NOT_FOUND, allRoutes, seoFor } from './seo/routes'
import { llmsFullTxt, llmsTxt, robotsTxt, rssXml, sitemapXml } from './seo/feeds'

/** 본문을 미리 그리지 않고 빈 껍데기만 내보내는 화면 (로그인·입력 화면) */
const SHELL_ONLY = new Set(['/apply', '/apply/complete', '/admin'])

export function render(path: string): { head: string; body: string } {
  const meta = path === '/404' ? NOT_FOUND : seoFor(path)
  const body = SHELL_ONLY.has(path)
    ? ''
    : renderToString(
        <StrictMode>
          <StaticRouter location={path === '/404' ? '/__not-found__' : path}>
            <App />
          </StaticRouter>
        </StrictMode>,
      )
  return { head: headHtml(meta), body }
}

export const paths = (): string[] => [...allRoutes().map((meta) => meta.path), '/404']

export const files = (): Record<string, string> => ({
  'sitemap.xml': sitemapXml(),
  'robots.txt': robotsTxt(),
  'rss.xml': rssXml(),
  'llms.txt': llmsTxt(),
  'llms-full.txt': llmsFullTxt(),
})
