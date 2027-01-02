import { useEffect, useMemo, useState } from 'react'
import type { KpiResponse, KpiRow, KpiTotals } from '../../shared/adminSchema'
import { ApiError, addDays, api, fmt, longDay, pct, shortDay, todayKst } from './api'
import { BarList, ColumnChart, LineChart, type BarRow } from './charts'
import {
  actionName,
  applicantName,
  channelName,
  deviceName,
  engineName,
  errorName,
  pageName,
  placementName,
  serviceName,
  statusName,
} from './labels'

const PRESETS = [
  { id: 'today', label: '오늘', days: 1 },
  { id: '7', label: '7일', days: 7 },
  { id: '30', label: '30일', days: 30 },
  { id: '90', label: '90일', days: 90 },
] as const

type Metric = 'visitors' | 'sessions' | 'pageviews'
const METRICS: { id: Metric; label: string }[] = [
  { id: 'visitors', label: '방문자' },
  { id: 'sessions', label: '방문 수' },
  { id: 'pageviews', label: '페이지뷰' },
]

const rate = (part: number, whole: number): number => (whole > 0 ? (part / whole) * 100 : 0)

/** 직전 기간 대비 증감 표시 */
function Delta({ now, before, inverse = false, points = false }: { now: number; before: number; inverse?: boolean; points?: boolean }) {
  if (before === 0 && now === 0) return <span className="delta flat">변동 없음</span>
  if (before === 0) return <span className="delta flat">직전 기간 기록 없음</span>
  const diff = points ? now - before : ((now - before) / before) * 100
  if (Math.abs(diff) < 0.05) return <span className="delta flat">변동 없음</span>
  const up = diff > 0
  const good = inverse ? !up : up
  return (
    <span className={`delta ${good ? 'good' : 'bad'}`}>
      {up ? '▲' : '▼'} {Math.abs(diff).toFixed(1)}
      {points ? '%p' : '%'}
      <small>직전 기간 대비</small>
    </span>
  )
}

function Tile({ label, value, children, hint }: { label: string; value: string; children?: React.ReactNode; hint?: string }) {
  return (
    <div className="tile" title={hint}>
      <span>{label}</span>
      <strong>{value}</strong>
      {children}
    </div>
  )
}

function Card({ title, note, children, wide = false }: { title: string; note?: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section className={wide ? 'card wide' : 'card'}>
      <header>
        <h3>{title}</h3>
        {note && <p>{note}</p>}
      </header>
      {children}
    </section>
  )
}

const toBars = (rows: KpiRow[], name: (key: string) => string): BarRow[] =>
  rows.map((row) => ({ name: name(row.key), value: row.value, hint: row.key }))

