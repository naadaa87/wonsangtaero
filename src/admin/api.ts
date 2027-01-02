/** 관리자 API 호출 도우미 */

export class ApiError extends Error {
  status: number
  code: string
  constructor(status: number, code: string) {
    super(code)
    this.status = status
    this.code = code
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    credentials: 'same-origin',
    headers: init?.body ? { 'Content-Type': 'application/json' } : undefined,
  })
  let data: unknown = null
  try {
    data = await res.json()
  } catch {
    /* 본문이 없는 응답 */
  }
  if (!res.ok) {
    const code =
      data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
        ? data.error
        : `http_${res.status}`
    throw new ApiError(res.status, code)
  }
  return data as T
}

export const fmt = (value: number): string => value.toLocaleString('ko-KR')

export const pct = (part: number, whole: number, digits = 1): string =>
  whole > 0 ? `${((part / whole) * 100).toFixed(digits)}%` : '–'

/** 한국 시간 기준 오늘 (YYYY-MM-DD) */
export const todayKst = (): string => new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10)

export function addDays(day: string, delta: number): string {
  const date = new Date(`${day}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + delta)
  return date.toISOString().slice(0, 10)
}

export const shortDay = (day: string): string => `${Number(day.slice(5, 7))}/${Number(day.slice(8, 10))}`

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
export const longDay = (day: string): string =>
  `${Number(day.slice(5, 7))}월 ${Number(day.slice(8, 10))}일 (${WEEKDAYS[new Date(`${day}T00:00:00Z`).getUTCDay()]})`

export const kstDateTime = (iso: string): string => {
  const time = Date.parse(iso)
  if (Number.isNaN(time)) return iso
  return new Date(time + 9 * 3_600_000).toISOString().slice(0, 16).replace('T', ' ')
}

export const phoneDashed = (digits: string): string =>
  digits.length === 11
    ? `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`
    : digits.length === 10
      ? `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`
      : digits
