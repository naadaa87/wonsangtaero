import { useCallback, useEffect, useImperativeHandle, useRef } from 'react'
import { Icon } from './Icon'

/**
 * Cloudflare Turnstile 위젯.
 * - 토큰 발급/만료/오류를 부모 폼에 전달합니다.
 * - VITE_TURNSTILE_SITE_KEY 가 없으면 위젯 대신 설정 안내를 보여주고 제출을 막습니다.
 *   (가짜 통과 금지 — 지시서 5.7)
 */

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: {
          sitekey: string
          callback: (token: string) => void
          'expired-callback'?: () => void
          'error-callback'?: () => void
          theme?: 'light' | 'dark' | 'auto'
          language?: string
        },
      ) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

const SCRIPT_ID = 'cf-turnstile-script'
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

function loadScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.turnstile) return resolve()
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('turnstile script')))
      return
    }
    const script = document.createElement('script')
    script.id = SCRIPT_ID
    script.src = SCRIPT_SRC
    script.async = true
    script.defer = true
    script.addEventListener('load', () => resolve())
    script.addEventListener('error', () => reject(new Error('turnstile script')))
    document.head.appendChild(script)
  })
}

export interface TurnstileHandle {
  reset: () => void
}

interface TurnstileWidgetProps {
  ref?: React.Ref<TurnstileHandle>
  onToken: (token: string) => void
  onExpire: () => void
  onError: () => void
}

export function TurnstileWidget({ ref, onToken, onExpire, onError }: TurnstileWidgetProps) {
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)

  const onTokenRef = useRef(onToken)
  const onExpireRef = useRef(onExpire)
  const onErrorRef = useRef(onError)
  useEffect(() => {
    onTokenRef.current = onToken
    onExpireRef.current = onExpire
    onErrorRef.current = onError
  })

  useEffect(() => {
    if (!siteKey) return
    let cancelled = false

    loadScript()
      .then(() => {
        if (cancelled || !containerRef.current || !window.turnstile) return
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          language: 'ko',
          callback: (token) => onTokenRef.current(token),
          'expired-callback': () => onExpireRef.current(),
          'error-callback': () => onErrorRef.current(),
        })
      })
      .catch(() => onErrorRef.current())

    return () => {
      cancelled = true
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current)
        } catch {
          /* 이미 제거된 경우 무시 */
        }
      }
    }
  }, [siteKey])

  const reset = useCallback(() => {
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current)
    }
  }, [])

  useImperativeHandle(ref, () => ({ reset }), [reset])

  if (!siteKey) {
    return (
      <div className="note-box turnstile-warning" role="alert">
        <Icon name="alert" size={20} />
        <span>
          보안 확인(Turnstile) 설정이 완료되지 않아 접수를 진행할 수 없습니다. 운영자:
          환경변수 <code>VITE_TURNSTILE_SITE_KEY</code>를 설정해 주세요.
        </span>
      </div>
    )
  }

  return <div ref={containerRef} className="turnstile-box" aria-label="자동 입력 방지 보안 확인" />
}