export function Kpi({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [to, setTo] = useState(todayKst())
  const [from, setFrom] = useState(addDays(todayKst(), -29))
  const [data, setData] = useState<KpiResponse | null>(null)
  const [error, setError] = useState('')
  const [loadedKey, setLoadedKey] = useState('')
  const [metric, setMetric] = useState<Metric>('visitors')
  const [reload, setReload] = useState(0)
  const requestKey = `${from}|${to}|${reload}`
  const loading = loadedKey !== requestKey

  useEffect(() => {
    let cancelled = false
    api<KpiResponse>(`/api/admin/kpi?from=${from}&to=${to}`)
      .then((res) => {
        if (cancelled) return
        setData(res)
        setError('')
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (err instanceof ApiError && err.status === 401) onUnauthorized()
        else setError('통계를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')
      })
      .finally(() => {
        if (!cancelled) setLoadedKey(requestKey)
      })
    return () => {
      cancelled = true
    }
  }, [from, to, requestKey, onUnauthorized])

  const activePreset = PRESETS.find((p) => to === todayKst() && from === addDays(to, -(p.days - 1)))?.id

  function pick(days: number) {
    const end = todayKst()
    setTo(end)
    setFrom(addDays(end, -(days - 1)))
  }

  const trend = useMemo(
    () =>
      (data?.daily ?? []).map((row) => ({
        label: shortDay(row.day),
        title: longDay(row.day),
        value: row[metric],
      })),
    [data, metric],
  )
  const leadTrend = useMemo(
    () => (data?.daily ?? []).map((row) => ({ label: shortDay(row.day), title: longDay(row.day), value: row.leads })),
    [data],
  )

  const t: KpiTotals | null = data?.totals ?? null
  const p: KpiTotals | null = data?.previous ?? null

  return (
    <div className="view">
      <div className="toolbar">
        <div className="seg" role="group" aria-label="조회 기간">
          {PRESETS.map((preset) => (
            <button key={preset.id} type="button" aria-pressed={activePreset === preset.id} onClick={() => pick(preset.days)}>
              {preset.label}
            </button>
          ))}
        </div>
        <label className="range">
          <span>기간</span>
          <input type="date" value={from} max={to} onChange={(e) => e.target.value && setFrom(e.target.value)} />
          <i>~</i>
          <input type="date" value={to} min={from} max={todayKst()} onChange={(e) => e.target.value && setTo(e.target.value)} />
        </label>
        <button type="button" className="ghost" onClick={() => setReload((n) => n + 1)} disabled={loading}>
          {loading ? '불러오는 중…' : '새로 고침'}
        </button>
      </div>

      {error && <p className="alert">{error}</p>}

      {data && t && p && (
        <>
          {!data.firstEventDay && (
            <p className="notice">
              아직 수집된 방문 기록이 없습니다. 이 기능이 반영된 뒤 방문이 생기면 여기에 표시됩니다. 접수 건수는
              지금도 집계됩니다.
            </p>
          )}
          {data.firstEventDay && data.firstEventDay > data.range.from && (
            <p className="notice">
              방문 통계는 {longDay(data.firstEventDay)}부터 수집했습니다. 그 이전 날짜의 방문 수치는 0으로 보입니다.
            </p>
          )}

          <div className="tiles">
            <Tile label="방문자" value={fmt(t.visitors)} hint="하루 단위 순방문자의 합계">
              <Delta now={t.visitors} before={p.visitors} />
            </Tile>
            <Tile label="방문 수" value={fmt(t.sessions)} hint="세션 수 — 30분 이상 쉬었다 오면 새 방문">
              <Delta now={t.sessions} before={p.sessions} />
            </Tile>
            <Tile label="페이지뷰" value={fmt(t.pageviews)} hint="화면을 본 횟수">
              <Delta now={t.pageviews} before={p.pageviews} />
            </Tile>
            <Tile label="방문당 페이지" value={t.sessions ? (t.pageviews / t.sessions).toFixed(2) : '–'}>
              <Delta
                now={t.sessions ? t.pageviews / t.sessions : 0}
                before={p.sessions ? p.pageviews / p.sessions : 0}
              />
            </Tile>
            <Tile label="견적 신청 접수" value={`${fmt(t.leads)}건`} hint="실제 접수된 고객 신청 건수">
              <Delta now={t.leads} before={p.leads} />
            </Tile>
            <Tile label="파트너 지원" value={`${fmt(t.partnerLeads)}건`}>
              <Delta now={t.partnerLeads} before={p.partnerLeads} />
            </Tile>
            <Tile
              label="신청 전환율"
              value={pct(t.leads + t.partnerLeads, t.sessions, 2)}
              hint="(견적 신청 + 파트너 지원) ÷ 방문 수"
            >
              <Delta
                now={rate(t.leads + t.partnerLeads, t.sessions)}
                before={rate(p.leads + p.partnerLeads, p.sessions)}
                points
              />
            </Tile>
            <Tile label="이탈률" value={pct(t.bounces, t.sessions)} hint="한 페이지만 보고 나간 방문의 비율">
              <Delta now={rate(t.bounces, t.sessions)} before={rate(p.bounces, p.sessions)} points inverse />
            </Tile>
          </div>

          <div className="grid">
            <Card
              title="일별 추이"
              note={`${longDay(data.range.from)} ~ ${longDay(data.range.to)} · ${data.range.days}일`}
              wide
            >
              <div className="seg small" role="group" aria-label="지표 선택">
                {METRICS.map((m) => (
                  <button key={m.id} type="button" aria-pressed={metric === m.id} onClick={() => setMetric(m.id)}>
                    {m.label}
                  </button>
                ))}
              </div>
              <LineChart points={trend} unit={METRICS.find((m) => m.id === metric)?.label ?? ''} />
              <h4>일별 접수 (견적 신청 + 파트너 지원)</h4>
              <ColumnChart points={leadTrend} unit="접수" />
              <details className="tableToggle">
                <summary>표로 보기</summary>
                <div className="scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>날짜</th>
                        <th>방문자</th>
                        <th>방문 수</th>
                        <th>페이지뷰</th>
                        <th>접수</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[...data.daily].reverse().map((row) => (
                        <tr key={row.day}>
                          <th>{longDay(row.day)}</th>
                          <td>{fmt(row.visitors)}</td>
                          <td>{fmt(row.sessions)}</td>
                          <td>{fmt(row.pageviews)}</td>
                          <td>{fmt(row.leads)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </Card>

            <Card title="신청까지의 흐름" note="방문한 사람이 어느 단계에서 빠지는지 봅니다 (방문 수 기준)" wide>
              <Funnel totals={t} />
            </Card>

            <Card title="많이 본 페이지" note="페이지뷰 순">
              <BarList
                unit="회"
                rows={data.pages.slice(0, 12).map((row) => ({
                  name: pageName(row.path),
                  value: row.views,
                  note: `방문 ${fmt(row.sessions)}`,
                  hint: row.path,
                }))}
              />
            </Card>
            <Card title="처음 들어온 페이지" note="방문이 시작된 화면 (랜딩 페이지)">
              <BarList rows={toBars(data.landings, pageName)} unit="회" />
            </Card>

            <Card title="유입 경로" note="어디에서 들어왔는지 · 오른쪽은 접수로 이어진 비율">
              <BarList
                rows={data.channels.map((row) => ({
                  name: channelName(row.key),
                  value: row.sessions,
                  note: `접수 ${fmt(row.submits)} · ${pct(row.submits, row.sessions)}`,
                }))}
              />
            </Card>
            <Card title="검색엔진 · AI · 소셜" note="서비스별 방문 수">
              <BarList
                rows={data.engines.map((row) => ({
                  name: engineName(row.key),
                  value: row.sessions,
                  note: channelName(row.channel),
                }))}
                empty="아직 검색·AI·소셜에서 들어온 방문이 없습니다."
              />
            </Card>

            <Card title="링크를 걸어 준 사이트" note="검색·소셜이 아닌 다른 사이트에서 온 방문">
              <BarList rows={toBars(data.referrers, (key) => key)} empty="다른 사이트에서 온 방문이 없습니다." />
            </Card>
            <Card title="광고·캠페인" note="주소에 utm 값이 붙은 방문">
              <BarList
                rows={data.campaigns.map((row) => ({
                  name: [row.source, row.medium, row.campaign].filter(Boolean).join(' / '),
                  value: row.sessions,
                }))}
                empty="utm 값이 붙은 방문이 없습니다."
              />
            </Card>

            <Card title="신청 버튼을 누른 위치" note="어느 자리의 버튼이 눌렸는지">
              <BarList rows={toBars(data.ctas, placementName)} unit="회" />
            </Card>
            <Card title="콘텐츠 이용" note="질문 펼침, 범위 예시, 체크리스트 인쇄">
              <BarList rows={toBars(data.actions, actionName)} unit="회" />
            </Card>

            <Card title="기기" note="방문 수 기준">
              <BarList rows={toBars(data.devices, deviceName)} />
            </Card>
            <Card title="시간대별 페이지뷰" note="한국 시간 0~23시">
              <ColumnChart
                points={data.hours.map((row) => ({ label: row.key, title: `${row.key}시`, value: row.value }))}
                unit="시간대별 페이지뷰"
                height={170}
              />
            </Card>

            <Card title="접수 · 신청 주체" note="기간 안에 접수된 건">
              <BarList rows={toBars(data.leadBy.applicant, applicantName)} unit="건" />
            </Card>
            <Card title="접수 · 필요한 서비스" note="여러 개 선택한 경우 각각 셉니다">
              <BarList rows={toBars(data.leadBy.service, serviceName)} unit="건" />
            </Card>
            <Card title="접수 · 지역">
              <BarList rows={toBars(data.leadBy.region, (key) => key)} unit="건" />
            </Card>
            <Card title="접수 · 진행 상태">
              <BarList rows={toBars(data.leadBy.status, statusName)} unit="건" />
            </Card>
            <Card title="접수 · 신청 버튼 위치" note="접수된 건이 어느 버튼에서 시작됐는지">
              <BarList rows={toBars(data.leadBy.source, placementName)} unit="건" />
            </Card>
            <Card title="접수 실패" note="제출했지만 접수되지 않은 횟수">
              <BarList rows={toBars(data.errors, errorName)} unit="회" empty="접수 실패 기록이 없습니다." />
            </Card>

            <Card title="지표 설명" wide>
              <dl className="defs">
                <div>
                  <dt>방문자</dt>
                  <dd>
                    하루 동안 같은 사람을 한 번만 센 수입니다. 쿠키를 쓰지 않고 하루마다 바뀌는 익명 값으로 구분하므로,
                    기간 합계는 날짜별 방문자를 더한 값입니다.
                  </dd>
                </div>
                <div>
                  <dt>방문 수</dt>
                  <dd>사이트에 들어와 머문 한 번의 흐름입니다. 30분 넘게 쉬었다 돌아오면 새 방문으로 셉니다.</dd>
                </div>
                <div>
                  <dt>페이지뷰</dt>
                  <dd>화면을 본 횟수입니다. 같은 페이지를 다시 열면 다시 셉니다.</dd>
                </div>
                <div>
                  <dt>견적 신청 접수</dt>
                  <dd>신청서가 실제로 저장된 건수입니다. 접수 관리 메뉴의 목록과 같은 숫자입니다.</dd>
                </div>
                <div>
                  <dt>신청 전환율</dt>
                  <dd>방문 수 가운데 접수(견적 신청 + 파트너 지원)로 이어진 비율입니다.</dd>
                </div>
                <div>
                  <dt>이탈률</dt>
                  <dd>한 페이지만 보고 나간 방문의 비율입니다. 낮을수록 좋습니다.</dd>
                </div>
                <div>
                  <dt>유입 경로</dt>
                  <dd>
                    방문이 시작될 때의 출처입니다. 검색엔진은 검색어를 넘겨주지 않으므로, 어떤 검색어로 들어왔는지는
                    검색·노출 메뉴에 안내한 네이버 서치어드바이저와 구글 서치 콘솔에서 확인합니다.
                  </dd>
                </div>
                <div>
                  <dt>집계에서 빠지는 것</dt>
                  <dd>검색 로봇, 관리자 화면, ‘내 방문 제외’를 켠 브라우저, 광고 차단 등으로 전송이 막힌 방문.</dd>
                </div>
              </dl>
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

function Funnel({ totals }: { totals: KpiTotals }) {
  const steps = [
    { name: '방문', value: totals.sessions },
    { name: '신청 버튼 클릭', value: totals.ctaSessions },
    { name: '신청서 열기', value: totals.formSessions },
    { name: '1단계 완료', value: totals.step1 },
    { name: '2단계 완료', value: totals.step2 },
    { name: '3단계 완료', value: totals.step3 },
    { name: '접수 완료', value: totals.submitSessions },
  ]
  const top = steps[0].value
  if (top === 0) return <p className="empty">기록이 없습니다.</p>
  return (
    <ol className="funnel">
      {steps.map((step, i) => {
        const prev = i > 0 ? steps[i - 1].value : 0
        return (
          <li key={step.name}>
            <span className="name">{step.name}</span>
            <span className="track">
              <i style={{ width: `${Math.max(0.8, (step.value / top) * 100)}%` }} />
            </span>
            <span className="num">
              {fmt(step.value)}
              <small>{i === 0 ? '100%' : `전체의 ${pct(step.value, top)}`}</small>
            </span>
            <span className="drop">{i > 0 && prev > 0 ? `앞 단계의 ${pct(step.value, prev, 0)}` : ''}</span>
          </li>
        )
      })}
    </ol>
  )
}
