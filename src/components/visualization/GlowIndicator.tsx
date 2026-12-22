import React from 'react'
import { motion } from 'framer-motion'
import type { NodeVisualState } from '../../types/lesson'

interface GlowIndicatorProps {
  state: NodeVisualState
  accentColor: string
  glowColor: string
  reducedMotion?: boolean
}

export const GlowIndicator: React.FC<GlowIndicatorProps> = ({
  state,
  accentColor,
  glowColor,
  reducedMotion,
}) => {
  const isPulsing =
    !reducedMotion &&
    (state === 'active' ||
      state === 'processing' ||
      state === 'success' ||
      state === 'error' ||
      state === 'async')

  return (
    <g>
      {/* Soft isometric ground shadow */}
      <ellipse
        cx="0"
        cy="34"
        rx="60"
        ry="22"
        fill="var(--stage-shadow)"
        style={{ filter: 'blur(7px)' }}
      />

      {/* Ambient colored glow beneath active/error/success platform */}
      {glowColor !== 'transparent' && (
        <motion.ellipse
          cx="0"
          cy="24"
          rx="52"
          ry="19"
          fill={glowColor}
          style={{ filter: 'blur(9px)' }}
          animate={
            isPulsing
              ? { opacity: [0.55, 0.95, 0.55] }
              : { opacity: 0.7 }
          }
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        />
      )}

      {/* Expanding diamond pulse ring */}
      {isPulsing && (
        <motion.polygon
          points="0,-11 60,18 0,47 -60,18"
          fill="none"
          stroke={
            accentColor === '#F6E39C' || accentColor === '#E7C86E'
              ? 'var(--stage-line-active)'
              : accentColor
          }
          strokeWidth="1.5"
          initial={{ opacity: 0.55, scale: 0.96 }}
          animate={{ opacity: [0.55, 0], scale: [0.98, 1.18] }}
          transition={{ repeat: Infinity, duration: 2.1, ease: 'easeOut' }}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        />
      )}
    </g>
  )
}
