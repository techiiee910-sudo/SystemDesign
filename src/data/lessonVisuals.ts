import type { SignalType, StepPhase } from '../types/lesson'

export interface StageZone {
  x: number
  y: number
  w: number
  h: number
  title: string
  subtitle?: string
  tone: SignalType
}

export interface StageMetric {
  label: string
  value: string
  tone: SignalType
}

export interface LessonVisualMeta {
  zones?: StageZone[]
  /** Optional concept widget rendered at top-right of SVG stage */
  widget?: {
    title: string
    items: { label: string; tone?: SignalType }[]
  }
  /** Phase-specific telemetry overrides */
  phaseMetrics?: Partial<Record<StepPhase, StageMetric[]>>
}

const DEFAULT_PHASE_METRICS: Record<StepPhase, StageMetric[]> = {
  HOOK: [
    { label: 'Scale', value: 'Starting Small', tone: 'request' },
    { label: 'Status', value: 'Single Flow', tone: 'response' },
  ],
  'REAL-WORLD PROBLEM': [
    { label: 'Latency', value: '4,200ms ⚠', tone: 'error' },
    { label: 'Health', value: 'Overloaded', tone: 'error' },
  ],
  'BASIC ARCHITECTURE': [
    { label: 'Structure', value: 'Decoupled', tone: 'request' },
    { label: 'SPOF', value: 'Eliminated', tone: 'success' },
  ],
  'INTERNAL WORKING': [
    { label: 'Path', value: 'Request → Reply', tone: 'request' },
    { label: 'Latency', value: '24ms', tone: 'response' },
  ],
  'DEEPER WORKING': [
    { label: 'Speedup', value: '10x Faster ⚡', tone: 'success' },
    { label: 'Background', value: 'Async Active', tone: 'async' },
  ],
  'FAILURE SCENARIO': [
    { label: 'Fault', value: 'Isolated ✕', tone: 'error' },
    { label: 'Recovery', value: 'Failover ✓', tone: 'success' },
  ],
  'SUMMARY + QUIZ': [
    { label: 'Uptime', value: '99.99% ✓', tone: 'success' },
    { label: 'State', value: 'Production Ready', tone: 'response' },
  ],
}

