/**
 * 관리자 화면용 차트 (외부 라이브러리 없이 SVG 로 그립니다).
 *  - 선 그래프: 2px 선, 가리킨 지점만 점으로 표시, 세로 안내선과 말풍선
 *  - 막대 목록: 항목 이름 · 값 · 비율 막대를 한 줄로
 * 색은 한 가지(파랑)만 쓰고, 글자는 항상 본문 색을 씁니다.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { fmt } from './api'

export interface Point {
  label: string
  /** 말풍선에 보여줄 긴 이름 */
  title: string
  value: number
}

/** 차트가 놓인 칸의 실제 너비에 맞춰 그립니다 (글자 크기가 화면마다 같게). */
function useWidth(fallback = 720) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(fallback)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width)
      if (next > 0) setWidth(next)
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, width] as const
}

/** 보기 좋은 눈금 최댓값 (1·2·5 단위) */
function niceMax(max: number): number {
  if (max <= 4) return 4
  const pow = 10 ** Math.floor(Math.log10(max))
  for (const step of [1, 2, 2.5, 5, 10]) {
    if (max <= step * pow) return step * pow
  }
  return 10 * pow
}

export function LineChart({ points, unit, height = 240 }: { points: Point[]; unit: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null)
  const box = useRef<SVGSVGElement>(null)
  const gradient = useId()
  const [wrap, W] = useWidth()
  const pad = { top: 16, right: 16, bottom: 28, left: 44 }
  const innerW = W - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  const max = niceMax(Math.max(...points.map((p) => p.value), 0))
  const x = (i: number) => pad.left + (points.length <= 1 ? innerW / 2 : (i / (points.length - 1)) * innerW)
  const y = (value: number) => pad.top + innerH - (value / max) * innerH
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => max * t)
  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(3, Math.floor(innerW / 80))))

  function locate(clientX: number) {
    const rect = box.current?.getBoundingClientRect()
    if (!rect || points.length === 0) return
    const ratio = ((clientX - rect.left) / rect.width) * W
    const index = Math.round(((ratio - pad.left) / innerW) * (points.length - 1))
    setHover(Math.max(0, Math.min(points.length - 1, index)))
  }

  const active = hover === null ? null : points[hover]

  return (
    <div className="chart" ref={wrap}>
      <svg
        ref={box}
        viewBox={`0 0 ${W} ${height}`}
        role="img"
        aria-label={`일별 ${unit} 추이 그래프`}
        onPointerMove={(e) => locate(e.clientX)}
        onPointerDown={(e) => locate(e.clientX)}
        onPointerLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="var(--series)" stopOpacity="0.16" />
            <stop offset="1" stopColor="var(--series)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={pad.left} x2={W - pad.right} y1={y(tick)} y2={y(tick)} className="grid" />
            <text x={pad.left - 8} y={y(tick) + 4} textAnchor="end" className="axis">
              {fmt(Math.round(tick))}
            </text>
          </g>
        ))}
        {points.map(
          (p, i) =>
            (i % labelEvery === 0 || i === points.length - 1) &&
            // 마지막 눈금이 바로 앞 눈금과 겹치면 앞의 것을 남깁니다
            !(i === points.length - 1 && i % labelEvery !== 0 && i % labelEvery < labelEvery / 2) && (
              <text key={p.label + i} x={x(i)} y={height - 8} textAnchor="middle" className="axis">
                {p.label}
              </text>
            ),
        )}
        {points.length > 1 && (
          <path
            d={`${path} L${x(points.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`}
            fill={`url(#${gradient})`}
          />
        )}
        <path d={path} className="line" />
        {points.length === 1 && <circle cx={x(0)} cy={y(points[0].value)} r={5} className="dot" />}
        {hover !== null && active && (
          <>
            <line x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} className="cross" />
            <circle cx={x(hover)} cy={y(active.value)} r={5} className="dot" />
          </>
        )}
      </svg>
      {hover !== null && active && (
        <div
          className="tooltip"
          style={{ left: `${(x(hover) / W) * 100}%`, top: `${(y(active.value) / height) * 100}%` }}
          data-side={x(hover) > W * 0.7 ? 'left' : 'right'}
        >
          <small>{active.title}</small>
          <b>
            {fmt(active.value)}
            {unit === '페이지뷰' ? '회' : unit === '접수' ? '건' : ''}
          </b>
        </div>
      )}
    </div>
  )
}

