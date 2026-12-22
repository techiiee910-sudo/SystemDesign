import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Flame,
  Gauge,
  Link2,
  Play,
  Plus,
  RotateCcw,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Wrench,
  Zap,
} from 'lucide-react'
import { BROKEN_PLAYGROUND_CHALLENGES } from '../data/studyExtras'
import { useLabStore } from '../store/useLabStore'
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

interface PlaygroundPayload {
  nodes: PlaygroundNode[]
  edges: PlaygroundEdge[]
  trafficRps?: number
}

function encodePlaygroundPayload(payload: PlaygroundPayload): string {
  const json = JSON.stringify(payload)
  const bytes = new TextEncoder().encode(json)
  let bin = ''
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i])
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function decodePlaygroundPayload(encoded: string): PlaygroundPayload | null {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4))
    const bin = atob(b64 + pad)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i)
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<PlaygroundPayload>
    if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges)) return null
    const validNodes = parsed.nodes.filter(
      (n): n is PlaygroundNode =>
        !!n &&
        typeof n.id === 'string' &&
        typeof n.type === 'string' &&
        typeof n.label === 'string' &&
        typeof n.x === 'number' &&
        typeof n.y === 'number'
    )
    const validEdges = parsed.edges.filter(
      (e): e is PlaygroundEdge =>
        !!e &&
        typeof e.id === 'string' &&
        typeof e.from === 'string' &&
        typeof e.to === 'string'
    )
    if (validNodes.length === 0) return null
    return {
      nodes: validNodes,
      edges: validEdges,
      trafficRps: typeof parsed.trafficRps === 'number' ? parsed.trafficRps : 2500,
    }
  } catch {
    return null
  }
}

