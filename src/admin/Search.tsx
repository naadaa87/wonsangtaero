import { useEffect, useState } from 'react'
import type { KpiResponse } from '../../shared/adminSchema'
import { indexableRoutes } from '../seo/routes'
import { SITE_URL } from '../seo/site'
import { ApiError, addDays, api, fmt, todayKst } from './api'
import { BarList } from './charts'
import { keywordMap } from './keywords'
import { engineName, pageName } from './labels'

interface FileCheck {
  name: string
  what: string
  ok: boolean | null
  detail: string
}

const FILES: { name: string; what: string; detail: (text: string) => string }[] = [
  {
    name: '/sitemap.xml',
    what: '검색엔진에 알려 주는 페이지 목록',
    detail: (text) => `주소 ${(text.match(/<loc>/g) ?? []).length}개`,
  },
  {
    name: '/robots.txt',
    what: '수집 허용 범위',
    detail: (text) => (/Sitemap:/i.test(text) ? '사이트맵 위치 포함' : '사이트맵 위치 없음'),
  },
  {
    name: '/rss.xml',
    what: '가이드 글 새 소식 (네이버 서치어드바이저 RSS 제출용)',
    detail: (text) => `글 ${(text.match(/<item>/g) ?? []).length}개`,
  },
  {
    name: '/llms.txt',
    what: 'AI 답변 서비스용 사이트 안내',
    detail: (text) => `${text.split('\n').filter((line) => line.startsWith('- [')).length}개 링크`,
  },
  {
    name: '/llms-full.txt',
    what: 'AI 답변 서비스용 본문 전체',
    detail: (text) => `${fmt(text.length)}자`,
  },
]

const verified = (name: string): boolean =>
  Boolean(document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content)

