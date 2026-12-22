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
      tenglish: [
        'App motham down avtundi',
        'Gateway traffic ni Server B ki reroute chestundi',
        'User device direct ga DB ki connect avtundi',
      ],
      en: [
        'Entire app crashes for everyone',
        'Gateway reroutes traffic to Server B',
        'Client connects directly to Primary DB',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! Redundant servers + Gateway health checks valla zero downtime untundi.',
      en: 'Spot on! Redundant compute nodes allow the Gateway to isolate the fault and keep traffic moving.',
    },
  },
  'day-02': {
    question: {
      tenglish: 'Backend Server down ayyi respond avvakapothe, browser em chupistundi?',
      en: 'When the backend server goes down, what does the browser receive?',
    },
    options: {
      tenglish: [
        'HTML page cache lo nunchi auto generate avtundi',
        'Timeout / 503 Service Unavailable error',
        'Browser database ni direct ga read chestundi',
      ],
      en: [
        'Browser generates backend data itself',
        'Timeout / 503 Service Unavailable error',
        'Browser connects straight to storage',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Yes! Client kevalam request matrame pampagaladu — server lekapothe 503 error vastundi.',
      en: 'Right! Without a healthy server listening, the client gets a timeout or 503 error.',
    },
  },
  'day-03': {
    question: {
      tenglish: 'DNS fail ayithe leda expired/fake SSL certificate unte browser em chestundi?',
      en: 'If DNS fails or the server presents an expired/invalid TLS certificate, what does the browser do?',
    },
    options: {
      tenglish: [
        'Automatically plain HTTP lo password submit chestundi',
        'Old IP guess chesi server ni restart chestundi',
        'DNS error / red security warning chupinchi connection block chestundi',
      ],
      en: [
        'Silently downgrades to plain HTTP and sends your password',
        'Guesses a random IP and restarts the server',
        'Blocks the page with NXDOMAIN or a red TLS security warning',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Correct! Valid DNS lookup mariyu trusted TLS certificate lekapothe browser user ni protect chestundi.',
      en: 'Exactly! Without DNS resolution and a valid TLS cert, browsers refuse to leak user traffic.',
    },
  },
  'day-04': {
    question: {
      tenglish: 'UPI payment lo Bank ledger late ayyi API 504 Timeout isthe, safe behavior enti?',
      en: 'When the bank ledger times out with 504 Gateway Timeout during a UPI payment, what should the app do?',
    },
    options: {
      tenglish: [
        '"Payment Pending" status chupinchi idempotency key tho reconcile cheyyadam',
        'Response raledani user account nunchi 5 times money deduct cheyyadam',
        'Client ki 200 OK "Payment Success" ani fake receipt chupinchadam',
      ],
      en: [
        'Mark transaction "Pending" and reconcile safely using an idempotency key',
        'Blindly retry payment 5 times and deduct money multiple times',
        'Return 200 OK success immediately without checking the bank',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Spot on! 504 timeout ante money deduct ayyindo ledo confirm kadu — Pending + reconciliation double-charge ni aaputundi.',
      en: 'Correct! On a 504 timeout, marking Pending and reconciling with idempotency keys prevents double-charging.',
    },
  },
  'day-05': {
    question: {
      tenglish: 'Microservices lo Search service overload ayyi crash aithe, Orders & Payments em avtayi?',
      en: 'In a microservices architecture, if the Search service crashes under heavy load, what happens to Orders & Payments?',
    },
    options: {
      tenglish: [
        'Search down aithe motham app & checkout kuda crash avtayi',
        'Fault isolation valla Orders & Payments unaffected ga run avtayi',
        'Orders service automatic ga Search database ni delete chestundi',
      ],
      en: [
        'The entire checkout and order flow crashes immediately',
        'Fault isolation keeps Orders & Payments running normally',
        'Orders service wipes the Search database to free RAM',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Right! Independent deployment & separate processes valla oka service crash motham app ni down cheyyadu.',
      en: 'Yes! Independent services isolate failures so checkout stays online even when search degrades.',
    },
  },
  'day-06': {
    question: {
      tenglish: 'Millions writes/sec vache social feed lo heavy multi-table SQL joins pedithe em jarugutundi?',
      en: 'What breaks first if you force heavy multi-table SQL joins under millions of social feed writes/sec?',
    },
    options: {
      tenglish: [
        'Latency automatic ga 0.5ms ki taggutundi',
        'SQL table infinite RAM loki shift avtundi',
        'Lock contention valla latency spike ayi queries freeze avtayi',
      ],
      en: [
        'Query latency drops automatically to 0.5ms',
        'The SQL engine converts tables into an in-memory queue',
        'Lock contention causes latency spikes and stalled queries',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Correct! Rigid schemas & heavy joins extreme write scale lo bottleneck avtayi — anduke NoSQL or denormalization vadataru.',
      en: 'Spot on! Heavy joins and locks bottleneck high-write workloads, where NoSQL or denormalized reads shine.',
    },
  },
  'day-07': {
    question: {
      tenglish: '10M rows unna table meeda index lekunda WHERE query deploy cheste production lo em avtundi?',
      en: 'If a developer deploys an unindexed WHERE query on a 10M-row table under heavy traffic, what happens?',
    },
    options: {
      tenglish: [
        'Full table scan jarigi Database CPU 100% ki spike avtundi',
        'Database automatic ga B-Tree index create chesi 1ms lo reply istundi',
        'API Gateway query ni CDN nunchi serve chestundi',
      ],
      en: [
        'Full table scans saturate Disk I/O and spike DB CPU to 100%',
        'The database auto-builds a B-Tree in 1ms with zero impact',
        'The CDN serves the missing SQL rows from edge cache',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Exact! Index lekapothe prathi request million rows scan chesi DB ni freeze chestundi.',
      en: 'Exactly! Without an index, every request triggers an O(N) full scan and freezes the database.',
    },
  },
  'day-08': {
    question: {
      tenglish: 'Primary DB hardware fail ayyi crash aithe, Replication setup app ni ela online lo unchutundi?',
      en: 'When the Primary Database suffers a hardware crash, how does replication keep the system online?',
    },
    options: {
      tenglish: [
        'Users data motham malli type cheyyali',
        'Healthy Read Replica ni kotha Primary ga promote chestaru',
        'Browser localStorage Primary DB ga marutundi',
      ],
      en: [
        'Users must re-enter all lost records manually',
        'A healthy Read Replica is promoted to become the new Primary',
        'Client browsers take over as the primary write database',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! Automatic failover healthy Replica ni kotha Primary ga promote chesi high availability istundi.',
      en: 'Right! Automatic failover promotes a synced replica to Primary so writes and reads resume quickly.',
    },
  },
  'day-09': {
    question: {
      tenglish: 'Shard key lekunda Shard A & Shard C data ni join chese query pampithe enduku slow avtundi?',
      en: 'Why does a query without a shard key become slow in a sharded database?',
    },
    options: {
      tenglish: [
        'Router query ni skip chesi empty array return chestundi',
        'Shards anni merge ayyi okka monolith avtayi',
        'Scatter-gather valla router prathi shard ni scan cheyyalsi vastundi',
      ],
      en: [
        'The router skips the query and returns empty data',
        'All shards merge back into one server temporarily',
        'The router must scatter-gather and merge results across every shard',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Yes! Shard key leni queries anni shards ni hit chestayi — anduke high-cardinality shard key choose cheyyadam crucial.',
      en: 'Spot on! Cross-shard scatter-gather queries multiply latency and load across every partition.',
    },
  },
  'day-10': {
    question: {
      tenglish: 'Redis Cache sudden ga restart/flush ayyi empty aithe (Cache Stampede), em avtundi?',
      en: 'If Redis flushes all keys at once under heavy traffic (Cache Stampede), what happens next?',
    },
    options: {
      tenglish: [
        'Requests anni okesari Database meeda padathayi',
        'Users automatically offline mode ki veltharu',
        'Browser cache 1ms lo DB ni replace chestundi',
      ],
      en: [
        'All requests flood the Database simultaneously',
        'App switches to offline mode',
        'DNS answers all database queries',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Exact! Thousands of misses okesari DB ki velli spike create chestayi — anduke jittered TTL & locks vadataru.',
      en: 'Exactly! Simultaneous cache misses hammer the DB unless protected by request coalescing and jittered TTLs.',
    },
  },
  'day-11': {
    question: {
      tenglish: 'Tatkal booking lo user seat lock chesi payment madhyalo drop aithe, Redis aa seat ni ela release chestundi?',
      en: 'If a user locks a seat in Redis and abandons payment halfway, how does the seat return to the pool?',
    },
    options: {
      tenglish: [
        'Developer manual ga Redis restart cheyyali',
        'Redis key TTL expire ayyi seat automatic ga pool ki tirigi vastundi',
        'Aa seat permanently block ayi evariki dorakadu',
      ],
      en: [
        'An engineer must manually restart Redis',
        'The Redis key TTL expires and auto-releases the seat lock',
        'The seat stays locked forever until the event ends',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! TTL (Time-To-Live) unna Redis locks deadlocks lekunda expired seats ni automatic ga free chestayi.',
      en: 'Right! Attaching a TTL to every seat lock guarantees automatic cleanup if a user drops off.',
    },
  },
  'day-12': {
    question: {
      tenglish: 'Queue nunchi job teesukunna Invoice Emailer worker crash aithe, aa message em avtundi?',
      en: 'If the Invoice Emailer worker crashes mid-job after pulling from a Message Queue, what happens to the message?',
    },
    options: {
      tenglish: [
        'Message permanently delete ayi customer ki receipt radu',
        'Queue motham shutdown ayi kotha orders aaputundi',
        'Acknowledge avvananduku Queue message ni hold chesi inkoka worker ki retry chestundi',
      ],
      en: [
        'The message vanishes permanently and the invoice is lost',
        'The entire queue crashes and blocks new checkouts',
        'Without an ACK, the queue retains and retries it (or routes to a DLQ)',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Spot on! Worker ACK ivvakapothe Queue message ni delete cheyyadu — safe retry & Dead Letter Queue valla zero loss.',
      en: 'Exactly! Unacknowledged messages are re-queued for retry, with Dead Letter Queues catching poison pills.',
    },
  },
  'day-13': {
    question: {
      tenglish: 'Sync dependency down avvadaniki, Async background service down avvadaniki main difference enti?',
      en: 'What is the key difference between a Sync dependency failing vs an Async background service failing?',
    },
    options: {
      tenglish: [
        'Sync failure user request ni ventane fail chestundi; Async queue lo wait chesi retry avtundi',
        'Async failure valla user login page kuda open avvadu',
        'Renditiki difference ledu — rendu API response ni 30s freeze chestayi',
      ],
      en: [
        'Sync failures fail the user request immediately; Async jobs wait and retry quietly',
        'Async failures block the user browser from rendering anything',
        'Both behave identically and freeze the client request for 30s',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Correct! User wait cheyyani tasks ni Async cheyyadam valla background outages app UI ni break cheyyavu.',
      en: 'Right! Decoupling non-critical work asynchronously keeps user-facing APIs responsive during downstream hiccups.',
    },
  },
  'day-14': {
    question: {
      tenglish: 'Valid login token unna intern `/admin/delete` hit cheste API e status code return cheyyali?',
      en: 'When an authenticated intern tries to call `/admin/delete`, which HTTP status code enforces Authorization?',
    },
    options: {
      tenglish: [
        '401 Unauthorized (nuvvu evaro teliyadu)',
        '403 Forbidden (login valid kani admin role permission ledu)',
        '200 OK (logged-in user kabatti delete allow cheyyadam)',
      ],
      en: [
        '401 Unauthorized (identity unknown)',
        '403 Forbidden (authenticated, but lacks admin permission)',
        '200 OK (any valid login can run admin routes)',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Yes! AuthN (401) identity check chestundi; AuthZ (403) role/permissions check chestundi.',
      en: 'Correct! 401 means unauthenticated (who are you?), while 403 means forbidden by authorization policy.',
    },
  },
  'day-15': {
    question: {
      tenglish: 'Brute-force bot 5 wrong tries chesi token bucket 0 ki padithe, Rate Limiter ekkada block chestundi?',
      en: 'Once a brute-force bot empties its Token Bucket, where does the Rate Limiter stop the excess requests?',
    },
    options: {
      tenglish: [
        'Database query run ayyi password verify chesaka',
        'Backend server CPU 100% reach ayyaka',
        'Gateway/Edge daggare HTTP 429 Too Many Requests tho drop chestundi',
      ],
      en: [
        'After the database verifies the password hash',
        'Only after backend CPU reaches 100%',
        'At the gateway edge immediately with HTTP 429 Too Many Requests',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Exact! Edge daggare 429 return cheyyadam valla OTP/Auth service & DB meeda asalu load padadu.',
      en: 'Spot on! Rejecting at the gateway with HTTP 429 shields downstream compute and databases completely.',
    },
  },
  'day-16': {
    question: {
      tenglish: 'Load Balancer pool lo oka server freeze aithe, traffic routing ela marutundi?',
      en: 'When one server freezes inside a Load Balancer pool, how does the LB respond?',
    },
    options: {
      tenglish: [
        'Health check fail ayyi aa node ni pool nunchi remove chestundi',
        'Motham pool ni shutdown chestundi',
        'Half requests ni fail chestune untundi forever',
      ],
      en: [
        'Health checks fail and remove it from rotation',
        'All other servers shut down too',
        'It keeps routing 50% of users to the dead server forever',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Correct! Periodic health checks crashed node ni skip chesi healthy servers ki traffic pampistayi.',
      en: 'Correct! Failed health probes pull the broken node out of rotation within seconds.',
    },
  },
  'day-17': {
    question: {
      tenglish: 'Single giant Vertical server crash avvadaniki, Horizontal fleet lo oka node crash avvadaniki difference enti?',
      en: 'How does a single giant Vertical server crash compare to losing one node in a Horizontal fleet?',
    },
    options: {
      tenglish: [
        'Horizontal fleet lo okka node pothe motham app down avtundi',
        'Vertical crash = 100% outage; Horizontal lo remaining nodes traffic absorb chestayi',
        'Vertical server crash avvagane automatic ga 10 clones create chestundi',
      ],
      en: [
        'A horizontal fleet goes completely offline if one node drops',
        'Vertical crash = 100% outage; Horizontal fleet survives on remaining nodes',
        'A single vertical machine auto-clones itself into 10 nodes on crash',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Right! Vertical scaling lo Single Point of Failure (SPOF) untundi; Horizontal scaling fault tolerance istundi.',
      en: 'Yes! One vertical machine is a single point of failure, while horizontal fleets absorb node losses gracefully.',
    },
  },
  'day-18': {
    question: {
      tenglish: 'Mumbai CDN Edge PoP maintenance lo down unte, nearby user video request em avtundi?',
      en: 'If the Mumbai CDN Edge PoP goes down for maintenance, what happens to a nearby user’s video request?',
    },
    options: {
      tenglish: [
        'User ki permanent 404 Video Not Found error vastundi',
        'User manual ga VPN install chesi server IP change cheyyali',
        'Anycast routing automatic ga next closest Edge PoP (Chennai/Singapore) ki pampistundi',
      ],
      en: [
        'The user gets a permanent 404 error until Mumbai restarts',
        'Users must manually type a backup IP address',
        'Anycast routing shifts traffic transparently to the next closest PoP',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Correct! Anycast BGP routing failure ni seconds lo detect chesi nearby healthy PoP ki divert chestundi.',
      en: 'Spot on! Anycast automatically routes users to the nearest healthy edge location without client changes.',
    },
  },
  'day-19': {
    question: {
      tenglish: 'Distributed cluster lo oka node heartbeat aagipothe, remaining nodes consistency ni ela kapadutayi?',
      en: 'When one node in a distributed cluster stops sending heartbeats, how do the remaining nodes stay consistent?',
    },
    options: {
      tenglish: [
        'Healthy majority (Quorum) continue ayi avasaramaithe kotha leader elect chestundi',
        'Remaining nodes anni self-shutdown ayi cluster stop chestayi',
        'Prathi node independent leader ayi conflicting writes accept chestundi',
      ],
      en: [
        'The healthy majority maintains Quorum and elects a new leader if needed',
        'All surviving nodes shut down immediately to match the dead node',
        'Every surviving node declares itself leader and accepts conflicting writes',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Exact! Quorum (N/2 + 1) majority rule split-brain ni aaputundi mariyu cluster ni alive ga unchutundi.',
      en: 'Exactly! Quorum majority prevents split-brain while allowing the healthy majority to keep operating.',
    },
  },
  'day-20': {
    question: {
      tenglish: 'Network partition jariginappudu Bank ATM system CP badulu AP choose cheste em disaster jarugutundi?',
      en: 'During a network partition, what happens if a Bank ATM system chooses AP instead of CP?',
    },
    options: {
      tenglish: [
        'Users login avvadaniki 2 seconds extra wait chestaru',
        'Partition lo okate balance ni two places nunchi double-spend cheyyochu',
        'Database automatic ga free interest add chestundi',
      ],
      en: [
        'ATMs simply display a loading spinner for 2 extra seconds',
        'Two partitioned branches can let one user withdraw the same balance twice',
        'The partition heals automatically with zero stale data',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! Financial ledgers eppudu CP (Consistency over Availability) choose chestayi — wrong balance kanna temporary reject safe.',
      en: 'Right! Banking requires CP: rejecting a transaction during a split is far safer than double-spending.',
    },
  },
  'day-21': {
    question: {
      tenglish: 'Async replication lag valla konni seconds old value kanipisthe, e use case ki idi unacceptable?',
      en: 'When async replication lag causes a brief stale-read window, which use case cannot tolerate it?',
    },
    options: {
      tenglish: [
        'Instagram post like count chupinchadaniki',
        'YouTube video total views chupinchadaniki',
        'Bank wallet balance mariyu last-seat inventory check ki',
      ],
      en: [
        'Displaying a public Instagram post like count',
        'Showing approximate YouTube video view counts',
        'Checking a bank wallet balance or last-seat inventory',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Spot on! Social counts ki Eventual Consistency okay, kani money & limited inventory ki Strong Consistency kavali.',
      en: 'Exactly! Stale reads are harmless for social counters, but dangerous for money and scarce inventory.',
    },
  },
  'day-22': {
    question: {
      tenglish: 'Multi-AZ deployment lo Availability Zone A power cut valla down aithe, Global Router em chestundi?',
      en: 'In a Multi-AZ fault-tolerant setup, if Zone A loses power completely, what does the Global Router do?',
    },
    options: {
      tenglish: [
        'Healthy Zone B ki traffic ni instant failover chestundi',
        'Zone A power vachevaraku app motham maintenance mode lo pedutundi',
        'Users ni manual ga region URL marchukomani cheptundi',
      ],
      en: [
        'Instant failover shifts all incoming traffic to healthy Zone B',
        'Places the entire application into maintenance mode until Zone A returns',
        'Asks users to manually switch to a backup URL',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Yes! Multi-AZ redundancy valla okka data center poyina users ki zero outage anipistundi.',
      en: 'Correct! Multi-AZ redundancy ensures a full zone outage triggers automated failover with minimal disruption.',
    },
  },
  'day-23': {
    question: {
      tenglish: 'Payment API 5 times fail ayyi Circuit Breaker OPEN state ki velthe, next calls em avtayi?',
      en: 'After 5 failures trip a Circuit Breaker into the OPEN state, what happens to subsequent requests?',
    },
    options: {
      tenglish: [
        'Prathi call Payment API meeda 30s hang ayi server threads ni lock chestundi',
        'Breaker calls ni fast-fail chesi instant ga Fallback path ki route chestundi',
        'Circuit Breaker Database tables ni drop chestundi',
      ],
      en: [
        'Every call still waits 30s on the dead API and exhausts threads',
        'The breaker short-circuits calls and routes straight to Fallback',
        'The breaker clears the database to reduce latency',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Exact! OPEN breaker broken service ki time istundi & Order Service thread pool ni cascading crash nunchi kapadutundi.',
      en: 'Spot on! Tripping OPEN stops thread exhaustion, gives the failing service breathing room, and serves a fallback.',
    },
  },
  'day-24': {
    question: {
      tenglish: 'Account A ₹1000 debit ayyaka, Account B credit mundu server crash aithe ACID ela kapadutundi?',
      en: 'If the server crashes after debiting ₹1000 from Account A but before crediting Account B, how does ACID protect the money?',
    },
    options: {
      tenglish: [
        'Account A ₹1000 permanently lost avtundi',
        'Account B ki free ga ₹1000 add avtundi',
        'Atomicity automatic ROLLBACK run chesi Account A ₹1000 ni restore chestundi',
      ],
      en: [
        'The ₹1000 disappears permanently from the system',
        'Account B still receives ₹1000 without debiting Account A',
        'Atomicity triggers an automatic ROLLBACK, restoring Account A cleanly',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Correct! ACID Atomicity ante "All or Nothing" — half-finished transfer ni automatic rollback undo chestundi.',
      en: 'Exactly! Atomicity guarantees all-or-nothing execution via automatic ROLLBACK on mid-transaction failure.',
    },
  },
  'day-25': {
    question: {
      tenglish: 'Production lo p99 latency & error rate spike aithe, exact failing DB lock ni 30s lo ela kanukkovachu?',
      en: 'When an automated alert fires on a p99 latency and error spike, what pinpoints the exact failing query in seconds?',
    },
    options: {
      tenglish: [
        'Distributed Trace waterfall lo slowest/red span inspect cheyyadam',
        'Production servers anni okati tarvata okati restart cheyyadam',
        'Users social media lo report chesevaraku wait cheyyadam',
      ],
      en: [
        'Inspecting the Distributed Trace waterfall to spot the red/slow span',
        'Rebooting every microservice blindly until errors drop',
        'Waiting for customer support tickets to describe the bug',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Right! Metrics problem undani cheptayi; Traces exact e service/DB span slow ayyindo chupistayi.',
      en: 'Spot on! Alerts from metrics wake you up, and distributed traces pinpoint the exact bottleneck span.',
    },
  },
  'day-26': {
    question: {
      tenglish: 'URL Shortener lo Redis restart ayyi cache flush aithe, existing short links work avtaya?',
      en: 'In a URL Shortener, if Redis flushes or restarts empty, do existing short links still work?',
    },
    options: {
      tenglish: [
        'Avvavu — short links anni permanently expire avtayi',
        'Avunu — cache miss ayina Mapping DB nunchi fetch chesi Redis ni malli warm chestundi',
        'System kotha random destination URL ki redirect chestundi',
      ],
      en: [
        'No — every existing short URL breaks permanently',
        'Yes — cache misses fall back to the Mapping DB and repopulate Redis',
        'The service redirects users to a random homepage',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Correct! Redis kevalam speed kosam — durable Mapping DB fallback valla links eppatiki safe untayi.',
      en: 'Yes! Redis accelerates reads, while the persistent Mapping DB remains the durable source of truth.',
    },
  },
  'day-27': {
    question: {
      tenglish: 'Bob phone Airplane Mode lo unnappudu Alice message pampithe WhatsApp backend em chestundi?',
      en: 'When Alice sends a message while Bob’s phone is in Airplane Mode, how does WhatsApp handle delivery?',
    },
    options: {
      tenglish: [
        'Message drop chesi Alice ki permanent send failure chupistundi',
        'Alice phone screen ni Bob online vachevaraku lock chestundi',
        'Offline Inbox lo store chesi (1 Tick), Bob reconnect avvagane push chestundi',
      ],
      en: [
        'Drops the message and forces Alice to retype it later',
        'Blocks Alice’s app until Bob turns WiFi back on',
        'Stores it in the Offline Inbox (1 tick) and delivers on reconnect',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Exact! Store-and-forward Offline Inbox valla Alice ki 1 Tick (server received) vachi, Bob online ragane 2 Ticks avtayi.',
      en: 'Spot on! Store-and-forward queues hold the message safely (1 tick) and push it the moment Bob reconnects.',
    },
  },
  'day-28': {
    question: {
      tenglish: '50M followers unna celebrity post ki fan-out-on-write run chesthe queue crash avvakunda Instagram em chestundi?',
      en: 'How does Instagram prevent a write fan-out storm when a mega-celebrity with 50M followers posts?',
    },
    options: {
      tenglish: [
        'Mega-accounts ki Hybrid Pull-on-read mode use chesi feed cache ni protect chestundi',
        '50M followers accounts ni temporary ga logout chestundi',
        'Celebrity posts ni 24 hours tarvata database lo save chestundi',
      ],
      en: [
        'Routes mega-accounts through Hybrid Pull-on-read instead of pushing 50M writes',
        'Logs out all 50M followers temporarily to save bandwidth',
        'Delays saving celebrity posts to the database by 24 hours',
      ],
    },
    correctIndex: 0,
    feedback: {
      tenglish: 'Correct! Regular users ki Push, mega-celebrities ki Pull — ee Hybrid model fan-out storm ni aaputundi.',
      en: 'Right! The hybrid fan-out model pushes normal users’ posts and pulls mega-accounts on read.',
    },
  },
  'day-29': {
    question: {
      tenglish: '2GB YouTube video lo Chunk #42 encode chestunna worker crash aithe pipeline em chestundi?',
      en: 'If a transcoding worker crashes while encoding Chunk #42 of a 2GB YouTube video, what happens?',
    },
    options: {
      tenglish: [
        'Motham 2GB video ni Chunk #1 nunchi malli encode chestundi',
        'Aa okka 2-second Chunk #42 ni matrame inkoka worker ki retry istundi',
        'Video ni resolution tagginchi audio lekunda publish chestundi',
      ],
      en: [
        'Restarts encoding the entire 2GB video from Chunk #1',
        'Retries only that single 2-second Chunk #42 on another worker',
        'Publishes the video missing audio and half its frames',
      ],
    },
    correctIndex: 1,
    feedback: {
      tenglish: 'Spot on! Video ni small chunks ga split cheyyadam valla parallel speed & chunk-level fault recovery rendu vastayi.',
      en: 'Exactly! Splitting uploads into independent 2-second chunks makes retries fast and isolated.',
    },
  },
  'day-30': {
    question: {
      tenglish: 'Peak evening lo Netflix Personalization microservice crash aithe, video playback aagipothunda?',
      en: 'If Netflix’s Personalization microservice crashes during peak traffic, does video playback fail?',
    },
    options: {
      tenglish: [
        'Avunu — app open avvakunda 500 Internal Server Error chupistundi',
        'Search & Play buttons anni permanently disable avtayi',
        'Graceful degradation: cached popular rows chupinchi Open Connect dwara 4K playback continue chestundi',
      ],
      en: [
        'Yes — the entire app shows a 500 error screen',
        'Playback immediately stops for everyone streaming',
        'Graceful degradation shows cached popular rows while Open Connect streams 4K uninterrupted',
      ],
    },
    correctIndex: 2,
    feedback: {
      tenglish: 'Exact! Control Plane lo oka non-critical service fail ayina Data Plane (Open Connect) smooth playback istundi — Chaos Monkey tho idi test chestaru!',
      en: 'Spot on! Isolating the Control Plane from Open Connect keeps streaming resilient — verified continuously by Chaos Monkey.',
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
