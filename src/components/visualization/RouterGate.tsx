import React from 'react'

interface RouterGateProps {
  topFace: string
  leftFace: string
  rightFace: string
  copper: string
  accent: string
  isLoadBalancer?: boolean
}

/**
 * Multi-layered isometric gateway/router chip with cream top,
 * warm orange collar, and metallic side pins (echoing the OS center chip style).
 */
export const RouterGate: React.FC<RouterGateProps> = ({
  topFace,
  leftFace,
  rightFace,
  copper,
  accent,
  isLoadBalancer,
}) => {
  const outline = '#241E1B'

  return (
    <g>
      {/* Metallic isometric pins protruding on bottom edges */}
      <line x1="-22" y1="14" x2="-30" y2="18" stroke="#AAA39B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="-13" y1="19" x2="-21" y2="23" stroke="#AAA39B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="22" y1="14" x2="30" y2="18" stroke="#AAA39B" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="13" y1="19" x2="21" y2="23" stroke="#AAA39B" strokeWidth="2.2" strokeLinecap="round" />

      {/* Lower stone/cream base */}
      <polygon points="-34,0 0,17 0,25 -34,8" fill={leftFace} stroke={outline} strokeWidth="1.2" />
      <polygon points="34,0 0,17 0,25 34,8" fill={rightFace} stroke={outline} strokeWidth="1.2" />

      {/* Warm burnt-orange collar */}
      <polygon points="-34,-15 0,2 0,17 -34,0" fill={copper} stroke={outline} strokeWidth="1.2" />
      <polygon points="34,-15 0,2 0,17 34,0" fill="#AD8C3B" stroke={outline} strokeWidth="1.2" />

      {/* Cream top slab */}
      <polygon points="0,-32 34,-15 0,2 -34,-15" fill={topFace} stroke={outline} strokeWidth="1.4" />

      {/* Routing symbol */}
      <path
        d="M-12,-15 L12,-15 M6,-20 L12,-15 L6,-10"
        fill="none"
        stroke="#241E1B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {isLoadBalancer && (
        <>
          <circle cx="14" cy="4" r="2.4" fill={accent} />
          <circle cx="23" cy="-1" r="2.4" fill={accent} />
          <circle cx="14" cy="11" r="2.4" fill="#65B995" />
        </>
      )}
    </g>
  )
}