export const PlaygroundCanvas: React.FC = () => {
  const language = useLabStore((s) => s.language)
  const [nodes, setNodes] = useState<PlaygroundNode[]>(PRESETS.starter.nodes)
  const [edges, setEdges] = useState<PlaygroundEdge[]>(PRESETS.starter.edges)
  const [connectMode, setConnectMode] = useState(false)
  const [pendingSource, setPendingSource] = useState<string | null>(null)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null)
  const [failedNodeId, setFailedNodeId] = useState<string | null>(null)
  const [simRunning, setSimRunning] = useState(true)
  const [simTick, setSimTick] = useState(0)
  const [trafficRps, setTrafficRps] = useState(2500)
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null)
  const [shareCopied, setShareCopied] = useState(false)
  const [importError, setImportError] = useState<string | null>(null)

  const svgRef = useRef<SVGSVGElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const draggingIdRef = useRef<string | null>(null)

  // Hydrate shared playground layout from ?pg=... URL parameter if present
  useEffect(() => {
    const pgParam = new URLSearchParams(window.location.search).get('pg')
    if (!pgParam) return
    const decoded = decodePlaygroundPayload(pgParam)
    if (decoded) {
      setNodes(decoded.nodes)
      setEdges(decoded.edges)
      if (typeof decoded.trafficRps === 'number') {
        setTrafficRps(Math.max(100, Math.min(100000, decoded.trafficRps)))
      }
      setActiveChallengeId(null)
    }
  }, [])

  const nodeMap = useMemo(
    () => Object.fromEntries(nodes.map((n) => [n.id, n])),
    [nodes]
  )

  const activeChallenge = useMemo(
    () => BROKEN_PLAYGROUND_CHALLENGES.find((c) => c.id === activeChallengeId) ?? null,
    [activeChallengeId]
  )

  const loadPreset = (key: string) => {
    const p = PRESETS[key]
    if (!p) return
    setActiveChallengeId(null)
    setTrafficRps(key === 'starter' ? 2500 : 18000)
    setNodes(p.nodes)
    setEdges(p.edges)
    setSelectedNodeId(null)
    setPendingSource(null)
    setFailedNodeId(null)
    setSimRunning(true)
    setSimTick((t) => t + 1)
  }

  const loadChallenge = (challengeId: string) => {
    const ch = BROKEN_PLAYGROUND_CHALLENGES.find((c) => c.id === challengeId)
    if (!ch) return
    setActiveChallengeId(ch.id)
    setTrafficRps(ch.rps)
    setNodes(ch.nodes)
    setEdges(ch.edges)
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
    // Helpful auto-link to a hub node if no edges exist for this node yet so mobile users see live flow fast
    const hub =
      nodes.find((n) => n.type === 'server') ??
      nodes.find((n) => n.type === 'gateway') ??
      nodes[0]
    if (hub) {
      setEdges((prev) => [
        ...prev,
        { id: `e-${Date.now()}-${Math.random().toString(36).slice(2, 4)}`, from: hub.id, to: newNode.id },
      ])
    }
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
    setImportError(null)
    const url = new URL(window.location.href)
    if (url.searchParams.has('pg')) {
      url.searchParams.delete('pg')
      window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}`)
    }
  }

  const handleSharePlayground = () => {
    const encoded = encodePlaygroundPayload({ nodes, edges, trafficRps })
    const url = new URL(window.location.href)
    url.searchParams.set('section', 'playground')
    url.searchParams.set('pg', encoded)
    const shareUrl = url.toString()
    window.history.replaceState(null, '', `${url.pathname}?${url.searchParams.toString()}`)
    navigator.clipboard?.writeText(shareUrl)
    setShareCopied(true)
    setTimeout(() => setShareCopied(false), 1800)
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify({ nodes, edges, trafficRps }, null, 2)], {
      type: 'application/json',
    })
    const href = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = href
    a.download = 'system-architecture-playground.json'
    a.click()
    URL.revokeObjectURL(href)
  }

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<PlaygroundPayload>
        if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges) || parsed.nodes.length === 0) {
          setImportError('Invalid JSON architecture file.')
          return
        }
        setNodes(parsed.nodes)
        setEdges(parsed.edges)
        if (typeof parsed.trafficRps === 'number') {
          setTrafficRps(Math.max(100, Math.min(100000, parsed.trafficRps)))
        }
        setActiveChallengeId(null)
        setSelectedNodeId(null)
        setFailedNodeId(null)
        setImportError(null)
        setSimTick((t) => t + 1)
      } catch {
        setImportError('Could not parse JSON file.')
      }
    }
    reader.readAsText(file)
  }

  const traceSummary = useMemo(() => {
    const connectedIds = new Set(edges.flatMap((e) => [e.from, e.to]))
    const isWired = (n: PlaygroundNode) =>
      n.id !== failedNodeId && (edges.length === 0 || connectedIds.has(n.id))

    const hasCache = nodes.some((n) => n.type === 'cache' && isWired(n))
    const hasLB = nodes.some((n) => n.type === 'loadbalancer' && isWired(n))
    const hasQueue = nodes.some((n) => n.type === 'queue' && isWired(n))
    const hasCDN = nodes.some((n) => n.type === 'cdn' && isWired(n))
    const serverCount = nodes.filter((n) => n.type === 'server' && n.id !== failedNodeId).length

    const effectiveComputeCap = (serverCount || 1) * (hasLB ? 35000 : 12000)
    const effectiveDbRps = trafficRps * (hasCache ? 0.15 : 1) * (hasCDN ? 0.45 : 1) * (hasQueue ? 0.55 : 1)

    const overloadedIds = new Set<string>()
    if (trafficRps > effectiveComputeCap) {
      nodes.filter((n) => n.type === 'server').forEach((n) => overloadedIds.add(n.id))
    }
    if (effectiveDbRps > 9500) {
      nodes.filter((n) => n.type === 'database').forEach((n) => overloadedIds.add(n.id))
    }

    const baseLatency =
      85 -
      (hasCache ? 48 : 0) -
      (hasCDN ? 22 : 0) -
      (hasLB ? 10 : 0) -
      (hasQueue ? 12 : 0)

    const loadPenalty =
      overloadedIds.size > 0
        ? Math.min(620, Math.round((trafficRps / 1000) * 9))
        : Math.round((trafficRps / 100000) * 14)

    const latency = failedNodeId ? 540 : Math.max(6, baseLatency + loadPenalty)
    const dbLoadPct = Math.min(100, Math.round((effectiveDbRps / 9500) * 100))

    const steps: string[] = []
    if (nodes.some((n) => n.type === 'client' || n.type === 'phone' || n.type === 'tv'))
      steps.push(`1. ${trafficRps.toLocaleString()} req/sec enter from user devices`)
    if (hasCDN) steps.push('2. CDN Edge absorbs ~55% media/static reads')
    if (nodes.some((n) => n.type === 'gateway') || hasLB)
      steps.push('3. Gateway / Load Balancer spreads traffic cleanly')
    if (nodes.some((n) => n.type === 'server')) steps.push('4. App Servers execute core business logic')
    if (hasCache) steps.push('5. Redis Cache shields DB (~85% hits in 1ms)')
    if (nodes.some((n) => n.type === 'database'))
      steps.push(`6. Database handles ${Math.round(effectiveDbRps).toLocaleString()} req/s (${dbLoadPct}% load)`)
    if (hasQueue) steps.push('7. Message Queue smooths heavy background bursts')
    if (overloadedIds.size > 0) {
      steps.push('⚠ High-RPS Bottleneck! Add Redis Cache, LB, CDN, or Queue.')
    }
    if (failedNodeId && nodeMap[failedNodeId]) {
      steps.push(`✕ Fault injected on ${nodeMap[failedNodeId].label}!`)
    }

    const challengeSolved =
      !!activeChallenge &&
      !failedNodeId &&
      overloadedIds.size === 0 &&
      latency <= activeChallenge.targetLatencyMs &&
      activeChallenge.requiredTypes.every((rt) =>
        nodes.some((n) => n.type === rt && isWired(n))
      )

    return {
      latency,
      steps,
      overloadedIds,
      dbLoadPct,
      challengeSolved,
      packetDuration: Math.max(0.55, 1.5 - (trafficRps / 100000) * 0.9),
    }
  }, [nodes, edges, failedNodeId, nodeMap, trafficRps, activeChallenge])

  return (
    <section className="mx-auto max-w-[1440px] px-3 py-5 sm:px-6 sm:py-8 space-y-4 sm:space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
        <div>
          <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-light)]">
            SANDBOX + TRAFFIC SIMULATOR
          </div>
          <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-3xl">
            Interactive Architecture Playground
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            Slide traffic from 100 to 100K RPS, fix broken production outages, or wire your own custom stack.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {Object.entries(PRESETS).map(([key, p]) => (
            <button
              key={key}
              type="button"
              onClick={() => loadPreset(key)}
              className={`rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                !activeChallengeId
                  ? 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
              }`}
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
            onClick={handleSharePlayground}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
            title="Copy shareable playground URL"
          >
            <Share2 className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            <span>{shareCopied ? 'Link Copied ✓' : 'Share'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] cursor-pointer"
            title="Export architecture as JSON"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] cursor-pointer"
            title="Import architecture JSON"
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportJson}
            className="hidden"
          />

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

      {importError && (
        <div className="rounded-xl border border-[#E16C66]/45 bg-[var(--signal-error-bg)] px-3.5 py-2 text-xs font-medium text-[var(--signal-error)]">
          {importError}
        </div>
      )}

      {/* TRAFFIC RPS SLIDER + FIX BROKEN SYSTEM CHALLENGES STRIP */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 sm:p-4">
        {/* Traffic & Scale Slider */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-2 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] pb-3 lg:pb-0 lg:pr-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase text-[var(--accent-light)]">
              <Gauge className="h-3.5 w-3.5" />
              Traffic Load Simulator
            </span>
            <span
              className={`rounded-md px-2 py-0.5 font-mono-code text-xs font-bold ${
                traceSummary.overloadedIds.size > 0
                  ? 'bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                  : 'bg-[var(--signal-success-bg)] text-[var(--signal-success)]'
              }`}
            >
              {trafficRps.toLocaleString()} RPS · DB {traceSummary.dbLoadPct}%
            </span>
          </div>
          <input
            type="range"
            min={100}
            max={100000}
            step={500}
            value={trafficRps}
            onChange={(e) => setTrafficRps(Number(e.target.value))}
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
            aria-label="Simulate Requests Per Second"
          />
          <div className="flex justify-between font-mono-code text-[10px] text-[var(--text-muted)]">
            <span>100 RPS (Startup)</span>
            <span>25K RPS (Spike)</span>
            <span>100K RPS (Viral Scale)</span>
          </div>
        </div>

        {/* Broken System Missions */}
        <div className="lg:col-span-7 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold uppercase text-[var(--signal-error)]">
              <Wrench className="h-3.5 w-3.5" />
              Fix the Broken System (Missions)
            </span>
            {activeChallenge && (
              <button
                type="button"
                onClick={() => setActiveChallengeId(null)}
                className="font-mono-code text-[10px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
              >
                Exit Mission ✕
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {BROKEN_PLAYGROUND_CHALLENGES.map((ch) => {
              const isSelected = activeChallengeId === ch.id
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => loadChallenge(ch.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    isSelected
                      ? 'border-[var(--signal-error)] bg-[var(--signal-error-bg)] text-[var(--text-main)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <Flame className="h-3.5 w-3.5 text-[var(--signal-error)]" />
                  <span>{ch.title}</span>
                  <span className="font-mono-code text-[10px] text-[var(--text-muted)]">
                    {(ch.rps / 1000).toFixed(0)}K
                  </span>
                </button>
              )
            })}
          </div>
          {activeChallenge && (
            <div
              className={`rounded-xl border px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 ${
                traceSummary.challengeSolved
                  ? 'border-[#65B995]/55 bg-[var(--signal-success-bg)] text-[var(--text-main)]'
                  : 'border-[#E16C66]/45 bg-[var(--signal-error-bg)]/60 text-[var(--text-main)]'
              }`}
            >
              <div className="space-y-0.5 flex-1 min-w-[200px]">
                <div className="flex items-center gap-1.5 font-bold">
                  {traceSummary.challengeSolved ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />
                      <span>Mission Solved! Latency dropped to ~{traceSummary.latency}ms 🎉</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-3.5 w-3.5 text-[var(--signal-error)]" />
                      <span>{activeChallenge.scenario[language]}</span>
                    </>
                  )}
                </div>
                {!traceSummary.challengeSolved && (
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    Hint: {activeChallenge.hint[language]} (Target: &lt;{activeChallenge.targetLatencyMs}ms)
                  </div>
                )}
              </div>
            </div>
          )}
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
                const isFaultEdge =
                  a.id === failedNodeId ||
                  b.id === failedNodeId ||
                  traceSummary.overloadedIds.has(a.id) ||
                  traceSummary.overloadedIds.has(b.id)
                return (
                  <g key={edge.id}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={
                        isFaultEdge
                          ? 'var(--stage-line-error)'
                          : simRunning
                          ? 'var(--stage-line-active)'
                          : 'var(--stage-line-idle)'
                      }
                      strokeWidth={simRunning ? 2.4 : 1.6}
                      strokeDasharray={simRunning ? '8 5' : undefined}
                    />
                    {simRunning && (
                      <>
                        <motion.circle
                          key={`${edge.id}-req-${simTick}`}
                          r="6"
                          fill={isFaultEdge ? 'var(--stage-line-error)' : 'var(--stage-line-active)'}
                          initial={{ cx: a.x, cy: a.y, opacity: 0.95 }}
                          animate={{ cx: [a.x, b.x], cy: [a.y, b.y], opacity: [0.2, 1, 0.2] }}
                          transition={{ repeat: Infinity, duration: traceSummary.packetDuration, ease: 'easeInOut' }}
                        />
                        {!isFaultEdge && (
                          <motion.circle
                            key={`${edge.id}-res-${simTick}`}
                            r="5"
                            fill="var(--signal-response)"
                            initial={{ cx: b.x, cy: b.y, opacity: 0.9 }}
                            animate={{ cx: [b.x, a.x], cy: [b.y, a.y], opacity: [0.2, 1, 0.2] }}
                            transition={{
                              repeat: Infinity,
                              duration: traceSummary.packetDuration,
                              delay: traceSummary.packetDuration * 0.5,
                              ease: 'easeInOut',
                            }}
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
                const isOverloaded = traceSummary.overloadedIds.has(node.id)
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
                        node.id === failedNodeId || isOverloaded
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
                          : isOverloaded
                          ? { text: 'OVERLOAD ⚠', tone: 'error' }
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