export function Search({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [kpi, setKpi] = useState<KpiResponse | null>(null)
  const [files, setFiles] = useState<FileCheck[]>(
    FILES.map((file) => ({ name: file.name, what: file.what, ok: null, detail: '확인 중' })),
  )
  const routes = indexableRoutes()

  useEffect(() => {
    let cancelled = false
    const to = todayKst()
    api<KpiResponse>(`/api/admin/kpi?from=${addDays(to, -29)}&to=${to}`)
      .then((res) => !cancelled && setKpi(res))
      .catch((err: unknown) => {
        if (!cancelled && err instanceof ApiError && err.status === 401) onUnauthorized()
      })
    void Promise.all(
      FILES.map(async (file): Promise<FileCheck> => {
        try {
          const res = await fetch(file.name, { cache: 'no-store' })
          const text = await res.text()
          const ok = res.ok && !text.trimStart().toLowerCase().startsWith('<!doctype html')
          return { name: file.name, what: file.what, ok, detail: ok ? file.detail(text) : '파일을 찾을 수 없습니다' }
        } catch {
          return { name: file.name, what: file.what, ok: false, detail: '확인하지 못했습니다' }
        }
      }),
    ).then((result) => !cancelled && setFiles(result))
    return () => {
      cancelled = true
    }
  }, [onUnauthorized])

  const channel = (key: string) => kpi?.channels.find((row) => row.key === key)?.sessions ?? 0
  const naverOk = verified('naver-site-verification')
  const googleOk = verified('google-site-verification')

  return (
    <div className="view">
      <div className="tiles three">
        <div className="tile">
          <span>검색 유입 (최근 30일)</span>
          <strong>{kpi ? fmt(channel('search')) : '–'}</strong>
          <small>네이버·구글·다음 등 검색 결과에서 들어온 방문</small>
        </div>
        <div className="tile">
          <span>AI 답변 유입 (최근 30일)</span>
          <strong>{kpi ? fmt(channel('ai')) : '–'}</strong>
          <small>ChatGPT·Perplexity 등의 답변 링크로 들어온 방문</small>
        </div>
        <div className="tile">
          <span>검색에 노출하는 페이지</span>
          <strong>{fmt(routes.length)}</strong>
          <small>사이트맵에 올린 페이지 수</small>
        </div>
      </div>

      <div className="grid">
        <section className="card">
          <header>
            <h3>검색엔진·AI별 방문</h3>
            <p>최근 30일</p>
          </header>
          <BarList
            rows={(kpi?.engines ?? []).map((row) => ({ name: engineName(row.key), value: row.sessions }))}
            empty="아직 검색·AI에서 들어온 방문이 없습니다. 등록 직후에는 노출까지 시간이 걸립니다."
          />
        </section>

        <section className="card">
          <header>
            <h3>수집용 파일 점검</h3>
            <p>지금 사이트에서 바로 확인한 결과</p>
          </header>
          <ul className="checks">
            {files.map((file) => (
              <li key={file.name} data-ok={file.ok === null ? 'wait' : file.ok ? 'yes' : 'no'}>
                <span>{file.ok === null ? '…' : file.ok ? '정상' : '확인 필요'}</span>
                <div>
                  <a href={file.name} target="_blank" rel="noreferrer">
                    {file.name}
                  </a>
                  <small>
                    {file.what} · {file.detail}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card wide">
          <header>
            <h3>검색엔진 등록 — 직접 해 주셔야 하는 일</h3>
            <p>등록해야 검색어별 노출·클릭 수를 볼 수 있고 새 글이 빨리 반영됩니다.</p>
          </header>
          <ol className="todo">
            <li data-ok={naverOk ? 'yes' : 'no'}>
              <b>네이버 서치어드바이저</b>
              <span>{naverOk ? '소유 확인 값이 들어 있습니다' : '소유 확인 값이 아직 없습니다'}</span>
              <p>
                <a href="https://searchadvisor.naver.com/" target="_blank" rel="noreferrer">
                  searchadvisor.naver.com
                </a>
                에서 사이트 <code>{SITE_URL}</code> 를 등록합니다. 소유 확인은 ‘HTML 태그’ 방식을 고르고,
                안내되는 content 값을 Cloudflare Pages 환경 변수 <code>VITE_NAVER_SITE_VERIFICATION</code> 에 넣은 뒤
                다시 배포합니다. 확인이 끝나면 ‘요청 &gt; 사이트맵 제출’에 <code>sitemap.xml</code>, ‘RSS 제출’에{' '}
                <code>{SITE_URL}/rss.xml</code> 을 넣습니다.
              </p>
            </li>
            <li data-ok={googleOk ? 'yes' : 'no'}>
              <b>구글 서치 콘솔</b>
              <span>{googleOk ? '소유 확인 값이 들어 있습니다' : '소유 확인 값이 아직 없습니다'}</span>
              <p>
                <a href="https://search.google.com/search-console" target="_blank" rel="noreferrer">
                  search.google.com/search-console
                </a>
                에서 ‘URL 접두어’로 등록합니다. ‘HTML 태그’ 확인 값은 환경 변수{' '}
                <code>VITE_GOOGLE_SITE_VERIFICATION</code> 에 넣고 다시 배포합니다. 이후 ‘Sitemaps’에{' '}
                <code>sitemap.xml</code> 을 제출합니다.
              </p>
            </li>
            <li data-ok="info">
              <b>다음 · 빙</b>
              <span>선택</span>
              <p>
                다음은{' '}
                <a href="https://register.search.daum.net/index.daum" target="_blank" rel="noreferrer">
                  검색등록
                </a>
                에서 사이트를 신청합니다. 빙은{' '}
                <a href="https://www.bing.com/webmasters" target="_blank" rel="noreferrer">
                  Bing Webmaster Tools
                </a>
                에서 구글 서치 콘솔 정보를 가져와 등록할 수 있습니다. ChatGPT 검색은 빙의 색인을 함께 씁니다.
              </p>
            </li>
            <li data-ok="info">
              <b>자체 도메인 연결</b>
              <span>권장</span>
              <p>
                지금 주소는 <code>{SITE_URL}</code> 입니다. 자체 도메인을 연결하면 환경 변수{' '}
                <code>VITE_SITE_URL</code> 만 새 주소로 바꾸면 canonical·사이트맵·구조화 데이터가 함께 바뀝니다.
                검색엔진 등록은 도메인을 정한 뒤에 하는 편이 좋습니다.
              </p>
            </li>
          </ol>
        </section>

        <section className="card wide">
          <header>
            <h3>목표 검색어와 담당 페이지</h3>
            <p>검색어마다 답하는 페이지를 하나씩 정해 두었습니다. 서치어드바이저·서치 콘솔의 검색어와 비교해 보세요.</p>
          </header>
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>구분</th>
                  <th>목표 검색어</th>
                  <th>담당 페이지</th>
                </tr>
              </thead>
              <tbody>
                {keywordMap.map((row) => (
                  <tr key={row.path}>
                    <td>{row.group}</td>
                    <td>{row.keywords.join(' · ')}</td>
                    <th>
                      <a href={row.path} target="_blank" rel="noreferrer">
                        {pageName(row.path)}
                      </a>
                    </th>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card wide">
          <header>
            <h3>페이지별 검색 제목·설명</h3>
            <p>검색 결과에 보이는 문구입니다. 제목은 40자, 설명은 80~150자 안쪽이 잘리지 않습니다.</p>
          </header>
          <div className="scroll">
            <table className="meta">
              <thead>
                <tr>
                  <th>주소</th>
                  <th>제목</th>
                  <th>설명</th>
                </tr>
              </thead>
              <tbody>
                {routes.map((meta) => (
                  <tr key={meta.path}>
                    <th>
                      <a href={meta.path} target="_blank" rel="noreferrer">
                        {meta.path}
                      </a>
                    </th>
                    <td>
                      {meta.title}
                      <small data-warn={meta.title.length > 40 || undefined}>{meta.title.length}자</small>
                    </td>
                    <td>
                      {meta.description}
                      <small data-warn={meta.description.length > 155 || meta.description.length < 50 || undefined}>
                        {meta.description.length}자
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}
