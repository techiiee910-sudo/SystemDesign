import React, { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FastForward,
  HelpCircle,
  Layers,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
  ZoomIn,
  ZoomOut,
} from 'lucide-react'
import {
  NODE_ROLE_GUIDE,
  getPredictChallenge,
  getWaterfallHops,
} from '../data/studyExtras'
import { useLabStore } from '../store/useLabStore'
import { playTone } from '../utils/soundFx'
import type {
  LanguageCode,
  LessonData,
  LessonStep,
} from '../types/lesson'
import { SIGNAL_META } from '../utils/signals'
import { IsometricNode } from './IsometricNode'
import { StageHudOverlays, StageSvgZones } from './StageVisualOverlays'
import { DataPacket } from './visualization/DataPacket'
import { NetworkConnection } from './visualization/NetworkConnection'

interface AnimationStageProps {
  lesson: LessonData
  chapterTitle: string
  step: LessonStep
  language: LanguageCode
  isPlaying: boolean
  playbackSpeed: 0.5 | 1 | 1.5 | 2
  replayNonce: number
  onTogglePlay: () => void
  onReplay: () => void
  onSpeedChange: (speed: 0.5 | 1 | 1.5 | 2) => void
}

const SPEEDS: (0.5 | 1 | 1.5 | 2)[] = [0.5, 1, 1.5, 2]

