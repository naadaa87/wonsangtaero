/**
 * 히어로 일러스트.
 * 지시서 4.2 "체크리스트·현장확인·완료검수를 담은 그린 라인 일러스트"를
 * 무드보드 톤(화이트·그린·다크그레이, 얇은 라인)으로 직접 그린 SVG입니다.
 * 브랜드 일러스트 원본이 확보되면 교체할 수 있습니다.
 */
export function HeroIllustration() {
  const ink = '#2F3437'
  const green = '#36B37E'
  const deep = '#198754'
  const tint = '#DDF1E6'
  const soft = '#F1FAF5'

  return (
    <svg
      viewBox="0 0 520 440"
      role="img"
      aria-label="계약서와 현장 사진을 바탕으로 원상복구 체크리스트를 확인하는 모습을 표현한 일러스트"
    >
      {/* 배경 블롭 */}
      <path
        d="M262 24c92-18 196 22 222 104 24 76-26 150-92 196-70 49-176 66-252 22C64 302 24 218 48 140 70 68 168 42 262 24Z"
        fill={soft}
      />
      <circle cx="78" cy="96" r="7" fill={tint} />
      <circle cx="452" cy="70" r="10" fill={tint} />
      <circle cx="486" cy="330" r="6" fill={tint} />

      {/* 뒤: 상가 공간 카드 */}
      <g>
        <rect x="46" y="118" width="230" height="232" rx="18" fill="#fff" stroke={ink} strokeWidth="2.4" />
        <rect x="46" y="118" width="230" height="46" rx="18" fill={tint} stroke={ink} strokeWidth="2.4" />
        <rect x="46" y="146" width="230" height="18" fill={tint} />
        <line x1="46" y1="164" x2="276" y2="164" stroke={ink} strokeWidth="2.4" />
        {/* 어닝 스캘럽 */}
        <path
          d="M60 164c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s15-6 15-14c0 8 7 14 15 14s14.6-6 15-14"
          fill="#fff"
          stroke={ink}
          strokeWidth="2.4"
        />
        {/* 창·문 */}
        <rect x="70" y="204" width="86" height="66" rx="8" fill={soft} stroke={ink} strokeWidth="2.2" />
        <line x1="113" y1="204" x2="113" y2="270" stroke={ink} strokeWidth="2.2" />
        <rect x="178" y="204" width="66" height="146" rx="8" fill="#fff" stroke={ink} strokeWidth="2.2" />
        <circle cx="192" cy="280" r="3.4" fill={ink} />
        {/* 바닥 보수 표시 */}
        <path d="m74 306 22 22M96 306l-22 22" stroke={green} strokeWidth="2.6" strokeLinecap="round" />
        <rect x="66" y="298" width="38" height="38" rx="8" fill="none" stroke={green} strokeWidth="2.2" strokeDasharray="5 6" />
        <path d="M124 336h34" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M124 322h24" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* 앞: 체크리스트 클립보드 */}
      <g>
        <rect x="236" y="96" width="196" height="272" rx="20" fill={green} opacity="0.16" transform="translate(12 14)" />
        <rect x="236" y="96" width="196" height="272" rx="20" fill="#fff" stroke={ink} strokeWidth="2.6" />
        <rect x="288" y="82" width="92" height="34" rx="12" fill={tint} stroke={ink} strokeWidth="2.6" />
        <rect x="318" y="72" width="32" height="18" rx="8" fill="#fff" stroke={ink} strokeWidth="2.6" />
        <rect x="256" y="136" width="156" height="30" rx="9" fill={soft} />
        <rect x="256" y="136" width="70" height="30" rx="9" fill={tint} />
        <text
          x="268"
          y="156"
          fontFamily="Pretendard Variable, Pretendard, sans-serif"
          fontSize="14.5"
          fontWeight="700"
          fill={deep}
        >
          원복 범위
        </text>

        {/* 체크 행 4개 */}
        {[184, 226, 268, 310].map((y, i) => (
          <g key={y}>
            <rect
              x="256"
              y={y - 12}
              width="24"
              height="24"
              rx="7"
              fill={i < 3 ? deep : '#fff'}
              stroke={i < 3 ? deep : ink}
              strokeWidth="2.4"
            />
            {i < 3 && (
              <path
                d={`m${261.5} ${y} 4.5 4.5 8-8`}
                stroke="#fff"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            )}
            <rect x="292" y={y - 9} width={i === 1 ? 104 : 120} height="8" rx="4" fill={i < 3 ? tint : '#E9EDF0'} />
            <rect x="292" y={y + 5} width={i === 3 ? 58 : 78} height="7" rx="3.5" fill="#EDF1F3" />
          </g>
        ))}
      </g>

      {/* 돋보기 — 현장확인 */}
      <g transform="translate(180 60)">
        <circle cx="30" cy="30" r="24" fill="#fff" stroke={ink} strokeWidth="2.8" />
        <circle cx="30" cy="30" r="24" fill={tint} opacity="0.45" />
        <path d="m48 48 16 16" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        <path d="M20 30h20M30 20v20" stroke={green} strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* 완료 배지 */}
      <g transform="translate(392 306)">
        <circle cx="42" cy="42" r="40" fill="#fff" stroke={ink} strokeWidth="2.6" />
        <circle cx="42" cy="42" r="30" fill={deep} />
        <path d="m30 43 8.5 8.5L56 34" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>

      {/* 화분 — 무드보드의 따뜻함 */}
      <g transform="translate(30 328)">
        <path d="M22 44h32l-5 26H27l-5-26Z" fill="#fff" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
        <path
          d="M38 44V22M38 30c-8-2-13-9-13-18 9 0 15 6 16 14M38 26c2-9 8-14 16-14 0 10-6 16-14 17"
          stroke={green}
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </svg>
  )
}
