import { useCallback, useEffect, useState } from 'react'
import { ADMIN_MEMO_MAX, LEAD_STATUSES, type LeadDetail, type LeadSummary } from '../../shared/adminSchema'
import {
  AREA_RANGES,
  CONCERNS,
  CONTACT_METHODS,
  MATERIALS,
  PARTNER_BIZ_TYPES,
  PARTNER_EXPERIENCES,
  PARTNER_INSURANCES,
  PARTNER_LICENSES,
  PARTNER_TEAM_SIZES,
  PARTNER_TRADES,
  SPACE_TYPES,
  STAGES,
  TIME_RANGES,
  labelOf,
  type Option,
} from '../../shared/consultationSchema'
import { ApiError, api, fmt, kstDateTime, phoneDashed } from './api'
import { applicantName, placementName, serviceName, statusName } from './labels'

interface ListResponse {
  total: number
  page: number
  pageSize: number
  items: LeadSummary[]
  statusCounts: Record<string, number>
}

const many = (options: Option[], values: unknown): string =>
  Array.isArray(values) && values.length > 0
    ? values.map((v) => labelOf(options, String(v))).join(', ')
    : '–'

export function Leads({ onUnauthorized }: { onUnauthorized: () => void }) {
  const [kind, setKind] = useState('')
  const [status, setStatus] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [q, setQ] = useState('')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [data, setData] = useState<ListResponse | null>(null)
  const [error, setError] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const [reload, setReload] = useState(0)

  const params = new URLSearchParams()
  if (kind) params.set('kind', kind)
  if (status) params.set('status', status)
  if (from && to) {
    params.set('from', from)
    params.set('to', to)
  }
  if (query) params.set('q', query)
  const filter = params.toString()

  useEffect(() => {
    let cancelled = false
    api<ListResponse>(`/api/admin/leads?${filter}&page=${page}`)
      .then((res) => {
        if (cancelled) return
        setData(res)
        setError('')
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (err instanceof ApiError && err.status === 401) onUnauthorized()
        else setError('접수 목록을 불러오지 못했습니다.')
      })
    return () => {
      cancelled = true
    }
  }, [filter, page, reload, onUnauthorized])

  const refresh = useCallback(() => setReload((n) => n + 1), [])
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1
  const allCount = data ? Object.values(data.statusCounts).reduce((a, b) => a + b, 0) : 0

  function change(setter: (value: string) => void) {
    return (value: string) => {
      setter(value)
      setPage(1)
    }
  }

  return (
    <div className="view">
      <div className="chips" role="group" aria-label="진행 상태">
        <button type="button" aria-pressed={status === ''} onClick={() => change(setStatus)('')}>
          전체 <b>{fmt(allCount)}</b>
        </button>
        {LEAD_STATUSES.map((item) => (
          <button
            key={item.value}
            type="button"
            aria-pressed={status === item.value}
            onClick={() => change(setStatus)(item.value)}
          >
            {item.label} <b>{fmt(data?.statusCounts[item.value] ?? 0)}</b>
          </button>
        ))}
      </div>

      <form
        className="toolbar"
        onSubmit={(e) => {
          e.preventDefault()
          change(setQuery)(q.trim())
        }}
      >
        <label>
          <span>구분</span>
          <select value={kind} onChange={(e) => change(setKind)(e.target.value)}>
            <option value="">전체</option>
            <option value="customer">견적 신청</option>
            <option value="partner">파트너 지원</option>
          </select>
        </label>
        <label className="range">
          <span>접수일</span>
          <input type="date" value={from} max={to || undefined} onChange={(e) => change(setFrom)(e.target.value)} />
          <i>~</i>
          <input type="date" value={to} min={from || undefined} onChange={(e) => change(setTo)(e.target.value)} />
        </label>
        <label className="search">
          <span>검색</span>
          <input
            type="search"
            value={q}
            placeholder="이름, 연락처 뒷자리, 접수번호, 지역"
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <button type="submit" className="ghost">
          찾기
        </button>
        <a className="ghost" href={`/api/admin/export?${filter}`}>
          엑셀용 파일(CSV) 받기
        </a>
      </form>

      {error && <p className="alert">{error}</p>}

      {data && (
        <>
          <p className="count">
            {fmt(data.total)}건{data.total > data.pageSize && ` · ${page} / ${pages}쪽`}
          </p>
          {data.items.length === 0 ? (
            <p className="empty box">조건에 맞는 접수 건이 없습니다.</p>
          ) : (
            <ul className="leads">
              {data.items.map((lead) => (
                <li key={lead.id}>
                  <button type="button" onClick={() => setOpenId(lead.id)}>
                    <span className={`status s-${lead.status}`}>{statusName(lead.status)}</span>
                    <span className="who">
                      <b>{lead.name}</b>
                      <small>{applicantName(lead.applicantType)}</small>
                    </span>
                    <span className="what">
                      {lead.applicantType === 'partner'
                        ? '파트너 지원'
                        : lead.serviceTypes.map(serviceName).join(', ') || '서비스 미선택'}
                    </span>
                    <span className="where">
                      {lead.sido} {lead.sigungu}
                    </span>
                    <span className="when">{kstDateTime(lead.createdAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {pages > 1 && (
            <div className="pager">
              <button type="button" className="ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>
                이전
              </button>
              <span>
                {page} / {pages}
              </span>
              <button type="button" className="ghost" disabled={page >= pages} onClick={() => setPage(page + 1)}>
                다음
              </button>
            </div>
          )}
        </>
      )}

      {openId && (
        <LeadPanel
          id={openId}
          onClose={() => setOpenId(null)}
          onSaved={refresh}
          onUnauthorized={onUnauthorized}
        />
      )}
    </div>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function LeadPanel({
  id,
  onClose,
  onSaved,
  onUnauthorized,
}: {
  id: string
  onClose: () => void
  onSaved: () => void
  onUnauthorized: () => void
}) {
  const [lead, setLead] = useState<LeadDetail | null>(null)
  const [status, setStatus] = useState('new')
  const [memo, setMemo] = useState('')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    api<{ lead: LeadDetail }>(`/api/admin/leads/${id}`)
      .then((res) => {
        if (cancelled) return
        setLead(res.lead)
        setStatus(res.lead.status)
        setMemo(res.lead.adminMemo)
      })
      .catch((err: unknown) => {
        if (cancelled) return
        if (err instanceof ApiError && err.status === 401) onUnauthorized()
        else setMessage('접수 내용을 불러오지 못했습니다.')
      })
    return () => {
      cancelled = true
    }
  }, [id, onUnauthorized])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  async function save() {
    setSaving(true)
    setMessage('')
    try {
      const res = await api<{ lead: LeadDetail }>(`/api/admin/leads/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, memo }),
      })
      setLead(res.lead)
      setMessage('저장했습니다.')
      onSaved()
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) onUnauthorized()
      else setMessage('저장하지 못했습니다. 다시 시도해 주세요.')
    } finally {
      setSaving(false)
    }
  }

  const partner = lead?.partner

  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className="panel" role="dialog" aria-modal="true" aria-label="접수 상세">
        <header>
          <div>
            <small>{id}</small>
            <h3>{lead ? lead.name : '불러오는 중…'}</h3>
          </div>
          <button type="button" className="ghost" onClick={onClose}>
            닫기
          </button>
        </header>

        {lead && (
          <>
            <div className="edit">
              <label>
                <span>진행 상태</span>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  {LEAD_STATUSES.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <span>관리 메모 (고객에게 보이지 않습니다)</span>
                <textarea
                  value={memo}
                  maxLength={ADMIN_MEMO_MAX}
                  rows={4}
                  placeholder="통화 내용, 방문 일정, 배정한 시공팀 등"
                  onChange={(e) => setMemo(e.target.value)}
                />
              </label>
              <div className="save">
                <button type="button" className="primary" onClick={save} disabled={saving}>
                  {saving ? '저장 중…' : '저장'}
                </button>
                <span role="status">{message}</span>
              </div>
            </div>

            <dl className="detail">
              <Row label="접수일시">{kstDateTime(lead.createdAt)}</Row>
              <Row label="신청 주체">{applicantName(lead.applicantType)}</Row>
              <Row label="연락처">
                <a href={`tel:${lead.phone}`}>{phoneDashed(lead.phone)}</a>
              </Row>
              {lead.email && (
                <Row label="이메일">
                  <a href={`mailto:${lead.email}`}>{lead.email}</a>
                </Row>
              )}
              <Row label="연락 방법">
                {labelOf(CONTACT_METHODS, lead.contactMethod)} · {labelOf(TIME_RANGES, lead.contactTime)}
              </Row>
              <Row label="지역">
                {lead.sido} {lead.sigungu}
              </Row>
              {lead.applicantType === 'partner' ? (
                partner && (
                  <>
                    <Row label="상호">{String(partner.company ?? '–')}</Row>
                    <Row label="공종">{many(PARTNER_TRADES, partner.trades)}</Row>
                    <Row label="팀 규모">{labelOf(PARTNER_TEAM_SIZES, String(partner.teamSize ?? ''))}</Row>
                    <Row label="사업자">{labelOf(PARTNER_BIZ_TYPES, String(partner.bizType ?? ''))}</Row>
                    <Row label="건설업 등록">{labelOf(PARTNER_LICENSES, String(partner.license ?? ''))}</Row>
                    <Row label="경력">{labelOf(PARTNER_EXPERIENCES, String(partner.experience ?? ''))}</Row>
                    <Row label="보험">{many(PARTNER_INSURANCES, partner.insurances)}</Row>
                  </>
                )
              ) : (
                <>
                  <Row label="필요한 서비스">{lead.serviceTypes.map(serviceName).join(', ') || '–'}</Row>
                  <Row label="공간">
                    {labelOf(SPACE_TYPES, lead.spaceType)} · {labelOf(AREA_RANGES, lead.areaRange)}
                  </Row>
                  <Row label="퇴거 예정일">{lead.exitDate ?? '미정'}</Row>
                  <Row label="진행 단계">{labelOf(STAGES, lead.stage)}</Row>
                  <Row label="고민">{many(CONCERNS, lead.concerns)}</Row>
                  <Row label="보유 자료">{many(MATERIALS, lead.materials)}</Row>
                </>
              )}
              <Row label="남긴 내용">{lead.note ? <span className="pre">{lead.note}</span> : '–'}</Row>
              <Row label="신청 버튼 위치">{placementName(lead.source)}</Row>
              <Row label="마케팅 수신">{lead.marketingConsent ? '동의' : '동의하지 않음'}</Row>
              <Row label="약관 버전">{lead.policyVersion}</Row>
              {lead.statusUpdatedAt && <Row label="상태 변경">{kstDateTime(lead.statusUpdatedAt)}</Row>}
            </dl>
          </>
        )}
        {!lead && message && <p className="alert">{message}</p>}
      </aside>
    </div>
  )
}