export const LESSON_VISUAL_META: Record<string, LessonVisualMeta> = {
  'day-01': {
    zones: [
      { x: 42, y: 145, w: 310, h: 195, title: 'EDGE ENTRY', subtitle: 'Client → API Gate', tone: 'request' },
      { x: 385, y: 45, w: 180, h: 375, title: 'COMPUTE TIER', subtitle: 'Redundant Servers', tone: 'response' },
      { x: 582, y: 42, w: 274, h: 425, title: 'FAST MEMORY + STORAGE', subtitle: 'Cache · DB · Async Queue', tone: 'success' },
    ],
    phaseMetrics: {
      'REAL-WORLD PROBLEM': [
        { label: 'DB Queue', value: '96% Full', tone: 'error' },
        { label: 'Latency', value: 'Timeout 503', tone: 'error' },
      ],
      'DEEPER WORKING': [
        { label: 'Cache Hit', value: '1ms RAM ⚡', tone: 'success' },
        { label: 'Email Job', value: 'Async Queue', tone: 'async' },
      ],
    },
  },
  'day-02': {
    zones: [
      { x: 60, y: 155, w: 165, h: 185, title: 'CLIENT SIDE', subtitle: 'Requests UI', tone: 'request' },
      { x: 525, y: 95, w: 325, h: 295, title: 'SERVER INFRASTRUCTURE', subtitle: 'Logic + Video Metadata', tone: 'response' },
    ],
  },
  'day-03': {
    zones: [
      { x: 265, y: 45, w: 175, h: 150, title: 'STEP 1 · DNS', subtitle: 'Domain → IP', tone: 'request' },
      { x: 345, y: 225, w: 475, h: 165, title: 'STEP 2 · HTTPS TUNNEL', subtitle: 'TLS Encrypted Traffic', tone: 'success' },
    ],
    widget: {
      title: 'DNS + TLS',
      items: [
        { label: 'google.com → 142.250.190.46', tone: 'request' },
        { label: '🔒 TLS 1.3 Cipher Active', tone: 'success' },
      ],
    },
  },
  'day-04': {
    widget: {
      title: 'REST Contract',
      items: [
        { label: 'POST /v1/pay { ₹500 }', tone: 'request' },
        { label: 'Idempotency-Key ✓', tone: 'success' },
        { label: '201 Created', tone: 'response' },
      ],
    },
  },
  'day-05': {
    zones: [
      { x: 335, y: 45, w: 200, h: 410, title: 'MICROSERVICES (ISOLATED)', subtitle: 'Scale Independently', tone: 'success' },
    ],
    widget: {
      title: 'Monolith vs Micro',
      items: [
        { label: 'Search: 50x Replicas', tone: 'success' },
        { label: 'Pay: PCI Isolated', tone: 'async' },
      ],
    },
  },
  'day-06': {
    zones: [
      { x: 375, y: 70, w: 200, h: 165, title: 'SQL · STRICT ACID', subtitle: 'Banking & Money', tone: 'success' },
      { x: 375, y: 265, w: 200, h: 165, title: 'NoSQL · FLEXIBLE JSON', subtitle: 'Social Feeds & Scale', tone: 'async' },
    ],
    widget: {
      title: 'SQL vs NoSQL',
      items: [
        { label: 'SQL: Fixed Tables + ACID', tone: 'success' },
        { label: 'NoSQL: JSON + Horizontal', tone: 'async' },
      ],
    },
  },
  'day-07': {
    zones: [
      { x: 350, y: 95, w: 185, h: 155, title: 'FAST B-TREE INDEX', subtitle: 'O(log N) · 2ms', tone: 'success' },
    ],
    widget: {
      title: 'Scan vs Index',
      items: [
        { label: 'Full Scan: 1 Crore Rows (4.8s)', tone: 'error' },
        { label: 'B-Tree Index: 3 Hops (2ms)', tone: 'success' },
      ],
    },
  },
  'day-08': {
    zones: [
      { x: 340, y: 65, w: 185, h: 155, title: 'WRITES ONLY', subtitle: 'Primary DB', tone: 'request' },
      { x: 340, y: 270, w: 485, h: 165, title: 'SCALED READ REPLICAS', subtitle: '10M Live Viewers', tone: 'success' },
    ],
  },
  'day-09': {
    zones: [
      { x: 425, y: 40, w: 200, h: 420, title: 'HORIZONTAL SHARDS', subtitle: '140Cr Split 3 Ways', tone: 'success' },
    ],
    widget: {
      title: 'Hash(ID) % 3',
      items: [
        { label: 'Shard A: 0–49Cr', tone: 'request' },
        { label: 'Shard B: 50–99Cr', tone: 'success' },
        { label: 'Shard C: 100–140Cr', tone: 'async' },
      ],
    },
  },
  'day-10': {
    zones: [
      { x: 550, y: 60, w: 200, h: 155, title: 'FAST RAM HIT', subtitle: '~1ms Response ⚡', tone: 'success' },
      { x: 595, y: 275, w: 205, h: 155, title: 'DISK FALLBACK', subtitle: '120ms on Miss', tone: 'request' },
    ],
  },
  'day-11': {
    widget: {
      title: 'IRCTC Tatkal Mode',
      items: [
        { label: 'DECR seats:12A (<1ms)', tone: 'success' },
        { label: '5-Min TTL Seat Lock', tone: 'async' },
      ],
    },
  },
  'day-12': {
    zones: [
      { x: 615, y: 45, w: 190, h: 410, title: 'ASYNC CONSUMERS', subtitle: 'Decoupled Workers', tone: 'async' },
    ],
  },
  'day-13': {
    zones: [
      { x: 590, y: 65, w: 200, h: 160, title: 'SYNC (BLOCKING)', subtitle: 'OTP Must Wait', tone: 'request' },
      { x: 590, y: 270, w: 200, h: 160, title: 'ASYNC (INSTANT UI)', subtitle: 'Email Runs Later', tone: 'async' },
    ],
  },
  'day-14': {
    zones: [
      { x: 285, y: 75, w: 185, h: 160, title: 'AUTHN (401)', subtitle: 'Who are you?', tone: 'request' },
      { x: 500, y: 175, w: 185, h: 165, title: 'AUTHZ (403)', subtitle: 'Role allowed?', tone: 'success' },
    ],
  },
  'day-15': {
    widget: {
      title: 'Token Bucket',
      items: [
        { label: 'Tries 1–5: Allowed ✓', tone: 'success' },
        { label: 'Try 6+: 429 Blocked ✕', tone: 'error' },
      ],
    },
  },
  'day-16': {
    zones: [
      { x: 605, y: 40, w: 195, h: 420, title: 'HEALTHY SERVER POOL', subtitle: '33% · 33% · 33% Split', tone: 'success' },
    ],
  },
  'day-17': {
    zones: [
      { x: 365, y: 60, w: 185, h: 155, title: 'VERTICAL (SCALE UP)', subtitle: 'Hits Hardware Cap', tone: 'error' },
      { x: 365, y: 225, w: 405, h: 225, title: 'HORIZONTAL (SCALE OUT)', subtitle: 'Elastic Cloud Fleet', tone: 'success' },
    ],
  },
  'day-18': {
    zones: [
      { x: 45, y: 155, w: 460, h: 180, title: 'LOCAL EDGE ZONE (12ms)', subtitle: 'Mumbai PoP Serves India', tone: 'success' },
    ],
  },
  'day-19': {
    zones: [
      { x: 615, y: 45, w: 195, h: 410, title: 'GLOBAL QUORUM CLUSTER', subtitle: 'Heartbeats + Raft Sync', tone: 'async' },
    ],
  },
  'day-20': {
    widget: {
      title: 'CAP Trade-off',
      items: [
        { label: 'CP (ATM): Refuse on Split', tone: 'success' },
        { label: 'AP (Feed): Serve Stale', tone: 'async' },
      ],
    },
  },
  'day-21': {
    zones: [
      { x: 365, y: 65, w: 185, h: 160, title: 'STRONG CONSISTENCY', subtitle: 'Exact ₹ Balance', tone: 'success' },
      { x: 365, y: 265, w: 185, h: 160, title: 'EVENTUAL CONSISTENCY', subtitle: 'Fast Like Counts', tone: 'async' },
    ],
  },
  'day-22': {
    zones: [
      { x: 365, y: 65, w: 185, h: 160, title: 'ZONE A (PRIMARY)', subtitle: 'Active Traffic', tone: 'request' },
      { x: 365, y: 265, w: 185, h: 160, title: 'ZONE B (HOT STANDBY)', subtitle: 'Auto-Failover', tone: 'success' },
    ],
  },
  'day-23': {
    widget: {
      title: 'Breaker States',
      items: [
        { label: 'CLOSED → Normal Calls', tone: 'success' },
        { label: 'OPEN → Tripped Fallback', tone: 'error' },
        { label: 'HALF-OPEN → Test Probe', tone: 'async' },
      ],
    },
  },
  'day-24': {
    widget: {
      title: 'ACID Ledger',
      items: [
        { label: 'A: -₹1000 & +₹1000 Together', tone: 'success' },
        { label: 'Crash? ROLLBACK Safe ↺', tone: 'response' },
      ],
    },
  },
  'day-25': {
    widget: {
      title: '3 Telemetry Pillars',
      items: [
        { label: 'Logs · Metrics (p99) · Traces', tone: 'async' },
      ],
    },
  },
  'day-26': {
    widget: {
      title: 'Base62 Shortener',
      items: [
        { label: '62⁷ = 3.5 Trillion Links', tone: 'request' },
        { label: 'Redis: 1ms 302 Redirect', tone: 'success' },
      ],
    },
  },
  'day-27': {
    widget: {
      title: 'Delivery Receipts',
      items: [
        { label: '✓ Sent (Server ACK)', tone: 'request' },
        { label: '✓✓ Delivered (Device)', tone: 'response' },
        { label: '✓✓ Read (Blue Tick)', tone: 'success' },
      ],
    },
  },
  'day-28': {
    zones: [
      { x: 545, y: 65, w: 190, h: 160, title: 'PUSH ON WRITE', subtitle: 'Normal Users → Redis', tone: 'success' },
      { x: 545, y: 270, w: 190, h: 160, title: 'PULL ON READ', subtitle: 'Mega Celebrities', tone: 'async' },
    ],
  },
  'day-29': {
    widget: {
      title: 'Adaptive Bitrate (HLS)',
      items: [
        { label: '1080p HD (WiFi)', tone: 'success' },
        { label: '720p / 480p / 360p (4G)', tone: 'async' },
      ],
    },
  },
  'day-30': {
    zones: [
      { x: 305, y: 65, w: 530, h: 160, title: 'AWS CONTROL PLANE', subtitle: 'Login · Profiles · ML Recs', tone: 'request' },
      { x: 335, y: 270, w: 500, h: 160, title: 'OPEN CONNECT DATA PLANE', subtitle: '4K Video Inside Local ISP!', tone: 'success' },
    ],
  },
}

export function getMetricsForStep(lessonId: string, phase: StepPhase): StageMetric[] {
  const custom = LESSON_VISUAL_META[lessonId]?.phaseMetrics?.[phase]
  return custom ?? DEFAULT_PHASE_METRICS[phase]
}
