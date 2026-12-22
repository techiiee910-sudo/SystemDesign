import React from 'react'
import { motion } from 'framer-motion'

interface ServerRackProps {
  topFace: string
  leftFace: string
  rightFace: string
  copper: string
  accent: string
  isProcessing?: boolean
  reducedMotion?: boolean
}

export const ServerRack: React.FC<ServerRackProps> = ({
  topFace,
  leftFace,
  copper,
  accent,
  isProcessing,
  reducedMotion,
}) => {
  const outline = '#241E1B'

  return (
    <g>
      {/* Cream top & front-left cabinet, warm orange right panel */}
      <polygon points="0,-42 30,-27 0,-12 -30,-27" fill={topFace} stroke={outline} strokeWidth="1.4" />
      <polygon points="-30,-27 0,-12 0,27 -30,12" fill={leftFace} stroke={outline} strokeWidth="1.3" />
      <polygon points="30,-27 0,-12 0,27 30,12" fill={copper} stroke={outline} strokeWidth="1.3" />

      {/* Top fan vent grille */}
      <ellipse cx="0" cy="-27" rx="14" ry="6.5" fill="#2A231F" opacity="0.22" />

      {/* Server Blade Slots on left face */}
      <polygon points="-25,-19 -4,-8 -4,-2 -25,-13" fill="#241E1B" opacity="0.85" />
      <polygon points="-25,-9 -4,2 -4,8 -25,-3" fill="#241E1B" opacity="0.85" />
      <polygon points="-25,1 -4,12 -4,18 -25,7" fill="#241E1B" opacity="0.85" />

      {/* Illuminated blade bars */}
      <line x1="-22" y1="-15" x2="-9" y2="-8.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <line x1="-22" y1="-5" x2="-9" y2="1.5" stroke={isProcessing ? '#65B995' : accent} strokeWidth="2" strokeLinecap="round" />
      <line x1="-22" y1="5" x2="-9" y2="11.5" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Status LEDs on right copper wall */}
      <motion.circle
        cx="11"
        cy="-13"
        r="2.8"
        fill="#F5F0EA"
        animate={reducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
        transition={{ repeat: Infinity, duration: isProcessing ? 0.8 : 1.7 }}
      />
      <circle cx="19" cy="-17" r="2.5" fill="#65B995" />
    </g>
  )
}
