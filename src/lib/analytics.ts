/**
 * 방문 통계 수집 (자체 수집 · 쿠키 없음).
 *
 * - 페이지뷰와 주요 행동을 같은 사이트의 /api/track 으로 보냅니다.
 * - 이름·연락처·입력 내용·접수번호 같은 개인정보는 절대 보내지 않습니다.
 *   (이벤트별로 허용한 항목만 통과시킵니다)
 * - 세션 값은 sessionStorage 에 두므로 탭을 닫으면 사라집니다.
 * - 관리자 화면(/admin)과 "내 방문 제외"를 켠 브라우저는 수집하지 않습니다.
 */

type EventName =
  | 'apply_cta_click'
  | 'apply_start'
  | 'apply_step_complete'
  | 'apply_submit_success'
  | 'apply_submit_error'
  | 'content_action'

/** 이벤트별 허용 파라미터 */
const allowedParams: Record<EventName, string[]> = {
  apply_cta_click: ['placement'],
  apply_start: ['source'],
  apply_step_complete: ['step'],
  apply_submit_success: ['source', 'applicant_category'],
  apply_submit_error: ['error_code'],
  content_action: ['name'],
}

/** 서버에 저장되는 이벤트 종류와, 함께 남길 값 */
const wire: Record<EventName, { type: string; label: string }> = {
  apply_cta_click: { type: 'cta_click', label: 'placement' },
  apply_start: { type: 'apply_start', label: 'source' },
  apply_step_complete: { type: 'apply_step', label: 'step' },
  apply_submit_success: { type: 'apply_submit', label: 'applicant_category' },
  apply_submit_error: { type: 'apply_error', label: 'error_code' },
  content_action: { type: 'action', label: 'name' },
}

const SESSION_KEY = 'wsr-visit'
const OPT_OUT_KEY = 'wsr-no-track'
const IDLE_LIMIT_MS = 30 * 60 * 1000

interface Visit {
  id: string
  at: number
  r: string
  us: string
  um: string
  uc: string
}

declare global {
  interface Window {
    __wsrTrack?: (event: string, params: Record<string, string | number>) => void
  }
}

export const isTrackingOff = (): boolean => {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === '1'
  } catch {
    return false
  }
}

export function setTrackingOff(off: boolean) {
  try {
    if (off) localStorage.setItem(OPT_OUT_KEY, '1')
    else localStorage.removeItem(OPT_OUT_KEY)
  } catch {
    /* 저장소를 쓸 수 없는 환경은 무시 */
  }
}

function newId(): string {
  const bytes = new Uint8Array(10)
  crypto.getRandomValues(bytes)
  return [...bytes].map((b) => b.toString(36).padStart(2, '0')).join('').slice(0, 20)
}

/** 현재 방문(세션)을 가져오거나 새로 시작합니다. 새로 시작했으면 isNew 가 true 입니다. */
function currentVisit(): { visit: Visit; isNew: boolean } | null {
  try {
    const now = Date.now()
    const saved = sessionStorage.getItem(SESSION_KEY)
    if (saved) {
      const visit = JSON.parse(saved) as Visit
      if (visit.id && now - visit.at < IDLE_LIMIT_MS) {
        visit.at = now
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(visit))
        return { visit, isNew: false }
      }
    }
    // 새 방문: 어디에서 왔는지는 이 시점에 한 번만 기록합니다
    const query = new URLSearchParams(location.search)
    let refHost = ''
    try {
      // 쉬었다 돌아온 경우(saved 있음)의 referrer 는 이전 방문의 것이므로 쓰지 않습니다
      if (!saved && document.referrer) refHost = new URL(document.referrer).hostname
    } catch {
      /* 잘못된 referrer 는 무시 */
    }
    const visit: Visit = {
      id: newId(),
      at: now,
      r: refHost,
      us: (query.get('utm_source') ?? '').slice(0, 60),
      um: (query.get('utm_medium') ?? '').slice(0, 60),
      uc: (query.get('utm_campaign') ?? '').slice(0, 80),
    }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(visit))
    return { visit, isNew: true }
  } catch {
    return null
  }
}

function send(type: string, path: string, label?: string) {
  if (typeof window === 'undefined') return
  if (import.meta.env.DEV) {
    console.debug('[track]', type, path, label ?? '')
    return
  }
  if (path.startsWith('/admin') || isTrackingOff()) return
  const current = currentVisit()
  if (!current) return
  const { visit, isNew } = current
  const body = JSON.stringify({
    t: type,
    p: path,
    s: visit.id,
    e: type === 'pageview' && isNew ? 1 : 0,
    r: visit.r,
    us: visit.us,
    um: visit.um,
    uc: visit.uc,
    l: label,
  })
  try {
    void fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {})
  } catch {
    /* 통계 실패가 화면 동작에 영향을 주지 않게 무시 */
  }
}

let lastPath = ''

/** 화면이 바뀔 때마다 한 번 호출합니다 (같은 경로 연속 호출은 무시). */
export function trackPageview(path: string) {
  if (path === lastPath) return
  lastPath = path
  send('pageview', path)
}

export function track(event: EventName, params: Record<string, string | number> = {}) {
  const filtered: Record<string, string | number> = {}
  for (const key of allowedParams[event]) {
    if (key in params) filtered[key] = params[key]
  }

  if (typeof window !== 'undefined' && typeof window.__wsrTrack === 'function') {
    try {
      window.__wsrTrack(event, filtered)
    } catch {
      /* 외부 분석 도구 오류는 무시 */
    }
  }

  const { type, label } = wire[event]
  const value = filtered[label]
  send(type, typeof location === 'undefined' ? '/' : location.pathname, value === undefined ? undefined : String(value))
}
