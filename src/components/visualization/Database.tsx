import React from 'react'
import { motion } from 'framer-motion'

interface DatabaseProps {
  topFace: string
  leftFace: string
  copper: string
  copperLight: string
  reducedMotion?: boolean
}

export const Database: React.FC<DatabaseProps> = ({
  topFace,
  leftFace,
  copper,
  copperLight,
  reducedMotion,
}) => {
  const outline = '#241E1B'

  return (
    <g>
      {/* Bottom tier (Cream) */}
      <path d="M-28,-4 L-28,20 A28,12 0 0,0 28,20 L28,-4 Z" fill={leftFace} stroke={outline} strokeWidth="1.3" />
      <ellipse cx="0" cy="-4" rx="28" ry="12" fill={topFace} stroke={outline} strokeWidth="1.3" />

      {/* Warm orange mid band */}
      <path d="M-28,-13 L-28,-4 A28,12 0 0,0 28,-4 L28,-13 Z" fill={copper} stroke={outline} strokeWidth="1.2" />

      {/* Top tier (Cream) */}
      <path d="M-28,-25 L-28,-13 A28,12 0 0,0 28,-13 L28,-25 Z" fill={leftFace} stroke={outline} strokeWidth="1.3" />
      <ellipse cx="0" cy="-25" rx="28" ry="12" fill={topFace} stroke={outline} strokeWidth="1.4" />

      {/* Rotating storage platter ring */}
      <motion.ellipse
        cx="0"
        cy="-25"
        rx="16"
        ry="6.5"
        fill="none"
        stroke={copper}
        strokeWidth="1.8"
        strokeDasharray="7 4"
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
      />
      <circle cx="0" cy="-25" r="3" fill={copper} />

      {/* Drive activity LEDs */}
      <circle cx="-13" cy="11" r="2.2" fill={copperLight} />
      <circle cx="-13" cy="-8" r="2.2" fill="#65B995" />
    </g>
  )
}
