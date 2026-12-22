import type {
  LanguageCode,
  LessonData,
  LessonStep,
  LocalizedString,
  NodeType,
  SignalType,
  StepVisualSnapshot,
} from '../types/lesson'

export interface NodeRoleInfo {
  title: string
  role: LocalizedString
  latency: string
  throughput: string
  refId?: string
  refLabel?: string
}

export const NODE_ROLE_GUIDE: Record<NodeType, NodeRoleInfo> = {
  browser: {
    title: 'Web Browser (Client)',
    role: {
      tenglish: 'User URL type chesinappudu DNS lookup & HTTPS requests pampi UI ni screen meeda render chestundi.',
      en: 'Initiates DNS + HTTPS requests from the user device and renders HTML, JSON, or video streams.',
    },
    latency: '10–150ms RTT',
    throughput: '1–6 parallel HTTP/2+ streams',
  },
  client: {
    title: 'Client Device',
    role: {
      tenglish: 'Backend APIs ki request pampi server nunchi vachina JSON/media response ni display chestundi.',
      en: 'Entry device sending API requests and consuming cached or live backend responses.',
    },
    latency: '15–120ms network',
    throughput: '1–20 req/sec per user',
  },
  phone: {
    title: 'Mobile App Client',
    role: {
      tenglish: 'Cellular/WiFi lo low-payload JSON requests & real-time WebSocket messages receive chestundi.',
      en: 'Mobile client optimized for compact JSON payloads, retries, and intermittent cellular networks.',
    },
    latency: '25–180ms cellular',
    throughput: 'Low bandwidth tolerant',
  },
  tv: {
    title: 'Smart TV / Stream Player',
    role: {
      tenglish: 'Adaptive Bitrate (ABR) tho CDN edge nunchi 1080p/4K video chunks ni buffer chesi play chestundi.',
      en: 'Pulls adaptive bitrate video segments (480p–4K) continuously from nearby CDN edge servers.',
    },
    latency: '<25ms CDN edge',
    throughput: '5–25 Mbps stream',
    refId: 'cdn',
    refLabel: 'CDN',
  },
  network: {
    title: 'Internet / TLS Tunnel',
    role: {
      tenglish: 'Public networks lo packets ni encrypted TLS tunnel dwara client nunchi servers ki carry chestundi.',
      en: 'Carries TCP/TLS encrypted packets across routers between users and cloud data centers.',
    },
    latency: '10–90ms hops',
    throughput: '10+ Gbps backbone',
  },
  dns: {
    title: 'DNS Resolver',
    role: {
      tenglish: 'Human domain name (google.com) ni real IP address (142.250.x.x) ga translate chese internet phonebook.',
      en: 'Translates domain names into server IP addresses using cached ISP, Root, TLD, and Authoritative lookups.',
    },
    latency: '1–30ms (cached)',
    throughput: '100K+ queries/s per node',
    refId: 'reverse-proxy',
    refLabel: 'Reverse Proxy',
  },
  gateway: {
    title: 'API Gateway',
    role: {
      tenglish: 'Single front door: authentication check, rate limiting, SSL termination, mariyu right service ki route chestundi.',
      en: 'Single entry gate enforcing auth, rate limits, TLS termination, and request routing to backend services.',
    },
    latency: '2–6ms overhead',
    throughput: '50K+ req/s per instance',
    refId: 'api-gateway',
    refLabel: 'API Gateway',
  },
  loadbalancer: {
    title: 'Load Balancer',
    role: {
      tenglish: 'Incoming traffic ni healthy servers madhya spread chesi crashed nodes ni automatic ga skip chestundi.',
      en: 'Distributes traffic evenly across healthy server pools and removes failing instances via health checks.',
    },
    latency: '<2ms L4 / ~4ms L7',
    throughput: '100K+ req/s',
    refId: 'load-balancer',
    refLabel: 'Load Balancer',
  },
  server: {
    title: 'Application Server',
    role: {
      tenglish: 'Core business logic execute chesi Cache/Database nunchi data techukoni client ki response build chestundi.',
      en: 'Executes core business logic, validates inputs, talks to caches/databases, and returns responses.',
    },
    latency: '5–40ms compute',
    throughput: '1K–10K req/s per node',
    refId: 'microservices',
    refLabel: 'Microservices',
  },
  database: {
    title: 'Persistent Database',
    role: {
      tenglish: 'Disk meeda durable data store chestundi — ACID transactions, indexes, replicas, or shards ikkada run avtayi.',
      en: 'Durable disk-backed storage powering ACID transactions, B-Tree indexes, replicas, or horizontal shards.',
    },
    latency: '15–80ms disk/query',
    throughput: '5K–20K QPS per primary',
    refId: 'sql',
    refLabel: 'SQL (Relational DB)',
  },
  cache: {
    title: 'Redis In-Memory Cache',
    role: {
      tenglish: 'Hot data ni RAM lo petti repeated DB queries ni skip chestundi — ~100x faster sub-millisecond reads.',
      en: 'Stores hot data in RAM for sub-millisecond lookups, atomic counters, rate limits, and distributed locks.',
    },
    latency: '0.5–2ms RAM',
    throughput: '100K+ ops/sec',
    refId: 'redis',
    refLabel: 'Redis',
  },
  cdn: {
    title: 'CDN Edge Node',
    role: {
      tenglish: 'User city daggaralone videos, images, mariyu static assets serve chesi origin load & travel latency thaggistundi.',
      en: 'Serves cached media and static bundles from edge PoPs close to users, cutting origin load by 80%+.',
    },
    latency: '5–25ms local edge',
    throughput: 'Tbps global edge',
    refId: 'cdn',
    refLabel: 'CDN',
  },
  queue: {
    title: 'Message Queue (Kafka/SQS)',
    role: {
      tenglish: 'Heavy tasks (emails, alerts, video encoding) ni buffer chesi user request ni slow cheyakunda background lo pampistundi.',
      en: 'Buffers asynchronous events between producers and workers so spikes never block user-facing APIs.',
    },
    latency: '2–8ms enqueue',
    throughput: '100K–1M+ msg/sec',
    refId: 'kafka',
    refLabel: 'Kafka',
  },
  worker: {
    title: 'Async Worker Pool',
    role: {
      tenglish: 'Queue nunchi jobs pull cheskoni background processing (transcoding, notifications, feed fan-out) finish chestayi.',
      en: 'Independent background processes pulling queued jobs to execute retries, encoding, or notifications.',
    },
    latency: '50ms–5s async',
    throughput: 'Scales independently',
    refId: 'kubernetes',
    refLabel: 'Kubernetes',
  },
  monitor: {
    title: 'Observability / Telemetry',
    role: {
      tenglish: 'Logs, metrics, mariyu distributed traces track chesi bottlenecks & crashes ni seconds lo alert chestundi.',
      en: 'Collects metrics, logs, and distributed traces so engineers pinpoint latency spikes and outages immediately.',
    },
    latency: 'Async telemetry',
    throughput: 'High-volume ingestion',
  },
}

