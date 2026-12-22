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
    stroke: 'var(--zone-request-stroke)',
    fill: 'var(--zone-request-fill)',
    text: 'var(--zone-request-text)',
  },
  response: {
    stroke: 'var(--zone-response-stroke)',
    fill: 'var(--zone-response-fill)',
    text: 'var(--zone-response-text)',
  },
  success: {
    stroke: 'var(--zone-success-stroke)',
    fill: 'var(--zone-success-fill)',
    text: 'var(--zone-success-text)',
  },
  error: {
    stroke: 'var(--zone-error-stroke)',
    fill: 'var(--zone-error-fill)',
    text: 'var(--zone-error-text)',
  },
  async: {
    stroke: 'var(--zone-async-stroke)',
    fill: 'var(--zone-async-fill)',
    text: 'var(--zone-async-text)',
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
              fill="var(--stage-surface)"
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
      <div className="hidden 2xl:flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-2 py-0.5">
        {SIGNAL_ORDER.map((sig) => {
          const s = SIGNAL_META[sig]
          return (
            <span key={sig} className="inline-flex items-center gap-1 text-[10px] text-[var(--text-main)]">
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.cssVar }} />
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
              className={`${idx > 0 ? 'hidden sm:flex' : 'flex'} items-center gap-1 rounded border bg-[var(--bg-card)]/95 px-1.5 py-0.5 text-[10px] whitespace-nowrap`}
              style={{ borderColor: `color-mix(in srgb, ${s.cssVar} 42%, transparent)` }}
            >
              <span className="text-[var(--text-secondary)]">{m.label}:</span>
              <span className="font-mono-code font-bold" style={{ color: s.cssVar }}>
                {m.value}
              </span>
            </div>
          )
        })}
      </div>

      {/* Concept Comparison Quick-Card Pill (ultra-wide only) */}
      {meta?.widget && (
        <div className="hidden 2xl:flex items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-2 py-0.5">
          <span className="font-mono-code text-[9.5px] font-bold uppercase text-[var(--accent-light)]">
            {meta.widget.title}:
          </span>
          <span className="font-mono-code text-[10px] text-[var(--text-main)]">
            {meta.widget.items[0]?.label}
          </span>
        </div>
      )}
    </div>
  )
}
