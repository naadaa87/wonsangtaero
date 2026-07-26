/**
 * 원상태로 라인 아이콘 세트.
 * 무드보드의 "친근하고 명확한 라인 아이콘 · 곡선과 라운드" 원칙을 따라
 * 24×24, stroke 1.7, round cap/join 으로 직접 그린 SVG입니다.
 */
export type IconName =
  | 'scope'
  | 'agree'
  | 'compare'
  | 'manage'
  | 'handover'
  | 'change'
  | 'store'
  | 'building'
  | 'branches'
  | 'split'
  | 'choice'
  | 'evidence'
  | 'approve'
  | 'document'
  | 'shield'
  | 'check'
  | 'check-circle'
  | 'chevron-right'
  | 'chevron-down'
  | 'arrow-right'
  | 'arrow-left'
  | 'plus'
  | 'close'
  | 'menu'
  | 'alert'
  | 'info'
  | 'link'

const paths: Record<IconName, React.ReactNode> = {
  // 범위 진단: 문서 + 돋보기
  scope: (
    <>
      <path d="M13.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h7" />
      <path d="M13.5 3.5V8a1.5 1.5 0 0 0 1.5 1.5h4.5L13.5 3.5Z" />
      <circle cx="16.4" cy="15.4" r="3.1" />
      <path d="m18.7 17.7 2.3 2.3" />
      <path d="M8 12.5h3.5M8 16h2.5" />
    </>
  ),
  // 범위 합의: 문서 + 양측 체크
  agree: (
    <>
      <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" />
      <path d="m8 9 1.6 1.6L12.8 7.4" />
      <path d="m8 14.6 1.6 1.6 3.2-3.2" />
      <path d="M15.5 9.8h1.8M15.5 15.4h1.8" />
    </>
  ),
  // 동일 범위 견적: 나란한 두 문서 비교
  compare: (
    <>
      <rect x="3.5" y="5" width="8" height="14" rx="2" />
      <rect x="12.5" y="5" width="8" height="14" rx="2" />
      <path d="M6 9h3M6 12h3M15 9h3M15 12h3" />
      <path d="m6.3 15.6 1 1 1.7-1.7M15.3 15.6l1 1 1.7-1.7" />
    </>
  ),
  // 시공관리: 스패너 + 체크
  manage: (
    <>
      <path d="M13.4 6.6a4 4 0 0 1 5-5l-2.6 2.6.9 2.5 2.5.9L21.8 5a4 4 0 0 1-5 5l-7.2 7.2a2.05 2.05 0 0 1-2.9-2.9l7.7-7.7Z" />
      <path d="m3.5 20.5 2-2" />
    </>
  ),
  // 완료·인수: 체크 배지
  handover: (
    <>
      <path d="M12 2.8 14 4.9l2.9-.4 1 2.8 2.7 1.1-.6 2.9 1.7 2.4-2 2.2.2 3-2.9.7-1.5 2.6-2.8-1-2.7 1.2-1.7-2.5-3-.5v-3l-2.1-2.1 1.6-2.5-.4-3 2.8-.9L9 3.2l3-.4Z" />
      <path d="m8.8 12.2 2.2 2.2 4.2-4.2" />
    </>
  ),
  // 변경: 회전 화살표 + 원화
  change: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 3.5V8h-4.5" />
      <path d="M9.3 9.5h5.4M9.3 12h5.4M10 9.5l2 4.7 2-4.7" />
    </>
  ),
  // 임차인: 매장(어닝)
  store: (
    <>
      <path d="M4 9.5 5.4 4h13.2L20 9.5" />
      <path d="M4 9.5c0 1.4 1.1 2.5 2.6 2.5s2.7-1.1 2.7-2.5c0 1.4 1.2 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1.2 2.5 2.7 2.5S20 10.9 20 9.5" />
      <path d="M5.5 12v8h13v-8" />
      <path d="M9.5 20v-4.5a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5V20" />
    </>
  ),
  // 임대인: 빌딩
  building: (
    <>
      <rect x="5" y="3.5" width="10" height="17" rx="1.5" />
      <path d="M15 9.5h3a1.5 1.5 0 0 1 1.5 1.5v9.5H15" />
      <path d="M8 7.5h1.6M10.9 7.5h1.6M8 11h1.6M10.9 11h1.6M8 14.5h1.6M10.9 14.5h1.6" />
      <path d="M9.9 20.5v-3h2.2v3" />
    </>
  ),
  // 프랜차이즈·PM: 여러 지점 연결
  branches: (
    <>
      <rect x="9" y="3" width="6" height="6" rx="1.6" />
      <rect x="3" y="15" width="6" height="6" rx="1.6" />
      <rect x="15" y="15" width="6" height="6" rx="1.6" />
      <path d="M12 9v3M12 12H6v3M12 12h6v3" />
    </>
  ),
  // 진단·시공 분리
  split: (
    <>
      <circle cx="7.5" cy="7" r="3" />
      <rect x="14" y="14" width="6.5" height="6.5" rx="1.8" />
      <path d="M12 12 9.7 9.7M12 12l2.3 2.3" />
      <path d="M4 20.5c0-2.5 1.6-4 3.5-4s3.5 1.5 3.5 4" opacity="0" />
    </>
  ),
  // 선택의 자유: 두 갈래 화살표
  choice: (
    <>
      <path d="M12 20V9.5C12 6.5 9.8 4.5 6.5 4.5H4" />
      <path d="M12 13c0-3 2.2-5 5.5-5H20" />
      <path d="M6.5 2 4 4.5 6.5 7M17.5 5.5 20 8l-2.5 2.5" />
    </>
  ),
  // 근거 기록: 카메라 문서
  evidence: (
    <>
      <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
      <path d="M8.5 7 10 4.5h4L15.5 7" />
      <circle cx="12" cy="13" r="3.2" />
    </>
  ),
  // 사전 승인: 문서 + 펜 체크
  approve: (
    <>
      <path d="M16.5 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" />
      <path d="m13 10.5 6.8-6.8a1.6 1.6 0 0 1 2.3 2.3l-6.9 6.7-3 .8.8-3Z" />
      <path d="M8 15.5h5" />
    </>
  ),
  // 문서화
  document: (
    <>
      <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5l-5-5Z" />
      <path d="M14 3.5V8a1 1 0 0 0 1 1h4" />
      <path d="M8.5 13h7M8.5 16.5h4.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8L12 3Z" />
      <path d="m9 11.8 2.1 2.1 3.9-3.9" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-10" />,
  'check-circle': (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.2 2.7 2.7 5.3-5.4" />
    </>
  ),
  'chevron-right': <path d="m9 5 7 7-7 7" />,
  'chevron-down': <path d="m5 9 7 7 7-7" />,
  'arrow-right': <path d="M4 12h16m-6-6 6 6-6 6" />,
  'arrow-left': <path d="M20 12H4m6 6-6-6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V13M12 16.4v.1" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6v.1" />
    </>
  ),
  link: (
    <>
      <path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.24 4.24 0 0 0-6-6l-1.2 1.2" />
      <path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.24 4.24 0 0 0 6 6l1.2-1.2" />
    </>
  ),
}

interface IconProps {
  name: IconName
  size?: number
  strokeWidth?: number
  className?: string
}

export function Icon({ name, size = 24, strokeWidth = 1.7, className }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}