export interface WaterfallHop {
  label: string
  ms: number
  tone: SignalType
}

export function getWaterfallHops(
  lesson: LessonData,
  step: LessonStep,
  snapshot: StepVisualSnapshot
): { hops: WaterfallHop[]; totalMs: number; note: string } {
  const phase = step.phase
  const hasErrorNode = Object.values(snapshot.nodeStates ?? {}).some((s) => s === 'error')
  const hasCacheActive = lesson.nodes.some(
    (n) => n.type === 'cache' && ['active', 'processing', 'success'].includes(snapshot.nodeStates?.[n.id] ?? 'idle')
  )
  const hasCdnActive = lesson.nodes.some(
    (n) => n.type === 'cdn' && ['active', 'processing', 'success'].includes(snapshot.nodeStates?.[n.id] ?? 'idle')
  )
  const hasQueueActive = lesson.nodes.some(
    (n) => n.type === 'queue' && ['active', 'processing', 'async'].includes(snapshot.nodeStates?.[n.id] ?? 'idle')
  )

  if (phase === 'HOOK') {
    return {
      hops: [
        { label: 'Client', ms: 4, tone: 'request' },
        { label: 'Network', ms: 18, tone: 'response' },
        { label: 'Backend', ms: 26, tone: 'success' },
      ],
      totalMs: 48,
      note: 'Baseline single-user path',
    }
  }

  if (phase === 'REAL-WORLD PROBLEM' || phase === 'FAILURE SCENARIO' || hasErrorNode) {
    return {
      hops: [
        { label: 'Client', ms: 8, tone: 'request' },
        { label: 'Queue/Wait', ms: 820, tone: 'error' },
        { label: hasErrorNode ? 'Failing Node' : 'Bottleneck', ms: 3372, tone: 'error' },
      ],
      totalMs: 4200,
      note: phase === 'FAILURE SCENARIO' ? 'Fault / Retry spike' : 'Unoptimized bottleneck',
    }
  }

  if (hasCdnActive) {
    return {
      hops: [
        { label: 'DNS', ms: 5, tone: 'request' },
        { label: 'Edge CDN', ms: 11, tone: 'success' },
      ],
      totalMs: 16,
      note: 'Edge hit (origin skipped)',
    }
  }

  if (hasCacheActive) {
    return {
      hops: [
        { label: 'Gateway', ms: 3, tone: 'request' },
        { label: 'App Server', ms: 6, tone: 'response' },
        { label: 'Redis Hit', ms: 1, tone: 'success' },
      ],
      totalMs: 10,
      note: 'RAM fast path (~10x faster)',
    }
  }

  if (hasQueueActive) {
    return {
      hops: [
        { label: 'API Gate', ms: 3, tone: 'request' },
        { label: 'Enqueue', ms: 4, tone: 'async' },
        { label: '202 Ack', ms: 5, tone: 'success' },
      ],
      totalMs: 12,
      note: 'Workers finish async jobs',
    }
  }

  return {
    hops: [
      { label: 'Gateway', ms: 4, tone: 'request' },
      { label: 'Server', ms: 12, tone: 'response' },
      { label: 'Storage', ms: 19, tone: 'success' },
    ],
    totalMs: 35,
    note: 'Balanced healthy flow',
  }
}