/** 작은 세로 막대 (일별 접수 · 시간대) */
export function ColumnChart({ points, unit, height = 150 }: { points: Point[]; unit: string; height?: number }) {
  const [hover, setHover] = useState<number | null>(null)
  const [wrap, W] = useWidth()
  const pad = { top: 12, right: 16, bottom: 26, left: 44 }
  const innerW = W - pad.left - pad.right
  const innerH = height - pad.top - pad.bottom
  const max = niceMax(Math.max(...points.map((p) => p.value), 0))
  const slot = innerW / Math.max(points.length, 1)
  const barW = Math.max(2, Math.min(28, slot - 2))
  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(3, Math.floor(innerW / 64))))
  const active = hover === null ? null : points[hover]

  return (
    <div className="chart" ref={wrap}>
      <svg viewBox={`0 0 ${W} ${height}`} role="img" aria-label={`${unit} 막대 그래프`} onPointerLeave={() => setHover(null)}>
        {[0, 0.5, 1].map((t) => (
          <g key={t}>
            <line
              x1={pad.left}
              x2={W - pad.right}
              y1={pad.top + innerH * (1 - t)}
              y2={pad.top + innerH * (1 - t)}
              className="grid"
            />
            <text x={pad.left - 8} y={pad.top + innerH * (1 - t) + 4} textAnchor="end" className="axis">
              {fmt(Math.round(max * t))}
            </text>
          </g>
        ))}
        {points.map((p, i) => {
          const h = (p.value / max) * innerH
          const cx = pad.left + slot * i + slot / 2
          return (
            <g key={p.label + i} onPointerEnter={() => setHover(i)} onPointerDown={() => setHover(i)}>
              {/* 가리키기 쉽도록 칸 전체를 잡습니다 */}
              <rect x={pad.left + slot * i} y={pad.top} width={slot} height={innerH} fill="transparent" />
              {p.value > 0 && (
                <path
                  d={roundedTop(cx - barW / 2, pad.top + innerH - h, barW, h, Math.min(4, barW / 2, h))}
                  className={hover === i ? 'bar on' : 'bar'}
                />
              )}
              {i % labelEvery === 0 && (
                <text x={cx} y={height - 7} textAnchor="middle" className="axis">
                  {p.label}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      {hover !== null && active && (
        <div
          className="tooltip"
          style={{
            left: `${((pad.left + slot * hover + slot / 2) / W) * 100}%`,
            top: `${((pad.top + innerH - (active.value / max) * innerH) / height) * 100}%`,
          }}
          data-side={hover > points.length * 0.7 ? 'left' : 'right'}
        >
          <small>{active.title}</small>
          <b>{fmt(active.value)}</b>
        </div>
      )}
    </div>
  )
}

/** 위쪽 모서리만 둥근 막대 */
function roundedTop(x: number, y: number, w: number, h: number, r: number): string {
  return `M${x},${y + h} V${y + r} Q${x},${y} ${x + r},${y} H${x + w - r} Q${x + w},${y} ${x + w},${y + r} V${y + h} Z`
}

export interface BarRow {
  name: string
  value: number
  /** 값 옆에 덧붙일 설명 (예: 전환율) */
  note?: string
  hint?: string
}

/** 항목별 가로 막대 목록 */
export function BarList({ rows, unit = '', empty = '기록이 없습니다.' }: { rows: BarRow[]; unit?: string; empty?: string }) {
  const max = Math.max(...rows.map((row) => row.value), 0)
  const total = rows.reduce((sum, row) => sum + row.value, 0)
  if (rows.length === 0 || max === 0) return <p className="empty">{empty}</p>
  return (
    <ul className="bars">
      {rows.map((row) => (
        <li key={row.name} title={row.hint}>
          <span className="name">{row.name}</span>
          <span className="num">
            {fmt(row.value)}
            {unit}
            <small>{row.note ?? `${((row.value / total) * 100).toFixed(0)}%`}</small>
          </span>
          <i style={{ width: `${Math.max(1.5, (row.value / max) * 100)}%` }} />
        </li>
      ))}
    </ul>
  )
}
