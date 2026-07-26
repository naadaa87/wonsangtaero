/**
 * 원상태로 로고.
 * 무드보드의 "집 + 체크" 심볼을 참고해 코드로 다시 그린 임시 SVG 자산입니다.
 * 최종 로고 원본(SVG)이 확보되면 이 컴포넌트의 심볼만 교체합니다. (LAUNCH_CHECKLIST 참고)
 * 지시서 4.1: 이미지 캡처를 크롭해 사용하지 않습니다.
 */
interface LogoProps {
  inverse?: boolean
}

export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M16 3.2 4.4 11.6a2.6 2.6 0 0 0-1.1 2.1v11.5A3.6 3.6 0 0 0 6.9 28.8h18.2a3.6 3.6 0 0 0 3.6-3.6V13.7c0-.83-.4-1.6-1.1-2.1L16 3.2Z"
        stroke="#36B37E"
        strokeWidth="3.1"
        strokeLinejoin="round"
      />
      <path
        d="m10.4 16.6 4.3 4.3 7.2-7.2"
        stroke="#198754"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Logo({ inverse = false }: LogoProps) {
  return (
    <span className={inverse ? 'logo logo--inverse' : 'logo'}>
      <LogoMark />
      원상태로
    </span>
  )
}