export interface PredictChallenge {
  question: LocalizedString
  options: Record<LanguageCode, string[]>
  correctIndex: number
  feedback: LocalizedString
}

const SPECIFIC_PREDICTS: Record<string, PredictChallenge> = {
  'day-01': {
    question: {
      tenglish: 'App Server A okkasari crash aithe, Gateway & Server B em chestayi?',
      en: 'If App Server A suddenly crashes right now, what happens to incoming requests?',
    },
    options: {
      tenglish: ['App motham down avtundi', 'Gateway traffic ni Server B ki reroute chestundi', 'User device direct ga DB ki connect avtundi'],
      en: ['Entire app crashes for everyone', 'Gateway reroutes traffic to Server B', 'Client connects directly to Primary DB'],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! Redundant servers + Gateway health checks valla zero downtime untundi.',
      en: 'Spot on! Redundant compute nodes allow the Gateway to isolate the fault and keep traffic moving.',
    },
  },
  'day-02': {
    question: {
      tenglish: 'Backend Server down ayyi 503 isthe, browser em chupistundi?',
      en: 'When the backend server goes down, what does the browser receive?',
    },
    options: {
      tenglish: ['HTML page cache lo nunchi auto generate avtundi', 'Timeout / 503 Service Unavailable error', 'Browser database ni direct ga read chestundi'],
      en: ['Browser generates backend data itself', 'Timeout / 503 Service Unavailable error', 'Browser connects straight to storage'],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Yes! Client kevalam request matrame pampagaladu — server lekapothe 503 error vastundi.',
      en: 'Right! Without a healthy server listening, the client gets a timeout or 503 error.',
    },
  },
  'day-10': {
    question: {
      tenglish: 'Redis Cache sudden ga restart/flush ayyi empty aithe (Cache Stampede), em avtundi?',
      en: 'If Redis flushes all keys at once under heavy traffic (Cache Stampede), what happens next?',
    },
    options: {
      tenglish: ['Requests anni okesari Database meeda padathayi', 'Users automatically offline mode ki veltharu', 'Browser cache 1ms lo DB ni replace chestundi'],
      en: ['All requests flood the Database simultaneously', 'App switches to offline mode', 'DNS answers all database queries'],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Exact! Thousands of misses okesari DB ki velli spike create chestayi — anduke jittered TTL & locks vadataru.',
      en: 'Exactly! Simultaneous cache misses hammer the DB unless protected by request coalescing and jittered TTLs.',
    },
  },
  'day-16': {
    question: {
      tenglish: 'Load Balancer pool lo oka server freeze aithe, traffic routing ela marutundi?',
      en: 'When one server freezes inside a Load Balancer pool, how does the LB respond?',
    },
    options: {
      tenglish: ['Health check fail ayyi aa node ni pool nunchi remove chestundi', 'Motham pool ni shutdown chestundi', 'Half requests ni fail chestune untundi forever'],
      en: ['Health checks fail and remove it from rotation', 'All other servers shut down too', 'It keeps routing 50% of users to the dead server forever'],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Correct! Periodic health checks crashed node ni skip chesi healthy servers ki traffic pampistayi.',
      en: 'Correct! Failed health probes pull the broken node out of rotation within seconds.',
    },
  },
}

