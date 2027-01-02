import { useState } from 'react'
import { plans } from '../content/preparation'
import { Glyph } from './Design'
import { track } from '../lib/analytics'

function timelineDate(moveDate: string, i: number) {
  const target = new Date(moveDate + 'T12:00:00')
  const when = (offset: number) => {
    const date = new Date(target)
    date.setDate(date.getDate() - offset)
    const year = date.getFullYear() === target.getFullYear() ? '' : date.getFullYear() + '년 '
    return `${year}${date.getMonth() + 1}월 ${date.getDate()}일`
  }
  return when([90, 75, 60, 50, 35, 28, 5, 0][i]) + (i === 5 ? ' ~ ' + when(7) : '')
}

export function PreparationList({ index }: { index: number }) {
  const [moveDate, setMoveDate] = useState('')
  const [selections, setSelections] = useState<Record<number, number[]>>({})
  const selected = selections[index] ?? []
  const [title, rows] = plans[index]

  function update(next: number[]) {
    setSelections((prev) => ({ ...prev, [index]: next }))
  }

  return (
    <div id="checklist">
      <div className="checkTop">
        <h3 id={index === 3 ? 'docs-title' : undefined}>{title}</h3>
        <b aria-live="polite">
          {selected.length} / {rows.length} 완료
        </b>
      </div>
      <div className="bar">
        <i style={{ width: `${(100 * selected.length) / rows.length}%` }} />
      </div>
      {index === 0 && (
        <div className="dates">
          <label htmlFor="move">퇴거 예정일</label>
          <input
            type="date"
            id="move"
            min="2000-01-01"
            max="2100-12-31"
            onChange={(e) => setMoveDate(e.target.validity.valid ? e.target.value : '')}
            defaultValue={moveDate}
          />
          <span>예정일을 고르면 준비 날짜가 표시됩니다.</span>
        </div>
      )}
      <div className="checkRows">
        {rows.map(([key, value], i) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={selected.includes(i)}
              onChange={(e) =>
                update(e.target.checked ? [...selected, i] : selected.filter((k) => k !== i))
              }
            />
            <b>
              {key}
              {index === 0 && moveDate && <small className="day">{timelineDate(moveDate, i)}</small>}
            </b>
            <span>{value}</span>
          </label>
        ))}
      </div>
      <div className="endopts">
        <button type="button" onClick={() => update([])}>
          선택 초기화
        </button>
        <button type="button" className="print" onClick={() => {
            track('content_action', { name: 'guide_print' })
            window.print()
          }}>
          <Glyph name="print" size={17} />
          인쇄 / PDF 저장
        </button>
      </div>
    </div>
  )
}
