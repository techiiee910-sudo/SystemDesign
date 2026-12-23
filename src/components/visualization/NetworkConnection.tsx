import React from 'react'
import { motion } from 'framer-motion'
import type { ConnectionVisualState, DiagramNode } from '../../types/lesson'

interface NetworkConnectionProps {
  id: string
  from: DiagramNode
  to: DiagramNode
  label?: string
  curveOffset?: number
  state: ConnectionVisualState
  isPlaying: boolean
  speed: number
  reducedMotion?: boolean
}

export function getConnectionPath(
  from: DiagramNode,
  to: DiagramNode,
  curveOffset = 0
): { d: string; midX: number; midY: number } {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy) || 1
  const nx = -dy / len
  const ny = dx / len
  const mx = (from.x + to.x) / 2 + nx * curveOffset
  const my = (from.y + to.y) / 2 + ny * curveOffset
  return {
    d: `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`,
    midX: mx,
    midY: my,
  }
}

export const NetworkConnection: React.FC<NetworkConnectionProps> = ({
  from,
  to,
  label,
  curveOffset = 0,
  state,
  isPlaying,
  speed,
  reducedMotion,
}) => {
  if (state === 'hidden') return null

  const { d, midX, midY } = getConnectionPath(from, to, curveOffset)
  const strokeColor =
    state === 'error'
      ? 'var(--stage-line-error)'
      : state === 'active'
        ? 'var(--stage-line-active)'
        : state === 'dimmed'
          ? 'var(--stage-line-dimmed)'
          : 'var(--stage-line-idle)'

  const markerEnd =
    state === 'error'
      ? 'url(#arrow-error)'
      : state === 'active'
        ? 'url(#arrow-active)'
        : state === 'idle'
          ? 'url(#arrow-idle)'
          : undefined

  return (
    <g opacity={state === 'dimmed' ? 0.45 : 1}>
      {/* Outer conduit casing */}
      <path
        d={d}
        fill="none"
        stroke="var(--stage-conduit)"
        strokeWidth={state === 'active' || state === 'error' ? 7 : 5}
        strokeLinecap="round"
      />

      {/* Progressive line drawing via Framer Motion pathLength */}
      <motion.path
        d={d}
        fill="none"
        stroke={strokeColor}
        strokeWidth={state === 'active' || state === 'error' ? 2.8 : 1.9}
        strokeDasharray={
          state === 'dashed' ? '6 6' : state === 'active' ? '8 5' : undefined
        }
        markerEnd={markerEnd}
        initial={reducedMotion ? false : { pathLength: 0.15, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.65 / speed, ease: 'easeOut' }}
      />

      {/* Animated traveling dash stream */}
      {!reducedMotion && state === 'active' && isPlaying && (
        <motion.path
          d={d}
          fill="none"
          stroke="var(--stage-line-pulse)"
          strokeWidth="2.8"
          strokeDasharray="10 14"
          animate={{ strokeDashoffset: [0, -48] }}
          transition={{ repeat: Infinity, duration: 1.4 / speed, ease: 'linear' }}
        />
      )}

      {/* Isometric terminal joints at endpoints */}
      <circle cx={from.x} cy={from.y} r="3.5" fill={strokeColor} stroke="var(--stage-surface)" strokeWidth="1" />
      <circle cx={to.x} cy={to.y} r="3.5" fill={strokeColor} stroke="var(--stage-surface)" strokeWidth="1" />

      {/* Connection label tucked below path */}
      {label && (
        <g transform={`translate(${midX}, ${midY + 20})`}>
          <rect
            x="-34"
            y="-7.5"
            width="68"
            height="14.5"
            rx="4"
            fill="var(--stage-pill-bg)"
            fillOpacity="0.94"
            stroke="var(--stage-pill-border)"
            strokeWidth="0.8"
          />
          <text
            x="0"
            y="2"
            textAnchor="middle"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fill="var(--stage-text-muted)"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  )
}
