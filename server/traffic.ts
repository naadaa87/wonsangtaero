/**
 * 유입 경로 분류 — 어디에서 왔는지(검색·AI·소셜·추천·캠페인·직접)를 나눕니다.
 * 검색어 자체는 검색엔진이 넘겨주지 않으므로 알 수 없습니다.
 * (검색어는 네이버 서치어드바이저·구글 서치 콘솔에서 확인합니다)
 */

export type Channel = 'direct' | 'search' | 'ai' | 'social' | 'referral' | 'campaign'

interface Rule {
  engine: string
  channel: Channel
  test: (host: string) => boolean
}

const has = (needle: string) => (host: string) => host === needle || host.endsWith('.' + needle)

const RULES: Rule[] = [
  // AI 답변 서비스 (검색엔진 규칙보다 먼저 확인)
  { engine: 'chatgpt', channel: 'ai', test: (h) => has('chatgpt.com')(h) || has('chat.openai.com')(h) },
  { engine: 'perplexity', channel: 'ai', test: has('perplexity.ai') },
  { engine: 'claude', channel: 'ai', test: has('claude.ai') },
  { engine: 'gemini', channel: 'ai', test: has('gemini.google.com') },
  { engine: 'copilot', channel: 'ai', test: has('copilot.microsoft.com') },
  { engine: 'wrtn', channel: 'ai', test: has('wrtn.ai') },
  { engine: 'clova', channel: 'ai', test: (h) => h.startsWith('clova') && h.endsWith('naver.com') },
  // 소셜·커뮤니티 (네이버 블로그·카페는 검색이 아니라 커뮤니티 유입)
  { engine: 'naver_blog', channel: 'social', test: (h) => /(^|\.)blog\.naver\.com$/.test(h) },
  { engine: 'naver_cafe', channel: 'social', test: (h) => /(^|\.)cafe\.naver\.com$/.test(h) },
  { engine: 'instagram', channel: 'social', test: has('instagram.com') },
  { engine: 'facebook', channel: 'social', test: has('facebook.com') },
  { engine: 'youtube', channel: 'social', test: (h) => has('youtube.com')(h) || h === 'youtu.be' },
  { engine: 'x', channel: 'social', test: (h) => has('x.com')(h) || h === 't.co' || has('twitter.com')(h) },
  { engine: 'threads', channel: 'social', test: (h) => has('threads.net')(h) || has('threads.com')(h) },
  { engine: 'kakao', channel: 'social', test: has('kakao.com') },
  { engine: 'tistory', channel: 'social', test: has('tistory.com') },
  { engine: 'band', channel: 'social', test: has('band.us') },
  { engine: 'daangn', channel: 'social', test: has('daangn.com') },
  // 검색엔진
  { engine: 'naver', channel: 'search', test: has('naver.com') },
  { engine: 'google', channel: 'search', test: (h) => /(^|\.)google\.[a-z.]{2,6}$/.test(h) },
  { engine: 'daum', channel: 'search', test: has('daum.net') },
  { engine: 'bing', channel: 'search', test: has('bing.com') },
  { engine: 'zum', channel: 'search', test: has('zum.com') },
  { engine: 'duckduckgo', channel: 'search', test: has('duckduckgo.com') },
  { engine: 'yahoo', channel: 'search', test: (h) => /(^|\.)yahoo\.(com|co\.jp)$/.test(h) },
]

export function classify(input: {
  refHost: string
  ownHost: string
  utmSource: string
  utmMedium: string
}): { channel: Channel; engine: string | null; refHost: string } {
  const refHost = input.refHost.toLowerCase().replace(/^www\./, '')
  const own = input.ownHost.toLowerCase().replace(/^www\./, '')
  const matched = refHost && refHost !== own ? RULES.find((rule) => rule.test(refHost)) : undefined

  // utm 이 붙어 있으면 광고·캠페인 유입으로 봅니다 (organic 표기는 제외)
  if (input.utmSource && !/organic/i.test(input.utmMedium)) {
    return { channel: 'campaign', engine: matched?.engine ?? null, refHost }
  }
  if (!refHost || refHost === own) return { channel: 'direct', engine: null, refHost: '' }
  if (matched) return { channel: matched.channel, engine: matched.engine, refHost }
  return { channel: 'referral', engine: null, refHost }
}

const BOT_UA =
  /bot|crawl|spider|slurp|yeti|daum|bingpreview|facebookexternalhit|kakaotalk-scrap|headless|lighthouse|pagespeed|gptbot|claudebot|perplexity|python-requests|curl|wget|axios|node-fetch|go-http/i

export const isBot = (ua: string): boolean => !ua || BOT_UA.test(ua)

export function deviceOf(ua: string): 'mobile' | 'tablet' | 'desktop' {
  if (/ipad|tablet|sm-t\d|android(?!.*mobile)/i.test(ua)) return 'tablet'
  if (/mobi|iphone|ipod|android/i.test(ua)) return 'mobile'
  return 'desktop'
}
