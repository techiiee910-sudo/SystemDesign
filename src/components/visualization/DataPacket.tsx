import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import type { DiagramConnection, DiagramNode, PacketAnimation } from '../../types/lesson'
import { SIGNAL_META } from '../../utils/signals'

interface DataPacketProps {
  packet: PacketAnimation
  conn: DiagramConnection
  fromNode: DiagramNode
  toNode: DiagramNode
  speed: number
  isPlaying: boolean
  reducedMotion: boolean
}

function evalQuadBezier(
  from: DiagramNode,
  to: DiagramNode,
  curveOffset: number,
  t: number
): { x: number; y: number } {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.hypot(dx, dy) || 1
  const cx = (from.x + to.x) / 2 + (-dy / len) * curveOffset
  const cy = (from.y + to.y) / 2 + (dx / len) * curveOffset
  const inv = 1 - t
  return {
    x: inv * inv * from.x + 2 * inv * t * cx + t * t * to.x,
    y: inv * inv * from.y + 2 * inv * t * cy + t * t * to.y,
  }
}

export const DataPacket: React.FC<DataPacketProps> = ({
  packet,
  conn,
  fromNode,
  toNode,
  speed,
  isPlaying,
  reducedMotion,
}) => {
  const curve = conn.curveOffset ?? 0
  const start = packet.direction === 'forward' ? fromNode : toNode
  const end = packet.direction === 'forward' ? toNode : fromNode
  const signedCurve = packet.direction === 'forward' ? curve : -curve

  const points = useMemo(() => {
    const steps = packet.bounceBack
      ? [0, 0.25, 0.55, 0.85, 0.55, 0.25, 0]
      : packet.stopNearTarget
      ? [0, 0.25, 0.55, 0.82]
      : [0, 0.25, 0.5, 0.75, 1]
    return steps.map((t) => evalQuadBezier(start, end, signedCurve, t))
  }, [start, end, signedCurve, packet.bounceBack, packet.stopNearTarget])

  const meta = SIGNAL_META[packet.signal]
  const baseDur = (packet.durationSec ?? 1.5) / speed

  if (reducedMotion) {
    const mid = evalQuadBezier(start, end, signedCurve, 0.5)
    return (
      <g transform={`translate(${mid.x}, ${mid.y})`}>
        <circle r="6" fill={meta.cssVar} />
        <rect
          x="-38"
          y="-24"
          width="76"
          height="17"
          rx="8.5"
          fill="var(--stage-pill-bg)"
          stroke={meta.cssVar}
          strokeWidth="1"
        />
        <text
          x="0"
          y="-12"
          textAnchor="middle"
          fontSize="9.8"
          fontFamily="JetBrains Mono, monospace"
          fill={meta.cssVar}
        >
          {packet.label}
        </text>
      </g>
    )
  }

  const isReverse = packet.direction === 'reverse'
  const pillYOffset = isReverse ? 22 : -21

  return (
    <motion.g
      initial={{ x: points[0].x, y: points[0].y, opacity: 0 }}
      animate={
        isPlaying
          ? {
              x: points.map((p) => p.x),
              y: points.map((p) => p.y),
              opacity: [0, 1, 1, 1, 0.25],
            }
          : {
              x: points[Math.floor(points.length / 2)].x,
              y: points[Math.floor(points.length / 2)].y,
              opacity: 0.95,
            }
      }
      transition={{
        duration: baseDur,
        delay: (packet.delaySec ?? 0) / speed,
        repeat: isPlaying && packet.repeat !== false ? Infinity : 0,
        ease: 'easeInOut',
      }}
    >
      <circle r="14" fill={meta.cssVar} opacity="0.18" />
      <circle r="9" fill={meta.cssVar} opacity="0.34" />
      <circle r="6" fill={meta.cssVar} stroke="var(--stage-surface)" strokeWidth="1.6" />
      <g transform={`translate(0, ${pillYOffset})`}>
        <rect
          x="-46"
          y="-10.5"
          width="92"
          height="20"
          rx="10"
          fill="var(--stage-pill-bg)"
          fillOpacity="0.96"
          stroke={meta.cssVar}
          strokeWidth="1.25"
        />
        <text
          x="0"
          y="3"
          textAnchor="middle"
          fontSize="10.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fill={meta.cssVar}
        >
          {packet.bounceBack ? `${packet.label} → ${packet.bounceLabel ?? 'Err'}` : packet.label}
        </text>
      </g>
    </motion.g>
  )
}
