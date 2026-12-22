import React from 'react'
import { LESSON_VISUAL_META, getMetricsForStep } from '../data/lessonVisuals'
import type { SignalType, StepPhase } from '../types/lesson'
import { SIGNAL_META, SIGNAL_ORDER } from '../utils/signals'

interface StageSvgZonesProps {
  lessonId: string
  phase: StepPhase
}

const ZONE_TONES: Record<SignalType, { stroke: string; fill: string; text: string }> = {
  request: {
    stroke: 'rgba(246, 227, 156, 0.38)',
    fill: 'rgba(231, 200, 110, 0.055)',
    text: '#F6E39C',
  },
  response: {
    stroke: 'rgba(78, 192, 182, 0.36)',
    fill: 'rgba(78, 192, 182, 0.045)',
    text: '#6FD8CF',
  },
  success: {
    stroke: 'rgba(101, 185, 149, 0.40)',
    fill: 'rgba(101, 185, 149, 0.055)',
    text: '#87D7B5',
  },
  error: {
    stroke: 'rgba(225, 108, 102, 0.45)',
    fill: 'rgba(225, 108, 102, 0.06)',
    text: '#F4ACA8',
  },
  async: {
    stroke: 'rgba(173, 141, 240, 0.40)',
    fill: 'rgba(173, 141, 240, 0.055)',
    text: '#C8B2F7',
  },
}

/** Rendered inside the SVG behind connections and nodes */
export const StageSvgZones: React.FC<StageSvgZonesProps> = ({ lessonId, phase }) => {
  const zones = LESSON_VISUAL_META[lessonId]?.zones
  if (!zones || zones.length === 0 || phase === 'HOOK') return null

  return (
    <g>
      {zones.map((z) => {
        const style = ZONE_TONES[z.tone]
        const pillW = Math.min(z.w - 16, Math.max(88, z.title.length * 6.5 + 18))
        return (
          <g key={z.title}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx="14"
              fill={style.fill}
              stroke={style.stroke}
              strokeWidth="1.2"
              strokeDasharray="6 5"
            />
            {/* Compact Border-Mounted Title Pill (never overlaps node badges inside) */}
            <rect
              x={z.x + 10}
              y={z.y - 9}
              width={pillW}
              height="16"
              rx="5"
              fill="#171514"
              stroke={style.stroke}
              strokeWidth="0.9"
            />
            <text
              x={z.x + 19}
              y={z.y + 2}
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
              fill={style.text}
              letterSpacing="0.06em"
            >
              {z.title}
            </text>
          </g>
        )
      })}
    </g>
  )
}

interface StageHudOverlaysProps {
  lessonId: string
  phase: StepPhase
}

/** Ultra-slim single-row top HUD strip inside the stage frame */
export const StageHudOverlays: React.FC<StageHudOverlaysProps> = ({ lessonId, phase }) => {
  const meta = LESSON_VISUAL_META[lessonId]
  const metrics = getMetricsForStep(lessonId, phase)

  return (
    <div className="flex items-center justify-end gap-1.5 min-w-0">
      {/* Compact Color Dots Legend (wide screens only so top bar stays 1 sleek row) */}
      <div className="hidden 2xl:flex items-center gap-2 rounded-md border border-[#39342F] bg-[#191817]/90 px-2 py-0.5">
        {SIGNAL_ORDER.map((sig) => {
          const s = SIGNAL_META[sig]
          return (
            <span key={sig} className="inline-flex items-center gap-1 text-[10px] text-[#D7CFC7]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.hex }} />
              <span className="font-mono-code">
                {sig === 'error' ? 'Error' : sig === 'async' ? 'Async' : s.label}
              </span>
            </span>
          )
        })}
      </div>

      {/* Live Step Telemetry Chips (Compact) */}
      <div className="flex items-center justify-end gap-1">
        {metrics.map((m, idx) => {
          const s = SIGNAL_META[m.tone]
          return (
            <div
              key={m.label}
              className={`${idx > 0 ? 'hidden sm:flex' : 'flex'} items-center gap-1 rounded border bg-[#191817]/92 px-1.5 py-0.5 text-[10px] whitespace-nowrap`}
              style={{ borderColor: `${s.hex}55` }}
            >
              <span className="text-[#AAA39B]">{m.label}:</span>
              <span className="font-mono-code font-bold" style={{ color: s.hex }}>
                {m.value}
              </span>
            </div>
          )
        })}
      </div>

      {/* Concept Comparison Quick-Card Pill (ultra-wide only) */}
      {meta?.widget && (
        <div className="hidden 2xl:flex items-center gap-1.5 rounded border border-[#39342F] bg-[#191817]/92 px-2 py-0.5">
          <span className="font-mono-code text-[9.5px] font-bold uppercase text-[#F6E39C]">
            {meta.widget.title}:
          </span>
          <span className="font-mono-code text-[10px] text-[#D7CFC7]">
            {meta.widget.items[0]?.label}
          </span>
        </div>
      )}
    </div>
  )
}
