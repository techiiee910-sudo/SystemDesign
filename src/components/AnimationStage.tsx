import React, { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BookOpen, Box, Layers, Pause, Play, RotateCcw, SlidersHorizontal, Sparkles } from 'lucide-react'
import type {
  LanguageCode,
  LessonData,
  LessonStep,
} from '../types/lesson'
import { IsometricNode } from './IsometricNode'
import { StageHudOverlays, StageSvgZones } from './StageVisualOverlays'
import { ThreeStage } from './ThreeStage'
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
  const [toggleOn, setToggleOn] = useState<boolean>(
    step.interactiveToggle?.defaultToggled ?? true
  )
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [renderMode, setRenderMode] = useState<'isometric' | 'webgl'>('isometric')

  const activeSnapshot =
    step.interactiveToggle && !toggleOn ? step.interactiveToggle.toggledState : step

  const nodeMap = useMemo(
    () => Object.fromEntries(lesson.nodes.map((n) => [n.id, n])),
    [lesson.nodes]
  )

  const connMap = useMemo(
    () => Object.fromEntries(lesson.connections.map((c) => [c.id, c])),
    [lesson.connections]
  )

  // Dynamic camera viewBox auto-fits & zooms onto visible nodes so 2-3 node steps look large and centered!
  const dynamicViewBox = useMemo(() => {
    const visibleNodes = lesson.nodes.filter(
      (n) => (activeSnapshot.nodeStates?.[n.id] ?? 'idle') !== 'hidden'
    )
    if (visibleNodes.length === 0 || visibleNodes.length >= lesson.nodes.length - 1) {
      return '20 10 860 475'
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
    // Pad generously around nodes (labels + badges + top HUD breathing room)
    const padX = 145
    const padTop = 140
    const padBottom = 145
    let w = maxX - minX + padX * 2
    let h = maxY - minY + padTop + padBottom
    // Maintain ~16:9 aspect ratio with minimum zoom cap so single nodes aren't too stretched
    const minW = 540
    const minH = 315
    w = Math.max(w, minW)
    h = Math.max(h, minH)
    if (w / h > 1.85) {
      h = w / 1.85
    } else if (w / h < 1.55) {
      w = h * 1.65
    }
    const cx = (minX + maxX) / 2
    const cy = (minY + maxY) / 2
    const vx = Math.round(cx - w / 2)
    const vy = Math.round(cy - h / 2 - 6)
    return `${vx} ${vy} ${Math.round(w)} ${Math.round(h)}`
  }, [lesson.nodes, activeSnapshot.nodeStates])

  return (
    <div className="flex flex-1 flex-col min-h-0">
      {/* Center Top Heading + Breadcrumb Chips */}
      <div className="flex items-start justify-between gap-3 px-3 pt-2.5 pb-1.5 sm:px-4 sm:pt-3 sm:pb-2">
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex sm:hidden flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)]">
              <BookOpen className="h-3 w-3 text-[var(--accent-light)]" />
              Tutorials
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--accent-light)] dark:bg-[#292315]">
              <Layers className="h-3 w-3" />
              {chapterTitle}
            </span>
          </div>
          <h2 className="font-display text-[19px] font-bold tracking-tight text-[var(--text-main)] sm:text-2xl lg:text-[26px] leading-tight">
            {lesson.topic}
          </h2>
          <p className="mt-0.5 text-xs sm:text-[13.5px] text-[var(--text-secondary)] leading-snug max-w-2xl">
            {lesson.description[language]}
          </p>
        </div>

        {/* Top-right Breadcrumb Pills: Tutorials -> Chapter (sm+) */}
        <div className="hidden sm:flex flex-col items-end gap-1 shrink-0">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--text-main)]">
            <BookOpen className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            <span>Tutorials</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[11.5px] font-medium text-[var(--accent-light)] dark:bg-[#292315]">
            <Layers className="h-3.5 w-3.5" />
            <span>{chapterTitle}</span>
          </div>
        </div>
      </div>

      {/* Optional Interactive Experiment Toggle */}
      {step.interactiveToggle && (
        <div className="mx-3 sm:mx-4 mb-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-1.5">
          <div className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Interactive Experiment:</span>
          </div>
          <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] p-0.5">
            <button
              type="button"
              onClick={() => setToggleOn(false)}
              className={`rounded px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                !toggleOn
                  ? 'bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              {step.interactiveToggle.offLabel[language]}
            </button>
            <button
              type="button"
              onClick={() => setToggleOn(true)}
              className={`rounded px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                toggleOn
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-light)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              {step.interactiveToggle.onLabel[language]}
            </button>
          </div>
        </div>
      )}

      {/* Isometric SVG (Default) / Optional Orbit 3D Stage — Dedicated Non-Overlapping Frame */}
      <div className="mx-2.5 sm:mx-3 mb-2 flex flex-1 flex-col min-h-[275px] sm:min-h-[340px] rounded-xl border border-[var(--border-subtle)]/80 iso-grid-bg overflow-hidden">
        {/* Top Stage Control Bar (Never overlaps canvas nodes) */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)]/70 bg-[#191817]/85 px-2.5 py-2 sm:px-3">
          <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[#191817] p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setRenderMode('isometric')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                renderMode === 'isometric'
                  ? 'bg-[var(--accent-primary)] text-[#191817]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              <Layers className="h-3 w-3" />
              <span>Isometric SVG</span>
            </button>
            <button
              type="button"
              onClick={() => setRenderMode('webgl')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2 sm:px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                renderMode === 'webgl'
                  ? 'bg-[var(--accent-primary)] text-[#191817]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
              }`}
            >
              <Box className="h-3 w-3" />
              <span>3D Orbit</span>
            </button>
          </div>

          <StageHudOverlays lessonId={lesson.id} phase={step.phase} />
        </div>

        {/* Dedicated Unobstructed Canvas Area */}
        <div
          className={`relative flex-1 ${
            renderMode === 'webgl'
              ? 'min-h-[280px] sm:min-h-[320px]'
              : 'min-h-[225px] sm:min-h-[290px]'
          }`}
        >
          {renderMode === 'webgl' ? (
            <ThreeStage
              lesson={lesson}
              snapshot={activeSnapshot}
              isPlaying={isPlaying}
              playbackSpeed={playbackSpeed}
              replayNonce={replayNonce}
            />
          ) : (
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
                  <stop offset="0%" stopColor="rgba(231,200,110,0.14)" />
                  <stop offset="100%" stopColor="rgba(23,21,20,0)" />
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#F6E39C" />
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#E16C66" />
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
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#8C753A" />
                </marker>
              </defs>
              <rect x="0" y="0" width="900" height="480" fill="url(#isoCenterGlow)" />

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
                  transform={`translate(${nodeMap[step.storageGauge.nodeId].x - 45}, ${
                    nodeMap[step.storageGauge.nodeId].y - 82
                  })`}
                >
                  <rect x="0" y="0" width="90" height="22" rx="6" fill="#1C1A19" stroke="#E16C66" strokeWidth="1" />
                  <rect
                    x="4"
                    y="13"
                    width={Math.round((82 * step.storageGauge.percent) / 100)}
                    height="5"
                    rx="2.5"
                    fill={step.storageGauge.status === 'full' ? '#E16C66' : '#65B995'}
                  />
                  <text x="6" y="10" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#F5F0EA">
                    {step.storageGauge.label}: {step.storageGauge.percent}%
                  </text>
                </g>
              )}
            </svg>
          )}

          {/* Selected Node Quick Inspector */}
          {renderMode === 'isometric' && selectedNodeId && nodeMap[selectedNodeId] && (
            <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20 rounded-xl border border-[var(--accent-border)] bg-[#191817]/95 px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs shadow-xl backdrop-blur-xs space-y-1 max-w-[calc(100%-20px)] sm:max-w-[230px]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-display text-xs font-bold text-[#F5F0EA]">
                  {nodeMap[selectedNodeId].label}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  className="font-mono-code text-[10px] text-[#AAA39B] hover:text-[#F5F0EA] cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono-code text-[10px] text-[#F6E39C]">
                  {nodeMap[selectedNodeId].sublabel ?? nodeMap[selectedNodeId].type}
                </span>
                <span className="rounded bg-[#E7C86E]/18 px-1.5 py-0.5 font-mono-code text-[9.5px] uppercase text-[#F6E39C]">
                  {activeSnapshot.nodeStates?.[selectedNodeId] ?? 'idle'}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Bottom Highlighted Visual Action Banner + Playback Controls (Never overlaps canvas nodes) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--accent-primary)]/30 bg-[#231F14]/95 px-3 py-2 sm:px-3.5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lesson.id}-${step.id}-${toggleOn}-caption`}
              initial={prefersReduced ? false : { opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.2 }}
              className="flex flex-1 items-start sm:items-center gap-2 min-w-[200px] border-l-3 border-l-[var(--accent-primary)] pl-2.5"
            >
              <span className="mt-0.5 sm:mt-0 flex h-5.5 w-5.5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-md bg-[var(--accent-primary)]/20 text-[#F6E39C]">
                <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </span>
              <div className="min-w-0 leading-snug">
                <span className="mr-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#F6E39C]">
                  Step {step.stepNumber} · Action:
                </span>
                <span className="text-[12.5px] sm:text-sm font-semibold text-[#F5F0EA]">
                  {activeSnapshot.visualCaption[language]}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[#191817]/90 p-1 shrink-0 ml-auto">
            <button
              type="button"
              onClick={onTogglePlay}
              className="flex h-7 w-7 items-center justify-center rounded text-[var(--text-main)] hover:bg-[var(--bg-card)] cursor-pointer"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
            <button
              type="button"
              onClick={onReplay}
              className="flex h-7 w-7 items-center justify-center rounded text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)] cursor-pointer"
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
              className="rounded px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--accent-light)] hover:bg-[var(--bg-card)] cursor-pointer"
              title="Change playback speed"
            >
              {playbackSpeed}x
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