export const AnimationStage: React.FC<AnimationStageProps> = ({
  lesson,
  chapterTitle,
  step,
  language,
  isPlaying,
  playbackSpeed,
  replayNonce,
  onTogglePlay,
  onReplay,
  onSpeedChange,
}) => {
  const prefersReduced = useReducedMotion() ?? false
  const openReferenceItem = useLabStore((s) => s.openReferenceItem)
  const autoAdvance = useLabStore((s) => s.autoAdvance)
  const soundEnabled = useLabStore((s) => s.soundEnabled)
  const toggleAutoAdvance = useLabStore((s) => s.toggleAutoAdvance)
  const toggleSoundEnabled = useLabStore((s) => s.toggleSoundEnabled)
  const [toggleOn, setToggleOn] = useState<boolean>(
    step.interactiveToggle?.defaultToggled ?? true
  )
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [predictPicked, setPredictPicked] = useState<number | null>(null)
  const [predictDismissed, setPredictDismissed] = useState<boolean>(false)
  const [stageZoom, setStageZoom] = useState<number>(1)
  const [stagePan, setStagePan] = useState<{ x: number; y: number }>({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 639px)').matches : false
  )

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(max-width: 639px)')
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const stageCanvasRef = useRef<HTMLDivElement>(null)
  const zoomRef = useRef(stageZoom)
  zoomRef.current = stageZoom
  const panRef = useRef(stagePan)
  panRef.current = stagePan
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null)
  const panDragRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null)

  const clampPan = (x: number, y: number, zoom: number) => {
    const maxOffset = Math.max(0, (zoom - 1) * 165)
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, x)),
      y: Math.max(-maxOffset, Math.min(maxOffset, y)),
    }
  }

  const updateZoom = (nextZoom: number) => {
    const clamped = Math.max(1, Math.min(2.6, Number(nextZoom.toFixed(2))))
    setStageZoom(clamped)
    if (clamped <= 1.01) {
      setStagePan({ x: 0, y: 0 })
    } else {
      setStagePan((prev) => clampPan(prev.x, prev.y, clamped))
    }
  }

  useEffect(() => {
    setSelectedNodeId(null)
    setPredictPicked(null)
    setPredictDismissed(false)
    setToggleOn(step.interactiveToggle?.defaultToggled ?? true)
    setStageZoom(1)
    setStagePan({ x: 0, y: 0 })
  }, [lesson.id, step.id, step.interactiveToggle?.defaultToggled])

  // Native pinch-to-zoom + pan listener isolated solely inside the Animation Stage canvas
  useEffect(() => {
    const el = stageCanvasRef.current
    if (!el) return

    const getDist = (touches: TouchList) =>
      Math.hypot(
        touches[1].clientX - touches[0].clientX,
        touches[1].clientY - touches[0].clientY
      )

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        pinchStartRef.current = { dist: getDist(e.touches), zoom: zoomRef.current }
        panDragRef.current = null
      } else if (e.touches.length === 1 && zoomRef.current > 1.02) {
        panDragRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
          panX: panRef.current.x,
          panY: panRef.current.y,
        }
      }
    }

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 2 && pinchStartRef.current) {
        e.preventDefault()
        const ratio = getDist(e.touches) / Math.max(1, pinchStartRef.current.dist)
        updateZoom(pinchStartRef.current.zoom * ratio)
      } else if (e.touches.length === 1 && zoomRef.current > 1.02 && panDragRef.current) {
        e.preventDefault()
        const dx = e.touches[0].clientX - panDragRef.current.x
        const dy = e.touches[0].clientY - panDragRef.current.y
        setStagePan(clampPan(panDragRef.current.panX + dx, panDragRef.current.panY + dy, zoomRef.current))
      }
    }

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) pinchStartRef.current = null
      if (e.touches.length === 0) panDragRef.current = null
    }

    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd)
    el.addEventListener('touchcancel', onTouchEnd)
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchmove', onTouchMove)
      el.removeEventListener('touchend', onTouchEnd)
      el.removeEventListener('touchcancel', onTouchEnd)
    }
  }, [])

  const activeSnapshot =
    step.interactiveToggle && !toggleOn ? step.interactiveToggle.toggledState : step

  const waterfall = useMemo(
    () => getWaterfallHops(lesson, step, activeSnapshot),
    [lesson, step, activeSnapshot]
  )
  const predictChallenge = useMemo(
    () => getPredictChallenge(lesson, step),
    [lesson, step]
  )

  const nodeMap = useMemo(
    () => Object.fromEntries(lesson.nodes.map((n) => [n.id, n])),
    [lesson.nodes]
  )

  const connMap = useMemo(
    () => Object.fromEntries(lesson.connections.map((c) => [c.id, c])),
    [lesson.connections]
  )

  // Dynamic camera viewBox snugly fits visible nodes so the architecture fills the stage
  const dynamicViewBox = useMemo(() => {
    const visibleNodes = lesson.nodes.filter(
      (n) => (activeSnapshot.nodeStates?.[n.id] ?? 'idle') !== 'hidden'
    )
    if (visibleNodes.length === 0) {
      return '20 20 860 440'
    }
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    for (const n of visibleNodes) {
      if (n.x < minX) minX = n.x
      if (n.x > maxX) maxX = n.x
      if (n.y < minY) minY = n.y
      if (n.y > maxY) maxY = n.y
    }
    const isFullScene = visibleNodes.length >= lesson.nodes.length - 1
    const padX = isMobile ? (isFullScene ? 76 : 82) : isFullScene ? 105 : 130
    const padTop = isMobile ? (isFullScene ? 64 : 70) : isFullScene ? 88 : 115
    const padBottom = isMobile ? (isFullScene ? 104 : 108) : isFullScene ? 112 : 124
    let w = maxX - minX + padX * 2
    let h = maxY - minY + padTop + padBottom
    const minW = isMobile ? 390 : 510
    const minH = isMobile ? 235 : 300
    w = Math.max(w, minW)
    h = Math.max(h, minH)
    if (isMobile) {
      if (w / h > 2.0) {
        h = w / 2.0
      }
    } else if (w / h > 1.95) {
      h = w / 1.95
    } else if (w / h < 1.55) {
      w = h * 1.65
    }
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    const vx = Math.round(cx - w / 2)
    const vy = Math.round(cy - h / 2 + (padBottom - padTop) / 2)
    return `${vx} ${vy} ${Math.round(w)} ${Math.round(h)}`
  }, [lesson.nodes, activeSnapshot.nodeStates, isMobile])

  return (
    <div className="flex flex-1 flex-col min-h-0">
      {/* Mobile-First Breadcrumb + Big Topic Heading + Full Readable Description */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-3 px-3.5 pt-3 pb-2.5 sm:px-4 sm:pt-2.5 sm:pb-2">
        {/* Breadcrumb Pills (Top on Mobile, Right on Desktop) */}
        <div className="flex md:order-2 items-center gap-2 shrink-0 flex-wrap">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-secondary)] md:border-[#4EC0B6]/35 md:bg-[var(--signal-response-bg)] md:text-[var(--signal-response)] md:px-2 md:py-0.5 md:text-[11px]">
            <BookOpen className="h-3.5 w-3.5 md:h-3 md:w-3" />
            <span>Tutorials</span>
          </div>
          <span className="md:hidden text-[var(--text-muted)]">—</span>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--accent-light)] md:border-[var(--border-subtle)] md:bg-[var(--bg-card)] md:text-[var(--text-secondary)] md:px-2 md:py-0.5 md:text-[11px]">
            <Layers className="h-3.5 w-3.5 md:h-3 md:w-3 text-[var(--accent-light)]" />
            <span>{chapterTitle}</span>
          </div>
          <span className="md:hidden inline-flex items-center rounded-md border border-[#4EC0B6]/35 bg-[var(--signal-response-bg)] px-2 py-0.5 font-mono-code text-[10.5px] font-bold text-[var(--signal-response)]">
            {lesson.dayLabel}
          </span>
        </div>

        <div className="md:order-1 min-w-0 flex-1">
          <h2 className="font-display text-[22px] sm:text-xl lg:text-[22px] font-extrabold tracking-tight text-[var(--text-main)] leading-tight border-l-[3px] border-l-[var(--accent-primary)] pl-2.5 md:border-none md:pl-0">
            {lesson.topic}
          </h2>
          <p className="mt-1.5 md:mt-0.5 text-[13.5px] sm:text-[12.5px] text-[var(--text-main)]/80 md:text-[var(--text-secondary)] leading-relaxed md:leading-snug">
            {lesson.description[language]}
          </p>
        </div>
      </div>

      {/* Optional Interactive Experiment Toggle */}
      {step.interactiveToggle && (
        <div className="mx-3 sm:mx-4 mb-1.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 py-1">
          <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
            <SlidersHorizontal className="h-3 w-3 text-[var(--accent-primary)]" />
            <span>Experiment:</span>
          </div>
          <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-0.5">
            <button
              type="button"
              onClick={() => setToggleOn(false)}
              className={`rounded px-2 py-0.5 text-[10.5px] font-medium transition cursor-pointer ${!toggleOn
                ? 'bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
            >
              {step.interactiveToggle.offLabel[language]}
            </button>
            <button
              type="button"
              onClick={() => setToggleOn(true)}
              className={`rounded px-2 py-0.5 text-[10.5px] font-medium transition cursor-pointer ${toggleOn
                ? 'bg-[var(--accent-soft)] text-[var(--accent-light)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
            >
              {step.interactiveToggle.onLabel[language]}
            </button>
          </div>
        </div>
      )}

      {/* Maximized Isometric Architecture Stage with clean 4-sided card border */}
      <div className="mx-2.5 sm:mx-3.5 mb-2 flex flex-1 flex-col min-h-[285px] sm:min-h-[340px] lg:min-h-0 rounded-xl border border-[var(--border-strong)] sm:border-[var(--border-subtle)] iso-grid-bg overflow-hidden shadow-sm sm:shadow-md">
        {/* Ultra-Slim Single-Row Status Strip (Desktop/Tablet only) */}
        <div className="hidden sm:flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-2.5 py-1 sm:px-3">
          <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono-code text-[var(--text-secondary)]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${isPlaying ? 'bg-[var(--signal-success)] animate-pulse' : 'bg-[var(--text-muted)]'
                }`}
            />
            <span className="font-semibold text-[var(--text-main)]">{lesson.dayLabel}</span>
            <span className="text-[var(--text-muted)]">·</span>
            <span>Tap any node to inspect</span>
          </div>

          <StageHudOverlays lessonId={lesson.id} phase={step.phase} />
        </div>

        {/* Live Latency Waterfall Strip (Desktop/Tablet only) */}
        <div className="hidden sm:flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-panel)]/95 px-2.5 py-1 sm:px-3 text-[10px] font-mono-code">
          <div className="flex flex-1 items-center gap-1.5 min-w-0 overflow-x-auto no-scrollbar">
            <span className="inline-flex items-center gap-1 shrink-0 text-[var(--text-secondary)]">
              <Clock className="h-2.5 w-2.5 text-[var(--signal-response)]" />
              <span>Trace:</span>
            </span>
            {waterfall.hops.map((hop, idx) => {
              const color = SIGNAL_META[hop.tone].cssVar
              return (
                <React.Fragment key={`${hop.label}-${idx}`}>
                  {idx > 0 && <span className="text-[var(--text-muted)]">→</span>}
                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 bg-[var(--bg-card)] border"
                    style={{ borderColor: `color-mix(in srgb, ${color} 40%, transparent)` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
                    <span className="text-[var(--text-main)]">{hop.label}</span>
                    <span className="font-bold" style={{ color }}>
                      {hop.ms}ms
                    </span>
                  </span>
                </React.Fragment>
              )
            })}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="hidden md:inline text-[var(--text-muted)]">{waterfall.note}</span>
            <span
              className={`rounded px-1.5 py-0.5 font-bold ${waterfall.totalMs >= 500
                ? 'bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                : waterfall.totalMs <= 20
                  ? 'bg-[var(--signal-success-bg)] text-[var(--signal-success)]'
                  : 'bg-[var(--signal-request-bg)] text-[var(--signal-request)]'
                }`}
            >
              Total: {waterfall.totalMs >= 1000 ? `${(waterfall.totalMs / 1000).toFixed(1)}s` : `${waterfall.totalMs}ms`}
            </span>
          </div>
        </div>

        {/* Dedicated Unobstructed Zoomable Canvas Area */}
        <div
          ref={stageCanvasRef}
          data-stage-zoom="true"
          data-tour="stage-canvas"
          className={`relative flex-1 min-h-[235px] sm:min-h-[280px] lg:min-h-0 overflow-hidden ${stageZoom > 1.02 ? 'touch-none cursor-grab active:cursor-grabbing' : 'touch-pan-y'
            }`}
        >
          <div
            className="h-full w-full transition-transform duration-75 ease-out"
            style={{
              transform: `translate3d(${stagePan.x}px, ${stagePan.y}px, 0) scale(${stageZoom})`,
              transformOrigin: 'center center',
            }}
          >
            <svg
              key={`${lesson.id}-${step.id}-${replayNonce}-${toggleOn}`}
              viewBox={dynamicViewBox}
              preserveAspectRatio="xMidYMid meet"
              className="h-full w-full select-none"
              role="img"
              aria-label={`${lesson.topic} - ${step.title[language]}`}
            >
              <defs>
                <radialGradient id="isoCenterGlow" cx="50%" cy="48%" r="55%">
                  <stop offset="0%" style={{ stopColor: 'var(--stage-glow-inner)' }} />
                  <stop offset="100%" style={{ stopColor: 'var(--stage-glow-outer)' }} />
                </radialGradient>
                <marker
                  id="arrow-active"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--stage-line-active)" />
                </marker>
                <marker
                  id="arrow-error"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5.5"
                  markerHeight="5.5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--stage-line-error)" />
                </marker>
                <marker
                  id="arrow-idle"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--stage-line-idle)" />
                </marker>
              </defs>
              <rect x="-120" y="-120" width="1200" height="800" fill="url(#isoCenterGlow)" />

              {/* Architectural Zone Comparison Frames */}
              <StageSvgZones lessonId={lesson.id} phase={step.phase} />

              {/* Progressive Network Connections */}
              {lesson.connections.map((conn) => {
                const from = nodeMap[conn.from]
                const to = nodeMap[conn.to]
                if (!from || !to) return null
                const cState = activeSnapshot.connectionStates?.[conn.id] ?? 'idle'
                return (
                  <NetworkConnection
                    key={conn.id}
                    id={conn.id}
                    from={from}
                    to={to}
                    label={conn.label}
                    curveOffset={conn.curveOffset}
                    state={cState}
                    isPlaying={isPlaying}
                    speed={playbackSpeed}
                    reducedMotion={prefersReduced}
                  />
                )
              })}

              {/* Isometric Hardware Nodes */}
              {lesson.nodes.map((node) => {
                const state = activeSnapshot.nodeStates?.[node.id] ?? 'idle'
                const badge = activeSnapshot.nodeBadges?.[node.id]
                return (
                  <IsometricNode
                    key={node.id}
                    id={node.id}
                    label={node.label}
                    sublabel={node.sublabel}
                    type={node.type}
                    x={node.x}
                    y={node.y}
                    state={state}
                    badge={badge}
                    typedText={activeSnapshot.typedScreenTexts?.[node.id]}
                    screenText={activeSnapshot.nodeScreenTexts?.[node.id]}
                    isSelected={selectedNodeId === node.id}
                    onClick={() => setSelectedNodeId((prev) => (prev === node.id ? null : node.id))}
                    reducedMotion={prefersReduced}
                  />
                )
              })}

              {/* Moving Data Packets */}
              {(activeSnapshot.packets ?? []).map((packet) => {
                const conn = connMap[packet.connectionId]
                if (!conn) return null
                const fromNode = nodeMap[conn.from]
                const toNode = nodeMap[conn.to]
                if (!fromNode || !toNode) return null
                return (
                  <DataPacket
                    key={packet.id}
                    packet={packet}
                    conn={conn}
                    fromNode={fromNode}
                    toNode={toNode}
                    speed={playbackSpeed}
                    isPlaying={isPlaying}
                    reducedMotion={prefersReduced}
                  />
                )
              })}

              {/* Storage / Queue Saturation Gauge */}
              {step.storageGauge && nodeMap[step.storageGauge.nodeId] && (
                <g
                  transform={`translate(${nodeMap[step.storageGauge.nodeId].x - 45}, ${nodeMap[step.storageGauge.nodeId].y - 82
                    })`}
                >
                  <rect
                    x="0"
                    y="0"
                    width="90"
                    height="22"
                    rx="6"
                    fill="var(--stage-pill-bg)"
                    stroke="var(--stage-line-error)"
                    strokeWidth="1"
                  />
                  <rect
                    x="4"
                    y="13"
                    width={Math.round((82 * step.storageGauge.percent) / 100)}
                    height="5"
                    rx="2.5"
                    fill={step.storageGauge.status === 'full' ? 'var(--signal-error)' : 'var(--signal-success)'}
                  />
                  <text x="6" y="10" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="var(--stage-text-main)">
                    {step.storageGauge.label}: {step.storageGauge.percent}%
                  </text>
                </g>
              )}
            </svg>
          </div>

          {/* Rich Clickable Node Inspector ("Tap Any Hardware to Learn") */}
          {selectedNodeId && nodeMap[selectedNodeId] && (() => {
            const node = nodeMap[selectedNodeId]
            const roleInfo = NODE_ROLE_GUIDE[node.type]
            const nodeState = activeSnapshot.nodeStates?.[selectedNodeId] ?? 'idle'
            return (
              <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 rounded-xl border border-[var(--signal-response)]/45 bg-[var(--bg-card)]/96 px-3.5 py-2.5 text-xs shadow-2xl backdrop-blur-xs space-y-2 max-w-[calc(100%-20px)] sm:max-w-[285px]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-display text-[13px] font-bold text-[var(--text-main)]">
                      {node.label}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="font-mono-code text-[10px] text-[var(--signal-response)]">
                        {roleInfo?.title ?? node.sublabel ?? node.type}
                      </span>
                      <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-code text-[9.5px] uppercase text-[var(--accent-light)]">
                        {nodeState}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(null)}
                    className="rounded px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                {roleInfo && (
                  <>
                    <p className="text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
                      {roleInfo.role[language]}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-1">
                        <div className="font-mono-code text-[9px] uppercase text-[var(--text-muted)]">Latency</div>
                        <div className="font-mono-code text-[10.5px] font-semibold text-[var(--signal-success)]">
                          {roleInfo.latency}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-1">
                        <div className="font-mono-code text-[9px] uppercase text-[var(--text-muted)]">Capacity</div>
                        <div className="font-mono-code text-[10.5px] font-semibold text-[var(--accent-light)] truncate">
                          {roleInfo.throughput}
                        </div>
                      </div>
                    </div>
                    {roleInfo.refId && (
                      <button
                        type="button"
                        onClick={() => openReferenceItem(roleInfo.refId!)}
                        className="flex w-full items-center justify-center gap-1 rounded-lg border border-[var(--signal-response)]/40 bg-[var(--signal-response-bg)] px-2.5 py-1.5 font-mono-code text-[10.5px] font-semibold text-[var(--signal-response)] hover:opacity-85 transition cursor-pointer"
                      >
                        <span>Open {roleInfo.refLabel} in Reference</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    )}
                  </>
                )}
              </div>
            )
          })()}

          {/* "Predict First!" Micro-Challenge on Failure Scenario Steps */}
          {predictChallenge && !predictDismissed && (
            <div className="absolute bottom-2.5 right-2.5 left-2.5 sm:left-auto sm:bottom-3 sm:right-3 z-20 sm:w-[345px] rounded-xl border border-[var(--accent-border)] bg-[var(--bg-card)]/96 p-3 shadow-2xl backdrop-blur-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                  <HelpCircle className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  Predict First! (Active Recall)
                </span>
                <button
                  type="button"
                  onClick={() => setPredictDismissed(true)}
                  className="font-mono-code text-[10px] text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
                >
                  Skip →
                </button>
              </div>
              <div className="text-xs font-semibold text-[var(--text-main)] leading-snug">
                {predictChallenge.question[language]}
              </div>
              <div className="space-y-1">
                {predictChallenge.options[language].map((opt, idx) => {
                  const answered = predictPicked !== null
                  const isPicked = predictPicked === idx
                  const isCorrect = idx === predictChallenge.correctIndex
                  let cls =
                    'border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-main)] hover:border-[var(--accent-primary)]'
                  if (answered) {
                    if (isCorrect) cls = 'border-[var(--signal-success)]/70 bg-[var(--signal-success-bg)] text-[var(--text-main)]'
                    else if (isPicked) cls = 'border-[var(--signal-error)]/70 bg-[var(--signal-error-bg)] text-[var(--text-main)]'
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPredictPicked(idx)
                        playTone(
                          idx === predictChallenge.correctIndex ? 'success' : 'alert',
                          soundEnabled
                        )
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--signal-success)]" />}
                      {answered && isPicked && !isCorrect && <XCircle className="h-3.5 w-3.5 shrink-0 text-[var(--signal-error)]" />}
                    </button>
                  )
                })}
              </div>
              {predictPicked !== null && (
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]">
                  <p className="text-[11px] text-[var(--signal-success)] leading-snug flex-1">
                    {predictChallenge.feedback[language]}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setPredictDismissed(true)
                      onReplay()
                    }}
                    className="shrink-0 rounded-md bg-[var(--accent-primary)] px-2.5 py-1 font-mono-code text-[10px] font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] cursor-pointer"
                  >
                    Reveal ✓
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Slim Bottom Visual Action Banner + Unified Controls */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]/95 dark:bg-[#231F14]/95 px-2.5 py-2 sm:px-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.id}-${step.id}-${toggleOn}-caption`}
              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-1 items-start sm:items-center gap-2 min-w-0"
            >
              <span className="mt-0.5 sm:mt-0 inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                <Sparkles className="h-2.5 w-2.5" />
                <span>Step {step.stepNumber}</span>
              </span>
              <p className="min-w-0 text-[12px] sm:text-[12.5px] font-medium leading-snug text-[var(--text-main)]">
                {activeSnapshot.visualCaption[language]}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Unified Control Dock */}
          <div
            data-tour="stage-playback"
            className="flex items-center justify-between sm:justify-end lg:justify-between xl:justify-end gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/95 p-1 shadow-xs shrink-0"
          >
            {/* Primary Playback Controls */}
            <div className="flex items-center gap-0.5">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex h-7 items-center gap-1.5 rounded-lg bg-[#E7C86E] px-2.5 text-[11px] font-bold text-[#191817] shadow-xs hover:bg-[#F2D682] active:scale-[0.98] cursor-pointer transition"
                title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
                aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
              >
                {isPlaying ? <Pause className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current" />}
                <span className="sm:hidden lg:inline xl:hidden">{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={onReplay}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)] cursor-pointer transition"
                title="Replay (R)"
                aria-label="Replay step"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const idx = SPEEDS.indexOf(playbackSpeed)
                  onSpeedChange(SPEEDS[(idx + 1) % SPEEDS.length])
                }}
                className="h-7 rounded-lg px-2 font-mono-code text-[11px] font-bold text-[var(--accent-light)] hover:bg-[var(--bg-elevated)] cursor-pointer transition"
                title="Change playback speed"
              >
                {playbackSpeed}x
              </button>
            </div>

            <span className="hidden sm:block lg:hidden xl:block h-4 w-px bg-[var(--border-subtle)]" />

            {/* Zoom & Utility Controls */}
            <div className="flex items-center gap-0.5">
              <div className="inline-flex items-center rounded-lg bg-[var(--bg-panel)]/80 p-0.5 border border-[var(--border-subtle)]/70">
                <button
                  type="button"
                  disabled={stageZoom <= 1}
                  onClick={() => updateZoom(stageZoom - 0.3)}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
                  aria-label="Zoom out diagram"
                  title="Zoom out"
                >
                  <ZoomOut className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => updateZoom(1)}
                  className={`rounded-md px-1.5 py-0.5 font-mono-code text-[10px] font-bold transition cursor-pointer ${
                    stageZoom > 1.02
                      ? 'bg-[var(--accent-soft)] text-[var(--accent-light)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                  title="Reset zoom to 1x"
                >
                  {stageZoom.toFixed(1)}x
                </button>
                <button
                  type="button"
                  disabled={stageZoom >= 2.6}
                  onClick={() => updateZoom(stageZoom + 0.3)}
                  className="flex h-6 w-6 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition"
                  aria-label="Zoom in diagram"
                  title="Zoom in (or pinch with 2 fingers)"
                >
                  <ZoomIn className="h-3 w-3" />
                </button>
              </div>

              <span className="mx-0.5 h-4 w-px bg-[var(--border-subtle)]" />

              <button
                type="button"
                onClick={toggleAutoAdvance}
                className={`inline-flex h-7 items-center gap-1 rounded-lg px-1.5 font-mono-code text-[10px] font-semibold transition cursor-pointer ${
                  autoAdvance
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-light)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]'
                }`}
                title={autoAdvance ? 'Auto-advance steps: ON' : 'Auto-advance steps: OFF'}
                aria-label="Toggle auto-advance steps"
              >
                <FastForward className="h-3.5 w-3.5" />
                <span className="hidden md:inline lg:hidden 2xl:inline">Auto</span>
              </button>
              <button
                type="button"
                onClick={toggleSoundEnabled}
                className={`flex h-7 w-7 items-center justify-center rounded-lg transition cursor-pointer ${
                  soundEnabled
                    ? 'bg-[var(--signal-response-bg)] text-[var(--signal-response)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-main)]'
                }`}
                title={soundEnabled ? 'Sound effects: ON' : 'Sound effects: OFF'}
                aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              >
                {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
