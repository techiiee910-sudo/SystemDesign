import React, { useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  Link2,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Zap,
} from 'lucide-react'
import type { NodeType } from '../types/lesson'
import { IsometricNode } from './IsometricNode'

interface PlaygroundNode {
  id: string
  type: NodeType
  label: string
  x: number
  y: number
}

interface PlaygroundEdge {
  id: string
  from: string
  to: string
}

const PALETTE_ITEMS: { type: NodeType; label: string; sub: string }[] = [
  { type: 'client', label: 'Client', sub: 'User Device' },
  { type: 'server', label: 'Server', sub: 'App Node' },
  { type: 'gateway', label: 'API Gateway', sub: 'Entry Router' },
  { type: 'loadbalancer', label: 'Load Balancer', sub: 'Traffic Split' },
  { type: 'database', label: 'Database', sub: 'Persistent SQL/NoSQL' },
  { type: 'cache', label: 'Redis Cache', sub: '1ms Memory' },
  { type: 'queue', label: 'Message Queue', sub: 'Async Broker' },
  { type: 'cdn', label: 'CDN', sub: 'Global Edge' },
]

const PRESETS: Record<
  string,
  { label: string; nodes: PlaygroundNode[]; edges: PlaygroundEdge[] }
> = {
  starter: {
    label: 'Cached Web API',
    nodes: [
      { id: 'pg-client', type: 'client', label: 'Client', x: 130, y: 235 },
      { id: 'pg-gw', type: 'gateway', label: 'API Gateway', x: 350, y: 235 },
      { id: 'pg-srv', type: 'server', label: 'Server', x: 565, y: 235 },
      { id: 'pg-cache', type: 'cache', label: 'Redis Cache', x: 765, y: 135 },
      { id: 'pg-db', type: 'database', label: 'Database', x: 765, y: 340 },
    ],
    edges: [
      { id: 'e1', from: 'pg-client', to: 'pg-gw' },
      { id: 'e2', from: 'pg-gw', to: 'pg-srv' },
      { id: 'e3', from: 'pg-srv', to: 'pg-cache' },
      { id: 'e4', from: 'pg-srv', to: 'pg-db' },
    ],
  },
  highscale: {
    label: 'Load Balanced + CDN',
    nodes: [
      { id: 'hs-client', type: 'client', label: 'Users', x: 115, y: 235 },
      { id: 'hs-cdn', type: 'cdn', label: 'CDN Edge', x: 310, y: 120 },
      { id: 'hs-lb', type: 'loadbalancer', label: 'Load Balancer', x: 335, y: 300 },
      { id: 'hs-s1', type: 'server', label: 'Server 1', x: 565, y: 185 },
      { id: 'hs-s2', type: 'server', label: 'Server 2', x: 565, y: 355 },
      { id: 'hs-db', type: 'database', label: 'Primary DB', x: 785, y: 270 },
    ],
    edges: [
      { id: 'he1', from: 'hs-client', to: 'hs-cdn' },
      { id: 'he2', from: 'hs-client', to: 'hs-lb' },
      { id: 'he3', from: 'hs-lb', to: 'hs-s1' },
      { id: 'he4', from: 'hs-lb', to: 'hs-s2' },
      { id: 'he5', from: 'hs-s1', to: 'hs-db' },
      { id: 'he6', from: 'hs-s2', to: 'hs-db' },
    ],
  },
  eventdriven: {
    label: 'Event Queue Pipeline',
    nodes: [
      { id: 'ev-app', type: 'phone', label: 'Order App', x: 125, y: 235 },
      { id: 'ev-gw', type: 'gateway', label: 'Order API', x: 345, y: 235 },
      { id: 'ev-q', type: 'queue', label: 'Kafka Queue', x: 565, y: 235 },
      { id: 'ev-w1', type: 'worker', label: 'Rider Worker', x: 775, y: 135 },
      { id: 'ev-db', type: 'database', label: 'Orders DB', x: 775, y: 345 },
    ],
    edges: [
      { id: 'ee1', from: 'ev-app', to: 'ev-gw' },
      { id: 'ee2', from: 'ev-gw', to: 'ev-q' },
      { id: 'ee3', from: 'ev-q', to: 'ev-w1' },
      { id: 'ee4', from: 'ev-gw', to: 'ev-db' },
    ],
  },
}