export function getPredictChallenge(lesson: LessonData, step: LessonStep): PredictChallenge | null {
  if (step.phase !== 'FAILURE SCENARIO') return null
  if (SPECIFIC_PREDICTS[lesson.id]) return SPECIFIC_PREDICTS[lesson.id]

  return {
    question: {
      tenglish: `${lesson.topic} lo e failure scenario vachinappudu, safest system behavior enti?`,
      en: `During this ${lesson.topic} failure scenario, what is the resilient system behavior?`,
    },
    options: {
      tenglish: [
        'Failure ni isolate chesi healthy path / fallback tho degrade avvadam',
        'Error ni ignore chesi corrupted data save cheyyadam',
        'Every client ni infinite retry loop lo pampadam',
      ],
      en: [
        'Isolate the fault and fail gracefully or reroute traffic',
        'Silently ignore errors and write partial corrupted state',
        'Let every client retry infinitely with zero backoff',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Right! Good system design faults ni isolate chesi cascading crash ni aaputundi.',
      en: 'Exactly! Resilient systems isolate faults, degrade gracefully, and avoid cascading outages.',
    },
  }
}

export interface InterviewCheatSheet {
  whenToUse: LocalizedString
  whenNotToUse: LocalizedString
  numbers: string[]
}

const SPECIFIC_CHEATSHEETS: Record<string, InterviewCheatSheet> = {
  'day-01': {
    whenToUse: {
      tenglish: 'Scaling requirements clear ga unnappudu: availability, latency targets, & bottlenecks munduga plan cheyyadaniki.',
      en: 'Start with clear traffic targets (DAU, QPS), identify SPOFs, and scale each tier independently.',
    },
    whenNotToUse: {
      tenglish: 'Day-1 MVP ki multi-region microservices & Kafka petti over-engineer cheyyakandi.',
      en: 'Avoid over-engineering Day-1 MVPs with multi-region Kubernetes, Kafka, and 12 services.',
    },
    numbers: ['1 App Node: ~1K–5K RPS', 'Redis RAM read: ~1ms', 'SQL Primary: ~5K–10K writes/s'],
  },
  'day-06': {
    whenToUse: {
      tenglish: 'Money/Orders/Relations ki SQL (ACID); massive unstructured feeds/IoT writes ki NoSQL.',
      en: 'Pick SQL for ACID transactions and joins; pick NoSQL for flexible schemas and massive write scale.',
    },
    whenNotToUse: {
      tenglish: 'Strict multi-row banking balances kosam eventual-consistent NoSQL vadakandi.',
      en: 'Never rely on eventual consistency alone for double-entry financial ledgers.',
    },
    numbers: ['SQL Joins: Strict ACID', 'NoSQL Key-Value: <5ms', 'Vertical Limit: ~TB RAM'],
  },
  'day-09': {
    whenToUse: {
      tenglish: 'Single DB storage (1TB+) or write QPS limit daatinappudu shard key meeda horizontal split cheyyandi.',
      en: 'Shard horizontally once a single database primary hits write IOPS or multi-terabyte storage ceilings.',
    },
    whenNotToUse: {
      tenglish: 'Data < 500GB unnappudu Indexing + Read Replicas saripotayi — sharding cross-shard joins ni slow chestundi.',
      en: 'Avoid sharding early if Indexing + Read Replicas suffice — cross-shard joins are painful.',
    },
    numbers: ['Consistent Hashing: Minimal remap', 'Good Shard Key: High cardinality', 'Avoid: Hot-shard celebrities'],
  },
  'day-10': {
    whenToUse: {
      tenglish: 'Read-heavy workloads (10:1+ read:write ratio) like profiles, feeds, catalogs, and geo lookups.',
      en: 'Best for read-heavy workloads (10:1+ reads vs writes) with hot keys and predictable staleness tolerance.',
    },
    whenNotToUse: {
      tenglish: 'Write-once/never-reread data or strict real-time bank balances stale cache lo pettakandi.',
      en: 'Skip caching for write-heavy logs with zero reuse or strict real-time balance checks.',
    },
    numbers: ['Cache Hit: ~0.5–1ms', 'DB Miss: ~30–120ms', 'Target Hit Rate: >90%'],
  },
  'day-11': {
    whenToUse: {
      tenglish: 'Sub-millisecond reads, Tatkal/flash-sale atomic counters (DECR), rate limiting, & session stores.',
      en: 'Use Redis for atomic counters (INCR/DECR), sliding-window rate limits, leaderboards, and distributed locks.',
    },
    whenNotToUse: {
      tenglish: 'Cold multi-terabyte historical archives store cheyyadaniki expensive RAM vadakandi.',
      en: 'Do not use Redis as primary durable cold storage for multi-terabyte datasets.',
    },
    numbers: ['Single Redis: ~100K ops/s', '1M keys (~1KB): ~1GB RAM', 'Always set: TTL + maxmemory'],
  },
  'day-12': {
    whenToUse: {
      tenglish: 'Bursty traffic smooth cheyyadaniki, email/push/video jobs decouple cheyyadaniki, & retry pipelines ki.',
      en: 'Use queues to absorb burst spikes, decouple slow tasks, and guarantee at-least-once background delivery.',
    },
    whenNotToUse: {
      tenglish: 'User immediate UI response (login validation, balance check) kosam async queue lo wait cheyyakandi.',
      en: 'Avoid putting synchronous request-response steps (like auth validation) behind an async queue.',
    },
    numbers: ['Kafka: 1M+ msg/sec', 'Always add: Dead Letter Queue', 'Workers must be: Idempotent'],
  },
  'day-16': {
    whenToUse: {
      tenglish: 'Multiple stateless servers run chestunnappudu traffic split, SSL termination, & health checks kosam.',
      en: 'Essential whenever scaling horizontally across 2+ servers for failover, SSL termination, and routing.',
    },
    whenNotToUse: {
      tenglish: 'Single tiny internal tool ki extra LB hop avasaram ledu; stateful in-memory sessions avoid cheyyandi.',
      en: 'Avoid sticky sessions unless required — keep servers stateless using Redis session stores.',
    },
    numbers: ['Health Probe: Every 5–10s', 'L4 LB: Fastest TCP split', 'L7 LB: Path/Header smart routing'],
  },
  'day-20': {
    whenToUse: {
      tenglish: 'Distributed DB choose chesetappudu network partition lo CP (Consistency) or AP (Availability) decide avvadaniki.',
      en: 'Use CAP to explicitly trade off Consistency (CP for payments) vs Availability (AP for feeds) during network splits.',
    },
    whenNotToUse: {
      tenglish: 'Normal network lo P lekapovachu anukokandi — distributed systems lo partitions epudaina vastayi.',
      en: 'Never assume you can choose C+A while ignoring P; network partitions always happen in distributed systems.',
    },
    numbers: ['CP: Postgres/Spanner/Zookeeper', 'AP: Cassandra/Dynamo', 'Cross-region RTT: ~80–150ms'],
  },
  'day-30': {
    whenToUse: {
      tenglish: 'Global streaming: Control Plane (AWS microservices) + Data Plane (Open Connect ISP edge caches) split cheyyandi.',
      en: 'Separate lightweight Control Plane (metadata/auth) from heavy Data Plane (CDN edge video delivery).',
    },
    whenNotToUse: {
      tenglish: 'Raw 4K video chunks central origin server nunchi direct ga millions ki stream cheyyakandi.',
      en: 'Never serve raw video chunks straight from a central origin database/app server.',
    },
    numbers: ['Edge Offload: 90%+ ISP local', 'ABR Chunks: 2–4s segments', '1 hr 1080p: ~1.5–3 GB'],
  },
}

export function getInterviewCheatSheet(lesson: LessonData): InterviewCheatSheet {
  if (SPECIFIC_CHEATSHEETS[lesson.id]) return SPECIFIC_CHEATSHEETS[lesson.id]

  const chapterDefaults: Record<string, InterviewCheatSheet> = {
    fundamentals: {
      whenToUse: {
        tenglish: `${lesson.topic} ni clarity kosam small modular tiers ga design chesetappudu apply cheyyandi.`,
        en: `Apply ${lesson.topic} principles when structuring maintainable APIs, stateless compute, and clear scaling boundaries.`,
      },
      whenNotToUse: {
        tenglish: 'Unproven product ki premature complexity & unnecessary distributed layers add cheyyakandi.',
        en: 'Avoid introducing distributed complexity before traffic or team size justifies the operational cost.',
      },
      numbers: ['API Target p99: <200ms', 'Stateless Node: Easy scale-out', 'SLA 99.9%: ~8.7h downtime/yr'],
    },
    communication: {
      whenToUse: {
        tenglish: 'Client-to-server trust, API contracts, traffic protection, mariyu low-latency edge delivery kosam.',
        en: `Essential for securing edge traffic, enforcing contracts, and minimizing network round-trips with ${lesson.topic}.`,
      },
      whenNotToUse: {
        tenglish: 'Internal trusted private VPC calls meeda redundant external DNS/CDN round-trips pettakandi.',
        en: 'Avoid unnecessary external hops or heavy TLS handshakes inside trusted internal service meshes without pooling.',
      },
      numbers: ['TLS Handshake: 1–2 RTT', 'CDN Edge Hit: <20ms', 'Rate Limit State: Redis ~1ms'],
    },
    databases: {
      whenToUse: {
        tenglish: 'Read vs write ratio, consistency requirements, mariyu dataset growth analyze chesinappudu.',
        en: `Use ${lesson.topic} after measuring read/write ratios, index selectivity, and storage growth projections.`,
      },
      whenNotToUse: {
        tenglish: 'Every column meeda blind indexes petti write speed slow cheyyakandi; read traffic ki primary okkate vadakandi.',
        en: 'Avoid over-indexing write-heavy tables or scaling writes with read replicas alone.',
      },
      numbers: ['B-Tree Lookup: O(log N)', 'SSD Random Read: ~0.1–1ms', 'Read Replica Lag: 5–100ms'],
    },
    performance: {
      whenToUse: {
        tenglish: 'High-QPS endpoints, repeated hot reads, slow background tasks, or multi-server scaling kosam.',
        en: `Reach for ${lesson.topic} whenever p99 latency spikes, DB CPU saturates, or traffic bursts hit APIs.`,
      },
      whenNotToUse: {
        tenglish: 'Uncacheable unique user writes or tiny 10-RPS services lo premature async complexity vaddu.',
        en: 'Avoid caching unshared unique mutations or adding queues when simple synchronous execution takes <15ms.',
      },
      numbers: ['RAM Read: ~1ms (100x DB)', 'Async Queue: Non-blocking 202', '99.99% Uptime: 52m/yr max'],
    },
    distributed: {
      whenToUse: {
        tenglish: 'Multi-node systems lo network partitions, partial outages, mariyu cascading retries handle cheyyadaniki.',
        en: `Critical in multi-service architectures to survive partial outages, network splits, and cascading timeouts.`,
      },
      whenNotToUse: {
        tenglish: 'Simple single-database transactions lo unnecessary two-phase commits or heavy distributed consensus vaddu.',
        en: 'Avoid distributed consensus overhead when a single ACID database transaction solves the requirement.',
      },
      numbers: ['Circuit Open: Fast fail <1ms', 'Exponential Backoff + Jitter', 'Alert p99 + Error Rate'],
    },
    'real-world': {
      whenToUse: {
        tenglish: 'End-to-end interviews lo requirements (QPS/Storage) calculate chesi right building blocks combine cheyyandi.',
        en: `Combine edge caching, stateless APIs, async queues, and partitioned storage to meet ${lesson.topic} SLAs.`,
      },
      whenNotToUse: {
        tenglish: 'Write paths vs read paths confuse avvakandi — e.g. video upload (async) vs playback (CDN edge) separate cheyyandi.',
        en: 'Never mix heavy write/transcode pipelines into the synchronous user playback or read path.',
      },
      numbers: ['Read:Write Ratio ~100:1', 'Storage: Object Store + CDN', 'Hot Path: <50ms target'],
    },
  }

  return chapterDefaults[lesson.chapterId] ?? chapterDefaults.fundamentals
}

export interface BrokenPlaygroundChallenge {
  id: string
  title: string
  difficulty: 'Beginner' | 'Intermediate' | 'Interview'
  rps: number
  targetLatencyMs: number
  scenario: LocalizedString
  hint: LocalizedString
  requiredTypes: NodeType[]
  nodes: { id: string; type: NodeType; label: string; x: number; y: number }[]
  edges: { id: string; from: string; to: string }[]
}

export const BROKEN_PLAYGROUND_CHALLENGES: BrokenPlaygroundChallenge[] = [
  {
    id: 'tatkal-db-crash',
    title: 'Tatkal Ticket DB Meltdown',
    difficulty: 'Beginner',
    rps: 45000,
    targetLatencyMs: 40,
    scenario: {
      tenglish: '45,000 RPS spike direct ga okka Database meeda padindi! Latency 500ms+ ki vellindi. Redis Cache & Load Balancer add chesi DB ni kapadandi!',
      en: '45,000 RPS is hammering a single Server and Database directly (500ms+ lag). Add a Redis Cache + Load Balancer and connect them to drop latency under 40ms!',
    },
    hint: {
      tenglish: 'Palette nunchi "Redis Cache" mariyu "Load Balancer" add chesi Server/Client ki connect cheyyandi.',
      en: 'Add "Redis Cache" and "Load Balancer" from the left palette and connect them into the request path.',
    },
    requiredTypes: ['cache', 'loadbalancer'],
    nodes: [
      { id: 'c1-client', type: 'client', label: 'Tatkal Users', x: 140, y: 235 },
      { id: 'c1-srv', type: 'server', label: 'Booking API', x: 440, y: 235 },
      { id: 'c1-db', type: 'database', label: 'SQL Primary', x: 750, y: 235 },
    ],
    edges: [
      { id: 'c1-e1', from: 'c1-client', to: 'c1-srv' },
      { id: 'c1-e2', from: 'c1-srv', to: 'c1-db' },
    ],
  },
  {
    id: 'food-order-freeze',
    title: 'Flash Sale Checkout Freeze',
    difficulty: 'Intermediate',
    rps: 30000,
    targetLatencyMs: 55,
    scenario: {
      tenglish: 'Order API emails & rider dispatch sync ga wait chestondi — checkout freeze avtundi! Message Queue + Redis Cache add chesi speed cheyyandi.',
      en: 'Checkout API blocks synchronously on emails and notifications under 30K RPS. Add a Message Queue + Redis Cache so checkout replies fast!',
    },
    hint: {
      tenglish: '"Message Queue" mariyu "Redis Cache" add chesi Gateway/Server tho link cheyyandi.',
      en: 'Add a "Message Queue" for async jobs and "Redis Cache" for fast reads, then link them.',
    },
    requiredTypes: ['queue', 'cache'],
    nodes: [
      { id: 'c2-app', type: 'phone', label: 'Order App', x: 140, y: 235 },
      { id: 'c2-gw', type: 'gateway', label: 'API Gateway', x: 380, y: 235 },
      { id: 'c2-srv', type: 'server', label: 'Order Service', x: 600, y: 235 },
      { id: 'c2-db', type: 'database', label: 'Orders DB', x: 790, y: 340 },
    ],
    edges: [
      { id: 'c2-e1', from: 'c2-app', to: 'c2-gw' },
      { id: 'c2-e2', from: 'c2-gw', to: 'c2-srv' },
      { id: 'c2-e3', from: 'c2-srv', to: 'c2-db' },
    ],
  },
  {
    id: 'global-video-lag',
    title: 'Global Video Buffering Spike',
    difficulty: 'Interview',
    rps: 80000,
    targetLatencyMs: 35,
    scenario: {
      tenglish: '80,000 global viewers okka Origin Server & DB nunchi video chunks pull chestunnaru! CDN + Load Balancer + Redis Cache petti < 35ms teesukurandi.',
      en: '80,000 global viewers are pulling media directly from one Origin Server. Add a CDN, Load Balancer, and Redis Cache to reach <35ms!',
    },
    hint: {
      tenglish: '"CDN", "Load Balancer", mariyu "Redis Cache" add chesi graph lo connect cheyyandi.',
      en: 'Wire in a "CDN" for edge media, a "Load Balancer", and "Redis Cache".',
    },
    requiredTypes: ['cdn', 'loadbalancer', 'cache'],
    nodes: [
      { id: 'c3-tv', type: 'tv', label: 'Global Viewers', x: 130, y: 245 },
      { id: 'c3-srv', type: 'server', label: 'Origin Server', x: 465, y: 245 },
      { id: 'c3-db', type: 'database', label: 'Media Catalog', x: 775, y: 245 },
    ],
    edges: [
      { id: 'c3-e1', from: 'c3-tv', to: 'c3-srv' },
      { id: 'c3-e2', from: 'c3-srv', to: 'c3-db' },
    ],
  },
]
