import { useCallback, useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { LogoMark } from '../components/Logo'
import { isTrackingOff, setTrackingOff } from '../lib/analytics'
import { ApiError, api } from './api'
import { Kpi } from './Kpi'
import { Leads } from './Leads'
import { Search } from './Search'
import './admin.css'

type Auth = 'checking' | 'setup' | 'login' | 'in'

const TABS = [
  { id: 'kpi', label: 'KPI' },
  { id: 'leads', label: '접수 관리' },
  { id: 'search', label: '검색·노출' },
] as const

export default function AdminPage() {
  const [auth, setAuth] = useState<Auth>('checking')
  const [params, setParams] = useSearchParams()
  const tab = TABS.find((item) => item.id === params.get('view'))?.id ?? 'kpi'
  const [excluded, setExcluded] = useState(isTrackingOff)

  useEffect(() => {
    api<{ configured: boolean; authed: boolean }>('/api/admin/me')
      .then((res) => setAuth(!res.configured ? 'setup' : res.authed ? 'in' : 'login'))
      .catch(() => setAuth('login'))
  }, [])

  const onUnauthorized = useCallback(() => setAuth('login'), [])

  async function logout() {
    await api('/api/admin/logout', { method: 'POST', body: '{}' }).catch(() => {})
    setAuth('login')
  }

  if (auth === 'checking') return <div className="adm adm-center" aria-busy="true" />
  if (auth === 'setup') return <Setup />
  if (auth === 'login') return <Login onDone={() => setAuth('in')} />

  return (
    <div className="adm">
      <header className="adm-top">
        <div className="adm-wrap">
          <Link to="/" className="adm-brand" aria-label="원상태로 홈페이지로 이동">
            <LogoMark size={30} />
            <span>
              원상태로 <b>관리자</b>
            </span>
          </Link>
          <nav aria-label="관리자 메뉴">
            {TABS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={tab === item.id ? 'page' : undefined}
                onClick={() => setParams(item.id === 'kpi' ? {} : { view: item.id })}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <button type="button" className="ghost" onClick={logout}>
            로그아웃
          </button>
        </div>
      </header>
      <main className="adm-wrap">
        {tab === 'kpi' && <Kpi onUnauthorized={onUnauthorized} />}
        {tab === 'leads' && <Leads onUnauthorized={onUnauthorized} />}
        {tab === 'search' && <Search onUnauthorized={onUnauthorized} />}
        <footer className="adm-foot">
          <label>
            <input
              type="checkbox"
              checked={excluded}
              onChange={(e) => {
                setTrackingOff(e.target.checked)
                setExcluded(e.target.checked)
              }}
            />
            이 브라우저로 홈페이지를 볼 때는 방문 통계에서 제외
          </label>
          <p>통계는 쿠키 없이 익명으로 수집하며, 접수 건의 개인정보는 이 화면에서만 볼 수 있습니다.</p>
        </footer>
      </main>
    </div>
  )
}

function Login({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!password || busy) return
    setBusy(true)
    setMessage('')
    try {
      await api('/api/admin/login', { method: 'POST', body: JSON.stringify({ password }) })
      onDone()
    } catch (err) {
      const code = err instanceof ApiError ? err.code : ''
      setMessage(
        code === 'too_many_attempts'
          ? '여러 번 틀려 잠시 잠겼습니다. 15분 뒤에 다시 시도해 주세요.'
          : code === 'wrong_password'
            ? '비밀번호가 맞지 않습니다.'
            : '로그인하지 못했습니다. 잠시 후 다시 시도해 주세요.',
      )
    } finally {
      setBusy(false)
      setPassword('')
    }
  }

  return (
    <div className="adm adm-center">
      <form className="adm-login" onSubmit={submit}>
        <LogoMark size={44} />
        <h1>원상태로 관리자</h1>
        <label>
          <span>비밀번호</span>
          <input
            type="password"
            value={password}
            autoComplete="current-password"
            autoFocus
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit" className="primary" disabled={busy || !password}>
          {busy ? '확인 중…' : '로그인'}
        </button>
        <p role="alert">{message}</p>
        <Link to="/">홈페이지로 돌아가기</Link>
      </form>
    </div>
  )
}

function Setup() {
  return (
    <div className="adm adm-center">
      <div className="adm-login setup">
        <LogoMark size={44} />
        <h1>관리자 비밀번호를 먼저 설정해 주세요</h1>
        <p>
          비밀번호는 코드에 넣지 않고 Cloudflare 에만 보관합니다. 아래 순서로 한 번만 설정하면 이 화면에 로그인
          칸이 나타납니다.
        </p>
        <ol>
          <li>Cloudflare 대시보드 → Workers 및 Pages → wonsangtaero</li>
          <li>설정 → 변수 및 비밀 → 추가</li>
          <li>
            유형 ‘비밀’, 이름 <code>ADMIN_PASSWORD</code>, 값은 8자 이상의 비밀번호
          </li>
          <li>저장한 뒤 배포 → 최근 배포에서 ‘다시 배포’</li>
        </ol>
        <Link to="/">홈페이지로 돌아가기</Link>
      </div>
    </div>
  )
}
