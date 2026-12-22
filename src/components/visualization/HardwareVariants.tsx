import React from 'react'
import type { NodeType } from '../../types/lesson'

interface HardwareVariantsProps {
  type: NodeType
  topFace: string
  leftFace: string
  rightFace: string
  copper: string
  copperLight: string
}

export const HardwareVariants: React.FC<HardwareVariantsProps> = ({
  type,
  topFace,
  leftFace,
  rightFace,
  copper,
  copperLight,
}) => {
  const outline = '#241E1B'

  switch (type) {
    case 'phone':
      return (
        <g>
          <polygon points="-18,-34 16,-18 16,25 -18,9" fill={topFace} stroke={outline} strokeWidth="1.4" />
          <polygon points="16,-18 22,-21 22,22 16,25" fill={copper} stroke={outline} strokeWidth="1.2" />
          <polygon points="-18,-34 -12,-37 22,-21 16,-18" fill={leftFace} stroke={outline} strokeWidth="1.2" />
          <polygon points="-14,-28 12,-15 12,17 -14,4" fill="#181513" />
          <line x1="-9" y1="-17" x2="7" y2="-9" stroke={copperLight} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-9" y1="-10" x2="2" y2="-4" stroke="#B6AEA5" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-1" cy="11" r="2.4" fill={copper} />
        </g>
      )

    case 'tv':
      return (
        <g>
          <polygon points="-36,-30 32,-5 32,20 -36,-5" fill={topFace} stroke={outline} strokeWidth="1.4" />
          <polygon points="32,-5 36,-7 36,18 32,20" fill={copper} stroke={outline} strokeWidth="1.1" />
          <polygon points="-31,-25 27,-4 27,15 -31,-6" fill="#181513" />
          <polygon points="-7,-11 10,-4 -7,4" fill={copperLight} />
          <polygon points="-8,10 4,14 4,24 -8,20" fill={leftFace} stroke={outline} strokeWidth="1.1" />
          <polygon points="-18,22 15,32 23,26 -10,16" fill={topFace} stroke={outline} strokeWidth="1.2" />
        </g>
      )

    case 'cache':
      return (
        <g>
          <polygon points="0,-35 31,-19 0,-3 -31,-19" fill={topFace} stroke={outline} strokeWidth="1.4" />
          <polygon points="-31,-19 0,-3 0,22 -31,6" fill={leftFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="31,-19 0,-3 0,22 31,6" fill={rightFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="-31,-2 0,14 31,-2 31,5 0,21 -31,5" fill={copper} opacity="0.92" />
          <polygon points="2,-26 -8,-18 -1,-17 -4,-9 8,-19 1,-20" fill={copper} />
        </g>
      )

    case 'queue':
    case 'worker':
      return (
        <g>
          <polygon points="-34,-15 15,-32 36,-19 -13,-2" fill={topFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="-34,-15 -13,-2 -13,19 -34,6" fill={leftFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="-13,-2 36,-19 36,2 -13,19" fill={rightFace} stroke={outline} strokeWidth="1.3" />
          <rect x="-5" y="-13" width="10" height="12" rx="2" transform="skewY(-18)" fill={copper} stroke={outline} strokeWidth="0.8" />
          <rect x="9" y="-13" width="10" height="12" rx="2" transform="skewY(-18)" fill={copperLight} stroke={outline} strokeWidth="0.8" />
          <rect x="23" y="-13" width="9" height="12" rx="2" transform="skewY(-18)" fill="#EFE4D8" stroke={outline} strokeWidth="0.8" />
        </g>
      )

    case 'cdn':
      return (
        <g>
          <circle cx="0" cy="-6" r="25" fill={topFace} stroke={outline} strokeWidth="1.4" />
          <ellipse cx="0" cy="-6" rx="25" ry="9.5" fill="none" stroke={copper} strokeWidth="1.6" />
          <ellipse cx="0" cy="-6" rx="10.5" ry="25" fill="none" stroke={copper} strokeWidth="1.6" />
          <circle cx="0" cy="-6" r="5" fill={copper} />
        </g>
      )

    case 'dns':
    case 'network':
      return (
        <g>
          <polygon points="0,-31 28,-16 28,13 0,28 -28,13 -28,-16" fill={leftFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="0,-31 28,-16 0,-1 -28,-16" fill={topFace} stroke={outline} strokeWidth="1.3" />
          <polygon points="0,-1 28,-16 28,13 0,28" fill={copper} opacity="0.85" stroke={outline} strokeWidth="1.2" />
          <circle cx="0" cy="-14" r="7" fill="none" stroke={copper} strokeWidth="2.2" />
          <line x1="5" y1="-9" x2="12" y2="-2" stroke={copper} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )

    case 'monitor':
    default:
      return (
        <g>
          <polygon points="-32,-25 32,-8 32,21 -32,4" fill={topFace} stroke={outline} strokeWidth="1.4" />
          <polygon points="-27,-20 27,-6 27,16 -27,2" fill="#181513" />
          <polyline
            points="-22,-5 -12,-5 -7,-16 0,5 7,-9 12,-2 22,-2"
            fill="none"
            stroke={copperLight}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )
  }
}
