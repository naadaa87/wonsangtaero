/**
 * 전환 이벤트 래퍼 (지시서 9.4).
 * - 아직 맞춤 분석 도구를 연결하지 않았으므로 production에서는 no-op으로 동작합니다.
 * - 이후 도구를 붙일 때는 window.__wsrTrack 을 정의하면 됩니다.
 * - 개인정보(이름·전화·이메일·상세주소·상담내용·접수번호 전체)는 절대 보내지 않습니다.
 */

type EventName =
  | 'apply_cta_click'
  | 'apply_start'
  | 'apply_step_complete'
  | 'apply_submit_success'
  | 'apply_submit_error'

/** 이벤트별 허용 파라미터 화이트리스트 */
const allowedParams: Record<EventName, string[]> = {
  apply_cta_click: ['placement'],
  apply_start: ['source'],
  apply_step_complete: ['step'],
  apply_submit_success: ['source', 'applicant_category'],
  apply_submit_error: ['error_code'],
}

declare global {
  interface Window {
    __wsrTrack?: (event: string, params: Record<string, string | number>) => void
  }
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
      /* 분석 실패가 화면 동작에 영향을 주지 않게 무시 */
    }
  } else if (import.meta.env.DEV) {
    console.debug('[track]', event, filtered)
  }
}