export const PlaygroundCanvas: React.FC = () => {
  const [nodes, setNodes] = useState<PlaygroundNode[]>(PRESETS.starter.nodes)
  const [edges, setEdges] = useState<PlaygroundEdge[]>(PRESETS.starter.edges)
  const [connectMode, setConnectMode] = useState(false)
  const [pendingSource, setPendingSource] = useState<string | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [failedNodeId, setFailedNodeId] = useState<string | null>(null)
  const [simRunning, setSimRunning] = useState(true)
  const [simTick, setSimTick] = useState(0)

  const svgRef = useRef<SVGSVGElement>(null)
  const draggingIdRef = useRef<string | null>(null)

  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes]
  )

  const loadPreset = (key: string) => {
    const p = PRESETS[key]
    if (!p) return
    setNodes(p.nodes)
    setEdges(p.edges)
    setSelectedNodeId(null)
    setPendingSource(null)
    setFailedNodeId(null)
    setSimRunning(true)
    setSimTick((t) => t + 1)
  }

  const addComponent = (type: NodeType, label: string) => {
    const idx = nodes.length
    const col = idx % 4
    const row = Math.floor(idx / 4) % 3
    const newNode: PlaygroundNode = {
      id: `pg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type,
      label,
      x: 150 + col * 195,
      y: 125 + row * 120,
    }
    setNodes((prev) => [...prev, newNode])
    setSelectedNodeId(newNode.id)
  }

  const removeSelected = () => {
    if (!selectedNodeId) return
    setNodes((prev) => prev.filter((n) => n.id !== selectedNodeId))
    setEdges((prev) =>
      prev.filter((e) => e.from !== selectedNodeId && e.to !== selectedNodeId)
    )
    if (failedNodeId === selectedNodeId) setFailedNodeId(null)
    setSelectedNodeId(null)
    if (pendingSource === selectedNodeId) setPendingSource(null)
  }

  const handleNodeClick = (id: string) => {
    if (connectMode) {
      if (!pendingSource) {
        setPendingSource(id)
      } else if (pendingSource === id) {
        setPendingSource(null)
      } else {
        const exists = edges.some(
          (e) =>
            (e.from === pendingSource && e.to === id) ||
            (e.from === id && e.to === pendingSource)
        )
        if (!exists) {
          setEdges((prev) => [
            ...prev,
            { id: `e-${Date.now()}`, from: pendingSource, to: id },
          ])
        }
        setPendingSource(null)
      }
      return
    }
    setSelectedNodeId((prev) => (prev === id ? null : id))
  }

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const dragId = draggingIdRef.current
    if (!dragId || !svgRef.current || connectMode) return
    const rect = svgRef.current.getBoundingClientRect()
    const x = Math.max(70, Math.min(830, ((e.clientX - rect.left) / rect.width) * 900))
    const y = Math.max(70, Math.min(400, ((e.clientY - rect.top) / rect.height) * 470))
    setNodes((prev) => prev.map((n) => (n.id === dragId ? { ...n, x: Math.round(x), y: Math.round(y) } : n)))
  }

  const toggleSimulateFailure = () => {
    if (failedNodeId) {
      setFailedNodeId(null)
      return
    }
    const candidate = selectedNodeId ?? nodes.find((n) => n.type === 'server' || n.type === 'database')?.id
    if (candidate) setFailedNodeId(candidate)
  }

  const runSimulation = () => {
    setSimRunning(true)
    setSimTick((t) => t + 1)
  }

  const resetPlayground = () => {
    loadPreset('starter')
    setConnectMode(false)
  }

  const traceSummary = useMemo(() => {
    const hasCache = nodes.some((n) => n.type === 'cache' && n.id !== failedNodeId)
    const hasLB = nodes.some((n) => n.type === 'loadbalancer' && n.id !== failedNodeId)
    const hasQueue = nodes.some((n) => n.type === 'queue' && n.id !== failedNodeId)
    const hasCDN = nodes.some((n) => n.type === 'cdn' && n.id !== failedNodeId)
    const latency = failedNodeId
      ? 480
      : Math.max(8, 140 - (hasCache ? 75 : 0) - (hasCDN ? 35 : 0) - (hasLB ? 10 : 0))
    const steps: string[] = []
    if (nodes.some((n) => n.type === 'client' || n.type === 'phone'))
      steps.push('1. Client dispatches HTTPS request')
    if (hasCDN) steps.push('2. CDN checks edge static cache')
    if (nodes.some((n) => n.type === 'gateway') || hasLB)
      steps.push('3. Gateway / LB routes request to healthy node')
    if (nodes.some((n) => n.type === 'server')) steps.push('4. Server executes business logic')
    if (hasCache) steps.push('5. Redis Cache returns hot data in ~1ms')
    if (nodes.some((n) => n.type === 'database')) steps.push('6. Database stores/queries durable state')
    if (hasQueue) steps.push('7. Message Queue offloads background tasks asynchronously')
    if (failedNodeId && nodeMap[failedNodeId]) {
      steps.push(`⚠ Fault injected on ${nodeMap[failedNodeId].label}!`)
    }
    return { latency, steps }
  }, [nodes, failedNodeId, nodeMap])

  return (
    <section className="mx-auto max-w-[1440px] px-3 py-5 sm:px-6 sm:py-8 space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div>
          <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
            SANDBOX ARCHITECTURE LAB
          </div>
          <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-3xl">
            Interactive Architecture Playground
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            Load a template or add components, drag nodes anywhere, connect links, and test live request flows or faults.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {Object.entries(PRESETS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              onClick={() => loadPreset(key)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] transition cursor-pointer"
            >
              {p.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setConnectMode((v) => !v)
              setPendingSource(null)
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
              connectMode
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-secondary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-primary)]'
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>
              {connectMode
                ? pendingSource
                  ? 'Click Target Node...'
                  : 'Connect: ON'
                : 'Connect'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSimulateFailure}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
              failedNodeId
                ? 'border-[#E16C66]/60 bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[#E16C66]/50'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            <span>{failedNodeId ? 'Heal Fault' : 'Inject Fault'}</span>
          </button>

          {selectedNodeId && (
            <button
              type="button"
              onClick={removeSelected}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E16C66]/40 bg-[var(--signal-error-bg)] px-3 py-2 text-xs font-semibold text-[var(--signal-error)] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          )}

          <button
            type="button"
            onClick={runSimulation}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            Run Flow
          </button>

          <button
            type="button"
            onClick={resetPlayground}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Component Palette */}
        <div className="lg:col-span-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-3">
          <div className="font-mono-code text-[11px] font-bold uppercase tracking-wider text-[var(--accent-secondary)]">
            Add Components
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
            {PALETTE_ITEMS.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => addComponent(item.type, item.label)}
                className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-left hover:border-[var(--accent-primary)] transition cursor-pointer"
              >
                <div>
                  <div className="text-xs font-semibold text-[var(--text-main)]">{item.label}</div>
                  <div className="font-mono-code text-[10px] text-[var(--text-muted)]">{item.sub}</div>
                </div>
                <Plus className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Canvas with Node Dragging */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-stage)] overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 sm:px-4 py-2 text-[11px] sm:text-xs">
            <span className="font-mono-code text-[var(--text-secondary)]">
              {nodes.length} Nodes · {edges.length} Links
            </span>
            <span className="font-mono-code text-[var(--accent-secondary)]">
              {connectMode ? 'Tap 2 nodes to connect' : 'Drag nodes · Tap to select'}
            </span>
          </div>

          <div className="iso-grid-bg flex-1 min-h-[260px] sm:min-h-[380px]">
            <svg
              ref={svgRef}
              viewBox="0 0 900 470"
              className="w-full h-full select-none touch-none"
              onPointerMove={handleSvgPointerMove}
              onPointerUp={() => {
                draggingIdRef.current = null
              }}
              onPointerLeave={() => {
                draggingIdRef.current = null
              }}
            >
              {edges.map((edge) => {
                const a = nodeMap[edge.from]
                const b = nodeMap[edge.to]
                if (!a || !b) return null
                const isFaultEdge = a.id === failedNodeId || b.id === failedNodeId
                return (
                  <g key={edge.id}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={isFaultEdge ? '#E16C66' : simRunning ? '#E7C86E' : '#584F48'}
                      strokeWidth={simRunning ? 2.4 : 1.6}
                      strokeDasharray={simRunning ? '8 5' : undefined}
                    />
                    {simRunning && (
                      <>
                        <motion.circle
                          key={`${edge.id}-req-${simTick}`}
                          r="6"
                          fill={isFaultEdge ? '#E16C66' : '#F6E39C'}
                          initial={{ cx: a.x, cy: a.y, opacity: 0.95 }}
                          animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0.2, 1, 0.2] }}
                          transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }}
                        />
                        {!isFaultEdge && (
                          <motion.circle
                            key={`${edge.id}-res-${simTick}`}
                            r="5"
                            fill="#4EC0B6"
                            initial={{ cx: b.x, cy: b.y, opacity: 0.9 }}
                            animate={{ cx: [b.x, a.x], cy: [b.y, a.y], opacity: [0.2, 1, 0.2] }}
                            transition={{ repeat: Infinity, duration: 1.4, delay: 0.7, ease: 'easeInOut' }}
                          />
                        )}
                      </>
                    )}
                  </g>
                )
              })}

              {nodes.map((node) => {
                const isActive =
                  pendingSource === node.id || selectedNodeId === node.id
                return (
                  <g
                    key={node.id}
                    onPointerDown={() => {
                      if (!connectMode) draggingIdRef.current = node.id
                    }}
                  >
                    <IsometricNode
                      id={node.id}
                      label={node.label}
                      type={node.type}
                      x={node.x}
                      y={node.y}
                      state={
                        node.id === failedNodeId
                          ? 'error'
                          : pendingSource === node.id
                          ? 'processing'
                          : simRunning
                          ? 'active'
                          : 'idle'
                      }
                      badge={
                        node.id === failedNodeId
                          ? { text: 'DOWN ✕', tone: 'error' }
                          : undefined
                      }
                      isSelected={isActive}
                      onClick={() => handleNodeClick(node.id)}
                    />
                  </g>
                )
              })}
            </svg>
          </div>
        </div>

        {/* Simulated Request Flow Panel */}
        <div className="lg:col-span-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-secondary)]">
                Simulated Request Trace
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono-code text-[11px] font-semibold ${
                  failedNodeId
                    ? 'bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                    : 'bg-[var(--signal-success-bg)] text-[var(--signal-success)]'
                }`}
              >
                <Zap className="h-3 w-3" />
                ~{traceSummary.latency}ms
              </span>
            </div>

            <div className="space-y-2">
              {traceSummary.steps.length > 0 ? (
                traceSummary.steps.map((s) => (
                  <div
                    key={s}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs text-[var(--text-main)]"
                  >
                    {s}
                  </div>
                ))
              ) : (
                <div className="text-xs text-[var(--text-secondary)]">
                  Add components to simulate a request path.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3 text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-1.5 font-semibold text-[var(--accent-secondary)] mb-1">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Lab Tip</span>
            </div>
            Drag nodes around the grid, toggle <strong className="text-[var(--text-main)]">Inject Fault</strong>, or add <strong className="text-[var(--text-main)]">Redis Cache</strong> to see latency drop!
          </div>
        </div>
      </div>
    </section>
  )
}
