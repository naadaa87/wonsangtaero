/**
 * 사이트 기본 정보 (검색·공유용).
 * 도메인을 바꾸면 Cloudflare Pages 환경 변수 VITE_SITE_URL 만 바꾸면 됩니다.
 * canonical · sitemap · robots · 구조화 데이터가 모두 이 값을 씁니다.
 */
const env = import.meta.env

export const SITE_URL = String(env.VITE_SITE_URL || 'https://wonsangtaero.pages.dev').replace(/\/+$/, '')
export const SITE_NAME = '원상태로'
export const SITE_TAGLINE = '상가·사무실 철거·원상복구 전문 플랫폼'
export const SITE_DESCRIPTION =
  '상가·사무실 원상복구와 인테리어 철거, 간판·폐기물 처리까지. 현장을 확인해 범위확인서를 먼저 만들고 시공팀 배정부터 완료 검수·정산까지 관리합니다.'
export const DEFAULT_IMAGE = '/brand/wst/share.jpg'
export const LOGO_IMAGE = '/apple-touch-icon.png'

/** 검색엔진 소유 확인 값 (네이버 서치어드바이저 · 구글 서치 콘솔). 없으면 태그를 넣지 않습니다. */
export const NAVER_VERIFICATION = String(env.VITE_NAVER_SITE_VERIFICATION || '')
export const GOOGLE_VERIFICATION = String(env.VITE_GOOGLE_SITE_VERIFICATION || '')

export const absoluteUrl = (path: string): string => SITE_URL + (path === '/' ? '/' : path)
