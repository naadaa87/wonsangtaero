export function LogoMark({ size = 40 }: { size?: number }) {
  return <img src="/brand/wst/symbol.svg" width={size} height={size} alt="" />
}
export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={inverse ? 'brand inverse' : 'brand'}>
      <LogoMark />
      원상태로
    </span>
  )
}
