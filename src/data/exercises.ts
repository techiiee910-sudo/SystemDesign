import type { ExerciseChallenge } from '../types/lesson'

export const DESIGN_EXERCISES: ExerciseChallenge[] = [
  {
    id: 'ex-url-shortener',
    title: 'Design a URL Shortener (bit.ly)',
    difficulty: 'Beginner',
    scenario: {
      tenglish: 'Oka long URL ni 7 characters lo shorten chesi, viral link ki millions of fast redirects handle cheyyali.',
      en: 'Convert long URLs into 7-character short links and serve millions of ultra-fast 302 redirects with click analytics.',
    },
    requirements: [
      'Generate collision-free 7-char Base62 short codes',
      'Sub-10ms redirect latency for popular viral links',
      'Persist mappings durably for years',
      'Protect against link-creation spam bots',
    ],
    availableComponents: [
      { id: 'client', label: 'Web Client', type: 'browser', description: 'Clicks short link or creates URL' },
      { id: 'gateway', label: 'API Gateway + Limiter', type: 'gateway', description: 'Rate limits creation spam & routes' },
      { id: 'server', label: 'Shortener Service', type: 'server', description: 'Base62 encoder & 302 redirect handler' },
      { id: 'cache', label: 'Redis Cache', type: 'cache', description: '1ms RAM lookup for hot links' },
      { id: 'db', label: 'Mapping Database', type: 'database', description: 'Durable shortCode -> longURL store' },
      { id: 'queue', label: 'Analytics Queue', type: 'queue', description: 'Async click-count tracking' },
    ],
    requiredComponentIds: ['gateway', 'server', 'cache', 'db'],
    recommendedConnections: [
      ['client', 'gateway'],
      ['gateway', 'server'],
      ['server', 'cache'],
      ['server', 'db'],
    ],
    explanation: {
      tenglish:
        'Super! Redirects reads-heavy (100:1) kabatti Redis Cache mandatory, API Gateway spam aaputundi, Shortener Service Base62 logic run chestundi, mariyu Database permanent links store chestundi.',
      en: 'A URL shortener is 100:1 read-heavy: API Gateway protects against spam, Shortener Service runs Base62 encoding, Redis Cache serves instant redirects, and Database persists mappings.',
    },
    relatedLessonId: 'day-26',
  },
  {
    id: 'ex-chat-app',
    title: 'Design a Real-Time Chat App (WhatsApp)',
    difficulty: 'Intermediate',
    scenario: {
      tenglish: 'Two users madhya instant chat messages, double ticks, mariyu offline unappudu message queuing design cheyyandi.',
      en: 'Architect instant 1-to-1 messaging with live delivery receipts and reliable offline message delivery.',
    },
    requirements: [
      'Instant bidirectional message push without polling',
      'Track online/offline presence',
      'Store messages if recipient is offline until reconnect',
      'Persist chat history durably',
    ],
    availableComponents: [
      { id: 'phone', label: 'Mobile Clients', type: 'phone', description: 'Sender & Receiver apps' },
      { id: 'gateway', label: 'WebSocket Gateway', type: 'gateway', description: 'Persistent two-way connections' },
      { id: 'server', label: 'Chat & Presence Service', type: 'server', description: 'Routes messages & tracks online state' },
      { id: 'cache', label: 'Redis Presence', type: 'cache', description: 'Fast lookup: Which gateway holds Bob?' },
      { id: 'queue', label: 'Offline Inbox Queue', type: 'queue', description: 'Buffers messages while offline' },
      { id: 'db', label: 'Message History DB', type: 'database', description: 'Sharded chat storage' },
    ],
    requiredComponentIds: ['gateway', 'server', 'queue', 'db'],
    recommendedConnections: [
      ['phone', 'gateway'],
      ['gateway', 'server'],
      ['server', 'queue'],
      ['server', 'db'],
    ],
    explanation: {
      tenglish:
        'Excellent! WebSocket Gateway live push istundi, Chat Service route chestundi, Offline Queue offline users kosam wait chestundi, mariyu DB messages save chestundi.',
      en: 'Persistent WebSocket Gateways keep live tunnels open, Chat Service routes via presence state, Offline Queue buffers disconnected users, and Sharded DB stores history.',
    },
    relatedLessonId: 'day-27',
  },
  {
    id: 'ex-food-delivery',
    title: 'Design a Food Delivery Backend (Swiggy/Zomato)',
    difficulty: 'Intermediate',
    scenario: {
      tenglish: 'Peak dinner rush lo order confirm ayyaka restaurant alert, rider matching, mariyu email invoice non-blocking ga jaragali.',
      en: 'Build a checkout pipeline that confirms orders instantly while notifying restaurants, matching riders, and generating invoices asynchronously.',
    },
    requirements: [
      'Instant checkout response under heavy dinner load',
      'Distribute traffic across multiple order servers',
      'Decouple slow notifications & rider matching via async workers',
      'Store orders & live restaurant status reliably',
    ],
    availableComponents: [
      { id: 'phone', label: 'Customer & Rider App', type: 'phone', description: 'Places order & tracks delivery' },
      { id: 'lb', label: 'Load Balancer', type: 'loadbalancer', description: 'Spreads dinner rush traffic' },
      { id: 'server', label: 'Order Service', type: 'server', description: 'Validates payment & creates order' },
      { id: 'queue', label: 'Kafka Order Queue', type: 'queue', description: 'Fan-out to Kitchen, Rider, Invoice' },
      { id: 'worker', label: 'Async Workers', type: 'worker', description: 'Rider matcher & notifier workers' },
      { id: 'db', label: 'Orders SQL DB', type: 'database', description: 'ACID order & payment records' },
    ],
    requiredComponentIds: ['lb', 'server', 'queue', 'worker', 'db'],
    recommendedConnections: [
      ['phone', 'lb'],
      ['lb', 'server'],
      ['server', 'db'],
      ['server', 'queue'],
      ['queue', 'worker'],
    ],
    explanation: {
      tenglish:
        'Great job! Load Balancer dinner traffic spread chestundi, Order Service ACID DB lo save chesi Kafka Queue ki push chestundi — Workers background lo restaurant & rider tasks complete chestayi.',
      en: 'Load Balancer distributes dinner surges, Order Service saves ACID orders to DB and emits events to Kafka Queue, and Workers handle rider matching and alerts without blocking checkout.',
    },
    relatedLessonId: 'day-12',
  },
  {
    id: 'ex-video-streaming',
    title: 'Design a Video Streaming Platform (YouTube/Netflix)',
    difficulty: 'Advanced',
    scenario: {
      tenglish: 'Creators upload chesina 4K videos ni 1080p/480p ga transcode chesi global users ki zero buffering tho stream cheyyali.',
      en: 'Transcode uploaded 4K videos into adaptive resolutions and deliver smooth low-latency playback to global viewers.',
    },
    requirements: [
      'Chunked video upload into durable storage',
      'Asynchronous transcoding workers (1080p, 720p, 360p)',
      'Global edge delivery close to viewers',
      'Fast metadata & recommendation APIs',
    ],
    availableComponents: [
      { id: 'tv', label: 'Viewer TV / Mobile', type: 'tv', description: 'Adaptive HLS playback client' },
      { id: 'server', label: 'Metadata API', type: 'server', description: 'Titles, comments & auth manifest' },
      { id: 'queue', label: 'Transcode Queue', type: 'queue', description: 'Schedules video chunk encoding' },
      { id: 'worker', label: 'Transcoder Workers', type: 'worker', description: 'Generates 1080p / 720p / 360p' },
      { id: 'cdn', label: 'Global Video CDN', type: 'cdn', description: 'Streams video segments from edge' },
      { id: 'db', label: 'Video Metadata DB', type: 'database', description: 'Stores video info & chunk URLs' },
    ],
    requiredComponentIds: ['server', 'queue', 'worker', 'cdn', 'db'],
    recommendedConnections: [
      ['tv', 'server'],
      ['server', 'db'],
      ['server', 'queue'],
      ['queue', 'worker'],
      ['worker', 'cdn'],
      ['cdn', 'tv'],
    ],
    explanation: {
      tenglish:
        'Awesome! Metadata API fast catalog istundi, Queue + Transcoder Workers background lo multiple qualities encode chestayi, mariyu Global CDN edge servers zero-buffering streaming istayi.',
      en: 'Metadata API + DB handle titles and auth, Queue + Transcoder Workers encode adaptive bitrates asynchronously, and the Global CDN streams segments right from the viewer’s local edge.',
    },
    relatedLessonId: 'day-29',
  },
]
