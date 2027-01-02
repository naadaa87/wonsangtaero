/**
 * 사전 렌더링 — 빌드 마지막 단계.
 *
 * 검색엔진과 AI 수집기는 자바스크립트를 실행하지 않는 경우가 많습니다.
 * 그래서 페이지마다 본문과 제목·설명·구조화 데이터가 들어 있는 HTML 파일을 미리 만들어 둡니다.
 *   /services            → dist/services.html
 *   /services/restoration → dist/services/restoration.html
 *   없는 주소             → dist/404.html (실제 404 응답)
 * sitemap.xml · robots.txt · rss.xml · llms.txt 도 여기서 만듭니다.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const { render, paths, files } = await import(pathToFileURL(resolve(ssrDir, 'entry-server.js')).href)

const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const HEAD = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
const ROOT = '<div id="root"></div>'
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html 에 <!--seo:start--> … <!--seo:end--> 또는 <div id="root"></div> 가 없습니다.')
}

let count = 0
for (const path of paths()) {
  const { head, body } = render(path)
  const html = template
    .replace(HEAD, () => `<!--seo:start-->\n    ${head}\n    <!--seo:end-->`)
    .replace(ROOT, () => `<div id="root">${body}</div>`)
  const file = resolve(dist, path === '/' ? 'index.html' : `${path.slice(1)}.html`)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  count += 1
}

for (const [name, content] of Object.entries(files())) {
  await writeFile(resolve(dist, name), content)
}

await rm(ssrDir, { recursive: true, force: true })
console.log(`사전 렌더링 완료: HTML ${count}개, sitemap.xml · robots.txt · rss.xml · llms.txt · llms-full.txt`)
