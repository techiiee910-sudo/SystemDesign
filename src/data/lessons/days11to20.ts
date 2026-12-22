import { buildLessonFromBlueprint } from './lessonFactory'
import type { LessonData } from '../../types/lesson'

export const DAYS_11_TO_20: LessonData[] = [
  buildLessonFromBlueprint({
    day: 11,
    chapterId: 'performance',
    topic: 'Redis',
    example: 'IRCTC Tatkal booking',
    hook: {
      tenglish: 'Tatkal booking time lo thousands of requests ni ela handle chestaru?',
      en: 'How does IRCTC handle thousands of Tatkal requests per second at 10:00 AM?',
    },
    description: {
      tenglish: 'Redis single-threaded, atomic RAM data store — seat counts, locks, mariyu leaderboards ni sub-millisecond lo update chestundi.',
      en: 'Redis is an ultra-fast in-memory data store supporting atomic counters, distributed locks, and sub-millisecond reads.',
    },
    tags: ['Redis', 'In-Memory', 'Atomic Locks', 'IRCTC'],
    nodes: [
      { id: 'users', label: '100K Tatkal Users', sublabel: '10:00:00 AM', type: 'phone', x: 120, y: 245 },
      { id: 'api', label: 'Booking API', sublabel: 'Ticket Engine', type: 'server', x: 370, y: 245 },
      { id: 'redis', label: 'Redis RAM Store', sublabel: 'DECR seats:12A', type: 'cache', x: 605, y: 145 },
      { id: 'pg', label: 'Ticket Postgres', sublabel: 'Final PNR DB', type: 'database', x: 755, y: 345 },
    ],
    connections: [
      { id: 'c1', from: 'users', to: 'api', label: 'Book Seat' },
      { id: 'c2', from: 'api', to: 'redis', label: 'Atomic DECR', curveOffset: -15 },
      { id: 'c3', from: 'api', to: 'pg', label: 'Persist PNR', curveOffset: 15 },
    ],
    hookText: {
      tenglish: '10:00 AM sharp ki lakhs of passengers okesari "Book" nokkutaru. Okate last seat ni iddaru book cheskokunda ela aapali?',
      en: 'At 10:00 AM sharp, thousands click "Book" on the last berth simultaneously. How do you prevent double-booking without crashing the DB?',
    },
    hookPackets: [{ id: 'd11h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Book 10:00!', durationSec: 1.2, repeat: true }],
    problemTitle: { tenglish: 'Database Row Locks Melt Under Tatkal Surge', en: 'Disk Database Locks Collapse Under Burst Traffic' },
    problemText: {
      tenglish: 'Direct SQL table locks valla requests queue ayyi timeouts vastayi — double-booking or full crash jarugutundi.',
      en: 'Heavy SQL row-level locks queue up thousands of threads, causing timeouts and failed checkouts.',
    },
    problemNodeIds: ['users', 'api', 'pg'],
    problemErrorNodes: ['pg'],
    problemPackets: [{ id: 'd11p', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'Lock Contention', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Redis In-Memory Gatekeeper in Front of Postgres', en: 'Redis Handles Seat Counters & Locks in RAM' },
    archText: {
      tenglish: 'Redis RAM lo seat count ni store chestundi. Atomic DECR command okka millisecond lo seat reserve chestundi — tarvata PNR Postgres lo save avtundi.',
      en: 'Redis stores live seat inventory in RAM. Its atomic DECR command reserves the seat in <1ms before persisting the PNR to Postgres.',
    },
    archInsight: {
      tenglish: 'Redis single-threaded event loop atomic operations istundi — two users ki same seat eppudu velladu!',
      en: 'Redis executes commands atomically in memory, preventing race conditions on limited inventory.',
    },
    internalTitle: { tenglish: 'Atomic DECR + TTL Seat Lock', en: 'Atomic Decrement & 5-Min Payment Lock' },
    internalText: {
      tenglish: 'DECR seat_count >= 0 ayithe seat lock avtundi (TTL 5 mins). Count < 0 ayithe instant ga "Waiting List" cheptundi!',
      en: 'If Redis DECR returns >= 0, the user gets a 5-minute payment lock; otherwise, Redis instantly rejects with Waitlist.',
    },
    internalPackets: [
      { id: 'd11i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Book Berth', durationSec: 1.1, repeat: true },
      { id: 'd11i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'DECR seats', durationSec: 1.0, delaySec: 0.3, repeat: true },
      { id: 'd11i3', connectionId: 'c2', direction: 'reverse', signal: 'success', label: 'Seat #12 Locked', durationSec: 1.0, delaySec: 0.6, repeat: true },
    ],
    deeperTitle: { tenglish: 'Persist Confirmed PNR to Durable Postgres', en: 'Confirming Payment & Writing PNR to Disk' },
    deeperText: {
      tenglish: 'Payment success ayyaka Booking API Postgres DB lo permanent PNR record save chestundi.',
      en: 'Once payment succeeds, the API writes the permanent PNR record to Postgres while Redis handles the next rush.',
    },
    deeperPackets: [
      { id: 'd11d1', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'INSERT PNR', durationSec: 1.3, repeat: true },
      { id: 'd11d2', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Confirmed ✓', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    failureTitle: { tenglish: 'Payment Fail? TTL Expires & Seat Returns!', en: 'Unpaid Seat Lock Auto-Releases via TTL' },
    failureText: {
      tenglish: 'User payment madhyalo drop ayithe, 5-minute Redis TTL expire ayyi seat automatic ga pool ki tirigi vastundi.',
      en: 'If a user abandons checkout, the Redis TTL expires and automatically releases the seat back to the waiting pool.',
    },
    failureErrorNode: 'users',
    failureRecoveryNode: 'redis',
    failurePackets: [
      { id: 'd11f1', connectionId: 'c2', direction: 'reverse', signal: 'async', label: 'TTL Release', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Redis atomic memory operations valla IRCTC lanti burst booking systems smooth ga pani chestayi.',
      en: 'Redis combines sub-millisecond RAM speed with atomic locks to tame massive burst traffic.',
    },
    summaryPackets: [
      { id: 'd11s1', connectionId: 'c2', direction: 'forward', signal: 'success', label: '1ms Lock', durationSec: 1.2, repeat: true },
      { id: 'd11s2', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Save PNR', durationSec: 1.5, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd11-q1',
        question: { tenglish: 'Redis antha fast ga enduku untundi?', en: 'Why is Redis orders of magnitude faster than disk databases?' },
        options: { tenglish: ['Data RAM (In-Memory) lo store chestundi', 'Floppy disks vadutundi', 'HTML files delete chestundi', 'Network bypass chestundi'], en: ['It keeps data directly in RAM (in-memory)', 'It skips TCP/IP', 'It runs only in CSS', 'It compresses disks'] },
        correctIndex: 0,
        explanation: { tenglish: 'Redis primary data RAM lo untundi kabatti microsecond/millisecond latency istundi.', en: 'In-memory storage avoids slow disk seeks.' },
      },
      {
        id: 'd11-q2',
        question: { tenglish: 'Tatkal lo double-booking aapadaniki Redis lo em vadataru?', en: 'Which Redis capability prevents two users from booking the last seat?' },
        options: { tenglish: ['Atomic DECR & Distributed Lock', 'CSS z-index', 'Random delay', 'Browser Alert'], en: ['Atomic operations (DECR / SETNX locks)', 'Random sleep', 'LocalStorage', 'DNS TTL'] },
        correctIndex: 0,
        explanation: { tenglish: 'Atomic commands race conditions lekunda okkariki matrame seat lock chestayi.', en: 'Atomic Redis operations process one request at a time without race conditions.' },
      },
      {
        id: 'd11-q3',
        question: { tenglish: 'User payment cheyyakunda close cheste locked seat em avtundi?', en: 'What frees a held seat if the user abandons payment?' },
        options: { tenglish: ['Redis key TTL expiry', 'Server manual reboot', 'User phone call', 'Never freed'], en: ['Key TTL expiration', 'Manual DBA script', 'Full DB restart', 'Browser refresh'] },
        correctIndex: 0,
        explanation: { tenglish: 'TTL set cheyyadam valla time ayipogane lock automatic ga clear avtundi.', en: 'Expiring keys automatically release abandoned reservations.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 12,
    chapterId: 'performance',
    topic: 'Message Queues',
    example: 'Food delivery order processing',
    hook: {
      tenglish: 'Order place chesina ventane five different tasks ela start avtayi?',
      en: 'How do five different tasks kick off the instant you place a food order?',
    },
    description: {
      tenglish: 'Message Queue (Kafka/RabbitMQ) events ni buffer chesi Restaurant, Rider, Invoice, mariyu Analytics workers ki decouple chestundi.',
      en: 'A Message Queue buffers order events so Restaurant, Rider, Receipt, and Analytics workers process independently.',
    },
    tags: ['Message Queue', 'Kafka', 'Pub-Sub', 'Decoupling'],
    nodes: [
      { id: 'order-api', label: 'Order Service', sublabel: 'Publish Event', type: 'server', x: 135, y: 245 },
      { id: 'mq', label: 'Message Queue', sublabel: 'order.placed Topic', type: 'queue', x: 405, y: 245 },
      { id: 'kitchen', label: 'Kitchen Notifier', sublabel: 'Worker 1', type: 'worker', x: 705, y: 120 },
      { id: 'rider', label: 'Rider Matcher', sublabel: 'Worker 2', type: 'worker', x: 705, y: 250 },
      { id: 'receipt', label: 'Invoice Emailer', sublabel: 'Worker 3', type: 'worker', x: 705, y: 380 },
    ],
    connections: [
      { id: 'c1', from: 'order-api', to: 'mq', label: 'Push Event' },
      { id: 'c2', from: 'mq', to: 'kitchen', label: 'Consume', curveOffset: -16 },
      { id: 'c3', from: 'mq', to: 'rider', label: 'Consume' },
      { id: 'c4', from: 'mq', to: 'receipt', label: 'Consume', curveOffset: 16 },
    ],
    hookText: {
      tenglish: 'Swiggy lo "Place Order" kottagane 0.5 seconds lo "Order Confirmed!" vastundi — kani restaurant alert, rider search, SMS, invoice anni backend lo parallel ga start avtayi!',
      en: 'You tap "Place Order" and see "Confirmed!" in 500ms, yet restaurant alerts, rider matching, and PDF invoices all run reliably behind the scenes.',
    },
    hookPackets: [{ id: 'd12h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Order #881', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Anni 5 Tasks Direct ga Run Cheste User 12 Seconds Wait Cheyyali', en: 'Chaining 5 Synchronous Calls Makes Checkout Hang' },
    problemText: {
      tenglish: 'Email server slow unte food order confirm avvakunda user screen stuck avtundi! Tight coupling disaster avtundi.',
      en: 'If the invoice PDF service slows down, the entire food checkout hangs and times out.',
    },
    problemNodeIds: ['order-api', 'receipt'],
    problemErrorNodes: ['order-api', 'receipt'],
    problemPackets: [{ id: 'd12p', connectionId: 'c1', direction: 'forward', signal: 'error', label: '12s Blocked!', durationSec: 1.6, repeat: true }],
    archTitle: { tenglish: 'Producer → Message Queue → Independent Consumers', en: 'Decoupled Event-Driven Queue Pipeline' },
    archText: {
      tenglish: 'Order Service kevalam oka event Message Queue lo drop chesi user ki instant "Confirmed" cheptundi. Workers queue nundi tasks teeskuntayi.',
      en: 'Order Service publishes one "order.placed" event into the Queue and replies immediately. Independent consumers pull and process tasks.',
    },
    archInsight: {
      tenglish: 'Queue = Shock Absorber! Sudden festival rush vachina queue messages ni safe ga hold chestundi.',
      en: 'A Message Queue acts like a shock absorber, smoothing traffic spikes without dropping orders.',
    },
    internalTitle: { tenglish: 'Publishing Event & Parallel Fan-Out', en: 'One Event Triggers Multiple Workers' },
    internalText: {
      tenglish: 'Order #881 queue lo padagane Kitchen, Rider, mariyu Invoice workers parallel ga consume chestayi.',
      en: 'Once Order #881 enters the queue, Kitchen, Rider, and Invoice workers consume it concurrently.',
    },
    internalPackets: [
      { id: 'd12i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'order.placed', durationSec: 1.2, repeat: true },
      { id: 'd12i2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Ping Cafe', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd12i3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Find Rider', durationSec: 1.3, delaySec: 0.5, repeat: true },
      { id: 'd12i4', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'PDF Mail', durationSec: 1.3, delaySec: 0.6, repeat: true },
    ],
    deeperTitle: { tenglish: 'Backpressure & Retry Safety', en: 'Buffering Traffic Spikes Safely' },
    deeperText: {
      tenglish: 'Dinner peak hour lo 10x orders vachina Queue messages ni store cheskoni workers capacity batti steady ga process chestundi.',
      en: 'During dinner rush, the queue safely buffers thousands of messages so workers never crash under sudden load.',
    },
    deeperPackets: [
      { id: 'd12d1', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Buffered ✓', durationSec: 1.1, repeat: true },
      { id: 'd12d2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Rider Assigned', durationSec: 1.4, delaySec: 0.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Email Worker Down? Queue Holds Message Until Fixed!', en: 'Consumer Crash? Message Stays Safe for Retry' },
    failureText: {
      tenglish: 'Invoice Emailer crash ayina Queue message ni delete cheyyadu — worker restart ayyaka automatic ga retry chesi email pampistundi (Dead Letter Queue fallback tho).',
      en: 'If the Invoice worker crashes, the message stays queued and retries automatically once recovered — zero lost receipts!',
    },
    failureErrorNode: 'receipt',
    failureRecoveryNode: 'mq',
    failurePackets: [
      { id: 'd12f1', connectionId: 'c4', direction: 'forward', signal: 'error', label: 'Worker Down', durationSec: 1.4, repeat: true, bounceBack: true, bounceLabel: 'Re-queued!' },
      { id: 'd12f2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Kitchen OK', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Message Queues services ni decouple chesi speed, reliability, mariyu spike protection istayi.',
      en: 'Message Queues decouple producers from consumers, delivering instant user feedback and resilient background processing.',
    },
    summaryPackets: [
      { id: 'd12s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Publish', durationSec: 1.2, repeat: true },
      { id: 'd12s2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Worker 1', durationSec: 1.3, delaySec: 0.3, repeat: true },
      { id: 'd12s3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Worker 2', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    quiz: [
      {
        id: 'd12-q1',
        question: { tenglish: 'Message Queue main benefit enti?', en: 'What is the biggest advantage of using a Message Queue?' },
        options: {
          tenglish: ['Services decoupling & asynchronous spike buffering', 'CSS styling', 'Skipping HTTPS', 'Storing user passwords in URL'],
          en: ['Decoupling services and buffering spikes asynchronously', 'Rendering faster fonts', 'Replacing databases', 'Disabling auth'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Queue producer & consumer ni decouple chesi background processing & spike handling istundi.', en: 'Queues decouple producers from workers and absorb bursty workloads.' },
      },
      {
        id: 'd12-q2',
        question: { tenglish: 'Consumer worker crash ayithe queue lo unna message em avtundi?', en: 'What happens to a queued task if a consumer worker crashes mid-processing?' },
        options: {
          tenglish: ['Acknowledge avvadu kabatti malli retry avtundi', 'Permanent ga delete avtundi', 'User app uninstall avtundi', 'DNS reset avtundi'],
          en: ['It remains unacknowledged and is retried by another worker', 'It vanishes forever', 'The API Gateway crashes', 'It turns into HTML'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Acknowledge (ACK) raledante queue aa message ni vere worker ki re-deliver chestundi.', en: 'Without an ACK, the queue retains and retries the message safely.' },
      },
      {
        id: 'd12-q3',
        question: { tenglish: 'Fail ayina messages ni chivaraku inspection kosam ekkadiki pampistaru?', en: 'Where do repeatedly failing messages go for debugging?' },
        options: { tenglish: ['Dead Letter Queue (DLQ)', 'Trash Bin', 'Browser History', 'CDN Edge'], en: ['Dead Letter Queue (DLQ)', 'CSS Grid', 'LocalStorage', 'DNS Root'] },
        correctIndex: 0,
        explanation: { tenglish: 'Max retries ayyaka poison messages ni DLQ lo store chestaru.', en: 'Dead Letter Queues isolate poison messages after retry limits are exhausted.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 13,
    chapterId: 'performance',
    topic: 'Synchronous vs Asynchronous',
    example: 'OTP vs email receipt',
    hook: {
      tenglish: 'OTP ventane vastundi, email konchem late endhuku?',
      en: 'Why must an OTP arrive immediately while an email receipt can arrive 5 seconds later?',
    },
    description: {
      tenglish: 'Synchronous ante caller response kosam wait chestundi (OTP verify). Asynchronous ante fire-and-forget background lo nadustundi (Email PDF).',
      en: 'Synchronous calls block until completed (OTP verification); asynchronous calls hand off work to run in the background (email receipts).',
    },
    tags: ['Sync', 'Async', 'Latency', 'UX'],
    nodes: [
      { id: 'user', label: 'Checkout App', sublabel: 'User Waiting', type: 'phone', x: 130, y: 245 },
      { id: 'api', label: 'Auth & Order API', sublabel: 'Sync / Async Split', type: 'server', x: 390, y: 245 },
      { id: 'otp', label: 'OTP Verifier', sublabel: 'Blocking Sync', type: 'gateway', x: 685, y: 145 },
      { id: 'emailq', label: 'Email Worker', sublabel: 'Non-Blocking Async', type: 'queue', x: 685, y: 350 },
    ],
    connections: [
      { id: 'c1', from: 'user', to: 'api', label: 'Submit' },
      { id: 'c2', from: 'api', to: 'otp', label: 'Sync Wait', curveOffset: -15 },
      { id: 'c3', from: 'api', to: 'emailq', label: 'Async Fire', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'Login appudu OTP verify kakunda lopaliki vellalemu (Sync). Kani bill PDF email ravalante screen block cheyyalsina avasaram ledu (Async)!',
      en: 'You cannot log in until your OTP is verified (Sync). But you shouldn’t stare at a spinner waiting for a PDF receipt email (Async)!',
    },
    hookPackets: [{ id: 'd13h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Verify OTP', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Anni Tasks Synchronous ga Cheste UI Freeze Avtundi', en: 'Making Non-Critical Work Synchronous Freezes UX' },
    problemText: {
      tenglish: 'PDF generation + SMTP mail wait chestu API response hold cheste, user spinner chustu frustrated avtadu.',
      en: 'Blocking the HTTP response while generating PDFs and talking to SMTP servers causes slow timeouts.',
    },
    problemNodeIds: ['user', 'api', 'emailq'],
    problemErrorNodes: ['api'],
    problemPackets: [{ id: 'd13p', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'Waiting 8s...', durationSec: 1.7, repeat: true }],
    archTitle: { tenglish: 'Critical Path = Sync, Background Path = Async', en: 'Splitting Critical Sync Path from Background Async Path' },
    archText: {
      tenglish: 'OTP verification API direct wait chesi confirm chestundi (Sync). Receipt mail background queue ki velli return ayipotundi (Async).',
      en: 'Critical security checks stay synchronous; slow notifications run asynchronously in the background.',
    },
    archInsight: {
      tenglish: 'Ask yourself: "Does the user need this result RIGHT NOW to proceed?" Yes → Sync. No → Async.',
      en: 'Rule of thumb: if the user needs the result before moving forward, use Sync; otherwise, use Async.',
    },
    internalTitle: { tenglish: 'Synchronous Request-Wait-Response (OTP)', en: 'Synchronous Call Waits for Confirmation' },
    internalText: {
      tenglish: 'User OTP enter cheste API wait chesi exact True/False result vachaka matrame next screen open chestundi.',
      en: 'The API blocks cleanly for ~50ms until the OTP Verifier confirms valid code.',
    },
    internalPackets: [
      { id: 'd13i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'OTP 4921', durationSec: 1.2, repeat: true },
      { id: 'd13i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Check?', durationSec: 1.2, delaySec: 0.3, repeat: true },
      { id: 'd13i3', connectionId: 'c2', direction: 'reverse', signal: 'success', label: 'Valid ✓', durationSec: 1.2, delaySec: 0.7, repeat: true },
    ],
    deeperTitle: { tenglish: 'Asynchronous Fire-and-Forget (Email Receipt)', en: 'Async Task Returns Immediately to User' },
    deeperText: {
      tenglish: 'Payment ayyaka API purple async packet Email Worker ki pampi user ki instant "Done!" chupistundi — mail 3s tarvata vastundi.',
      en: 'API hands off the receipt job to the purple async worker and returns "Done!" immediately.',
    },
    deeperPackets: [
      { id: 'd13d1', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Send PDF Later', durationSec: 1.5, repeat: true },
      { id: 'd13d2', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Instant OK!', durationSec: 1.0, delaySec: 0.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Sync Dependency Timeout vs Async Resilience', en: 'Sync Failure Blocks User; Async Retries Quietly' },
    failureText: {
      tenglish: 'Sync service down ayithe user ki immediate error vastundi. Async mail service down ayina user experience break avvadu — tarvata retry chestundi.',
      en: 'A downed Sync dependency fails the user request right away, whereas an Async failure retries silently without blocking the user.',
    },
    failureErrorNode: 'otp',
    failureRecoveryNode: 'emailq',
    failurePackets: [
      { id: 'd13f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'SMS Slow', durationSec: 1.4, repeat: true },
      { id: 'd13f2', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Queued OK', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Right places lo Sync mariyu Async combine cheste apps fast ga mariyu reliable ga untayi.',
      en: 'Combining Sync for instant decisions and Async for background work gives users snappy, reliable apps.',
    },
    summaryPackets: [
      { id: 'd13s1', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Sync OTP', durationSec: 1.3, repeat: true },
      { id: 'd13s2', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Async Mail', durationSec: 1.5, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd13-q1',
        question: { tenglish: 'User immediate result kosam wait cheyalsina operation edi?', en: 'Which operation MUST be synchronous?' },
        options: { tenglish: ['Login OTP Verification', 'Weekly analytics report', 'PDF receipt email', 'Video thumbnail resize'], en: ['Login OTP / password verification', 'Weekly analytics export', 'Receipt email sending', 'Nightly backup'] },
        correctIndex: 0,
        explanation: { tenglish: 'User lopaliki ravalo ledo teliyalante OTP verification sync lo immediate ga avvali.', en: 'Login cannot proceed without verifying credentials synchronously.' },
      },
      {
        id: 'd13-q2',
        question: { tenglish: 'Async processing valla user ki em benefit?', en: 'How does asynchronous processing improve user experience?' },
        options: { tenglish: ['Slow tasks kosam screen freeze avvakunda instant feedback vastundi', 'Internet off avtundi', 'Password marutundi', 'Zero servers vadataru'], en: ['Users get instant responses instead of waiting on slow tasks', 'Turns off encryption', 'Uses zero RAM', 'Skips authentication'] },
        correctIndex: 0,
        explanation: { tenglish: 'Heavy work background lo nadustundi kabatti UI snappy ga untundi.', en: 'Offloading slow tasks keeps UI responses crisp and fast.' },
      },
      {
        id: 'd13-q3',
        question: { tenglish: 'Synchronous call lo downstream service slow unte em avtundi?', en: 'What happens to a synchronous caller if the downstream service hangs?' },
        options: { tenglish: ['Caller kooda block/timeout avtundi', 'Automatic speed up', 'Cache hit avtundi', 'Nothing'], en: ['The caller thread waits and may time out too', 'Speed doubles', 'Cache auto-warms', 'No impact'] },
        correctIndex: 0,
        explanation: { tenglish: 'Sync calls wait chestayi kabatti slow dependency caller ni kooda stall chestundi.', en: 'Synchronous calls block the caller until a response or timeout occurs.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 14,
    chapterId: 'communication',
    topic: 'Authentication vs Authorization',
    example: 'Google Login and office access cards',
    hook: {
      tenglish: 'Login ayina prathi person ki anni permissions untaya?',
      en: 'Once you log in, should you automatically have permission to access everything?',
    },
    description: {
      tenglish: 'Authentication = "Nuvvu evaru?" (Identity check). Authorization = "Neeku em access undi?" (Permissions check).',
      en: 'Authentication proves who you are (ID badge). Authorization decides which rooms and actions you are allowed to access.',
    },
    tags: ['AuthN', 'AuthZ', 'JWT', 'RBAC', 'Security'],
    nodes: [
      { id: 'emp', label: 'User / Employee', sublabel: 'Login + Token', type: 'client', x: 125, y: 245 },
      { id: 'authn', label: 'AuthN (Google SSO)', sublabel: '401 If Invalid', type: 'gateway', x: 375, y: 155 },
      { id: 'authz', label: 'AuthZ (RBAC Gate)', sublabel: '403 If Forbidden', type: 'server', x: 590, y: 255 },
      { id: 'admin', label: 'Admin Vault', sublabel: 'Restricted Data', type: 'database', x: 780, y: 255 },
    ],
    connections: [
      { id: 'c1', from: 'emp', to: 'authn', label: '1. Who are you?', curveOffset: -14 },
      { id: 'c2', from: 'authn', to: 'authz', label: '2. JWT Token' },
      { id: 'c3', from: 'authz', to: 'admin', label: '3. Role == Admin?' },
    ],
    hookText: {
      tenglish: 'Mee office main gate lo ID card chupinchi lopaliki vellaru (Authentication). Kani aa ID card tho CEO server room open avtunda? Ledu! Adi Authorization.',
      en: 'Your office badge gets you past the front lobby (Authentication). Can that same badge open the finance vault? No — that’s Authorization.',
    },
    hookPackets: [{ id: 'd14h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'ID Card', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'AuthN Untey Saripodu — Missing AuthZ = Data Leak!', en: 'Broken Authorization Lets Any User Read Admin Data' },
    problemText: {
      tenglish: 'Login ayina regular user URL lo `/admin/users` type cheste check cheyyakapothe company data leak avtundi!',
      en: 'If an endpoint only checks "is logged in?" without checking roles, any regular user could delete admin records.',
    },
    problemNodeIds: ['emp', 'authz', 'admin'],
    problemErrorNodes: ['admin'],
    problemPackets: [{ id: 'd14p', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'Role Bypassed!', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'Two-Gate Security: AuthN First, AuthZ Second', en: 'Two-Stage Security: Verify Identity, Then Permissions' },
    archText: {
      tenglish: 'Mundu Google SSO / Password tho identity verify chesi signed JWT Token istaru. Prathi API call lo RBAC gate role check chestundi.',
      en: 'First, AuthN issues a signed JWT proving identity. Next, every protected route passes through AuthZ (RBAC) to check permissions.',
    },
    archInsight: {
      tenglish: '401 Unauthorized = Nuvvu evaro telidu (Login avvu). 403 Forbidden = Nuvvu evaro telusu, kani neeku ikkada permission ledu!',
      en: 'HTTP 401 = Who are you? (Not logged in). HTTP 403 = I know who you are, and you are NOT allowed here.',
    },
    internalTitle: { tenglish: 'Step 1: Google Login Issues JWT Token', en: 'AuthN Verifies Credentials & Signs JWT' },
    internalText: {
      tenglish: 'User valid credentials iste AuthN server signed JWT token (userId + role: "intern") return chestundi.',
      en: 'AuthN validates the user via OAuth/SSO and issues a tamper-proof JWT carrying user ID and roles.',
    },
    internalPackets: [
      { id: 'd14i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'OAuth Login', durationSec: 1.3, repeat: true },
      { id: 'd14i2', connectionId: 'c1', direction: 'reverse', signal: 'success', label: 'JWT Signed', durationSec: 1.3, delaySec: 0.6, repeat: true },
    ],
    deeperTitle: { tenglish: 'Step 2: RBAC Checks Role Before Vault Access', en: 'AuthZ Evaluates Role-Based Access Control' },
    deeperText: {
      tenglish: 'Token lo `role: "admin"` unte AuthZ Admin Vault open chestundi — role match kakapothe block chestundi.',
      en: 'AuthZ inspects the JWT claims and allows access to Admin Vault only if the user holds the required permission.',
    },
    deeperPackets: [
      { id: 'd14d1', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'role: admin', durationSec: 1.3, repeat: true },
      { id: 'd14d2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Access Granted', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    failureTitle: { tenglish: '403 Forbidden: Intern Tries to Open Admin Vault', en: '403 Forbidden Blocks Unauthorized Role' },
    failureText: {
      tenglish: 'Logged-in intern `/admin/delete` try cheste, AuthZ Gate 403 Forbidden tho safe ga block chestundi.',
      en: 'When an authenticated intern tries an admin action, AuthZ rejects the request with HTTP 403 Forbidden.',
    },
    failureErrorNode: 'authz',
    failureRecoveryNode: 'admin',
    failurePackets: [
      { id: 'd14f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'role: intern', durationSec: 1.3, repeat: true, bounceBack: true, bounceLabel: '403 Denied' },
    ],
    summaryText: {
      tenglish: 'AuthN identity confirm chestundi; AuthZ least-privilege access enforce chestundi.',
      en: 'Authentication establishes identity; Authorization enforces least-privilege access control.',
    },
    summaryPackets: [
      { id: 'd14s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'AuthN', durationSec: 1.3, repeat: true },
      { id: 'd14s2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'JWT', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd14s3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'AuthZ OK', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd14-q1',
        question: { tenglish: '"Nuvvu evaru?" ani check chesedi edi?', en: 'Which process verifies "Who are you?"' },
        options: { tenglish: ['Authentication (AuthN)', 'Authorization (AuthZ)', 'Caching', 'Sharding'], en: ['Authentication (AuthN)', 'Authorization (AuthZ)', 'Sharding', 'CDN'] },
        correctIndex: 0,
        explanation: { tenglish: 'Authentication identity verify chestundi (login/password/SSO).', en: 'Authentication proves identity.' },
      },
      {
        id: 'd14-q2',
        question: { tenglish: 'Logged-in user ki permission leni page open cheste ye HTTP code ravali?', en: 'Which HTTP status code means "logged in, but lacks permission"?' },
        options: { tenglish: ['403 Forbidden', '200 OK', '404 Not Found', '301 Redirect'], en: ['403 Forbidden', '200 OK', '302 Found', '502 Bad Gateway'] },
        correctIndex: 0,
        explanation: { tenglish: '401 unauthenticated; 403 authenticated kani permission ledu.', en: '403 Forbidden denies an authenticated user lacking the required role.' },
      },
      {
        id: 'd14-q3',
        question: { tenglish: 'RBAC full form enti?', en: 'What does RBAC stand for?' },
        options: { tenglish: ['Role-Based Access Control', 'Random Backup Cache', 'Redis API Bridge', 'Routing Block Control'], en: ['Role-Based Access Control', 'Redis Binary Cache', 'Root Browser Control', 'Remote API Cluster'] },
        correctIndex: 0,
        explanation: { tenglish: 'RBAC users ki roles (Admin, Editor, Viewer) assign chesi permissions control chestundi.', en: 'Role-Based Access Control ties permissions to named roles.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 15,
    chapterId: 'communication',
    topic: 'Rate Limiting',
    example: 'Too many OTP attempts',
    hook: {
      tenglish: 'OTP three times wrong enter chesthe block endhuku?',
      en: 'Why do apps block you after too many wrong OTP or login attempts?',
    },
    description: {
      tenglish: 'Rate Limiter oka user/IP certain time lo enni requests pampagalaro limit chesi bots & DDoS attacks nundi system ni kapadutundi.',
      en: 'A Rate Limiter caps how many requests a client can send in a time window, stopping brute-force bots and DDoS floods.',
    },
    tags: ['Rate Limiting', 'Token Bucket', '429', 'Security'],
    nodes: [
      { id: 'bot', label: 'User / Bot', sublabel: '1000 req/min', type: 'client', x: 130, y: 245 },
      { id: 'limiter', label: 'Rate Limiter', sublabel: 'Token Bucket (Redis)', type: 'gateway', x: 425, y: 245 },
      { id: 'otp-svc', label: 'OTP Auth Service', sublabel: 'Protected Core', type: 'server', x: 740, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'bot', to: 'limiter', label: 'Attempts' },
      { id: 'c2', from: 'limiter', to: 'otp-svc', label: 'Allowed Traffic' },
    ],
    hookText: {
      tenglish: 'Hackers bot scripts tho 10,000 OTP combinations second lo try cheyyochu! Rate Limiting lekapothe mee account 2 seconds lo hack avtundi.',
      en: 'A bot script can guess 10,000 4-digit OTPs in seconds unless a Rate Limiter stops excessive attempts at the door.',
    },
    hookPackets: [{ id: 'd15h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'OTP #0001..9999', durationSec: 1.1, repeat: true }],
    problemTitle: { tenglish: 'Brute-Force Bots & SMS Cost Explosion', en: 'Unthrottled Requests Drain SMS Budget & Servers' },
    problemText: {
      tenglish: 'Bots flood cheste server CPU burn avtundi, real users ki slow avtundi, mariyu SMS bills lakhs loki veltayi.',
      en: 'Without limits, bots brute-force accounts, inflate SMS/compute costs, and starve legitimate users.',
    },
    problemNodeIds: ['bot', 'otp-svc'],
    problemErrorNodes: ['otp-svc'],
    problemPackets: [{ id: 'd15p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Brute Flood!', durationSec: 1.1, repeat: true }],
    archTitle: { tenglish: 'Token Bucket Rate Limiter at the API Gateway', en: 'Token Bucket Counter in Front of Services' },
    archText: {
      tenglish: 'Prathi user/IP ki bucket lo 5 tokens untayi. Prathi attempt 1 token teesukuntundi. Bucket empty ayithe 429 Too Many Requests return chestundi!',
      en: 'Each user IP gets a bucket of tokens (e.g., 5/min). Every request spends 1 token; empty buckets get HTTP 429.',
    },
    archInsight: {
      tenglish: 'HTTP 429 Too Many Requests = "Konchem wait chesi tarvata try cheyyandi!"',
      en: 'HTTP 429 signals clients to slow down while protecting backend databases and APIs.',
    },
    internalTitle: { tenglish: 'Within Limit: Tokens Available → Allowed ✓', en: 'Normal User Passes Within Token Budget' },
    internalText: {
      tenglish: 'Normal user 1–3 attempts lo token untundi kabatti OTP Service varaku safe ga veltundi.',
      en: 'Normal users spend 1 token per try and pass cleanly to the OTP Auth Service.',
    },
    internalPackets: [
      { id: 'd15i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Try #1 (4 left)', durationSec: 1.3, repeat: true },
      { id: 'd15i2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Allowed ✓', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    deeperTitle: { tenglish: 'Redis Sliding Window Tracks Distributed Traffic', en: 'Redis Tracks Counters Across Multiple Gateways' },
    deeperText: {
      tenglish: 'Multiple API servers unna kooda, anni servers oka shared Redis counter check chesi accurate global limit enforce chestayi.',
      en: 'Gateways share counters in Redis so attackers cannot bypass limits by hitting a different server instance.',
    },
    deeperPackets: [
      { id: 'd15d1', connectionId: 'c1', direction: 'forward', signal: 'async', label: 'INCR ip:1.2.3.4', durationSec: 1.2, repeat: true },
    ],
    failureTitle: { tenglish: 'Limit Exceeded → HTTP 429 Blocked at Edge!', en: 'Bucket Empty → HTTP 429 Drops Excess Traffic' },
    failureText: {
      tenglish: '5 wrong tries tarvata tokens 0 avtayi. Limiter gate daggare 429 Blocked return chestundi — OTP Service 100% safe untundi.',
      en: 'Once tokens hit zero, the Rate Limiter rejects extra calls with HTTP 429 right at the gateway — OTP Service stays untouched.',
    },
    failureErrorNode: 'bot',
    failureRecoveryNode: 'otp-svc',
    failurePackets: [
      { id: 'd15f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Try #6', durationSec: 1.1, repeat: true, bounceBack: true, bounceLabel: '429 Blocked' },
    ],
    summaryText: {
      tenglish: 'Rate Limiting security, cost control, mariyu fair availability ki indispensable shield.',
      en: 'Rate Limiting shields APIs from brute-force bots, abuse, and accidental traffic storms.',
    },
    summaryPackets: [
      { id: 'd15s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Check Limit', durationSec: 1.3, repeat: true },
      { id: 'd15s2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Safe Pass', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd15-q1',
        question: { tenglish: 'Rate limit exceed ayinappudu API return chese HTTP status code edi?', en: 'Which HTTP status code indicates a request was rate limited?' },
        options: { tenglish: ['429 Too Many Requests', '200 OK', '404 Not Found', '201 Created'], en: ['429 Too Many Requests', '200 OK', '301 Moved', '404 Not Found'] },
        correctIndex: 0,
        explanation: { tenglish: 'HTTP 429 client limit cross ayyindi ani cheptundi.', en: '429 Too Many Requests tells clients they exceeded their allowed quota.' },
      },
      {
        id: 'd15-q2',
        question: { tenglish: 'Token Bucket algorithm lo burst traffic ela handle avtundi?', en: 'How does the Token Bucket algorithm work?' },
        options: {
          tenglish: ['Steady rate lo tokens add avtayi; request okka token spend chestundi', 'All requests block chestundi', 'Server delete chestundi', 'Passwords plain text lo pampistundi'],
          en: ['Tokens refill at a steady rate; each request consumes a token', 'Blocks every user forever', 'Uses DNS records', 'Encrypts HTML'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Bucket capacity varaku tokens save ayyi steady rate lo refill avtayi.', en: 'Tokens accumulate up to bucket capacity and refill at a fixed rate.' },
      },
      {
        id: 'd15-q3',
        question: { tenglish: 'Multiple servers unappudu rate limit counts ekkada store chestaru?', en: 'Where should rate-limit counters live when running multiple API Gateway servers?' },
        options: { tenglish: ['Shared Redis cluster lo', 'Local server RAM lo matrame', 'User browser CSS lo', 'GitHub repo lo'], en: ['A shared central Redis store', 'Each server’s private local memory only', 'Browser cookies', 'Static JSON file'] },
        correctIndex: 0,
        explanation: { tenglish: 'Shared Redis valla anni servers ki accurate total request count telustundi.', en: 'Shared Redis ensures accurate global limits across all gateway instances.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 16,
    chapterId: 'performance',
    topic: 'Load Balancing',
    example: 'Toll plaza lanes',
    hook: {
      tenglish: 'Crores of users ni multiple servers madhya ela distribute chestaru?',
      en: 'How are crores of incoming users distributed evenly across multiple servers?',
    },
    description: {
      tenglish: 'Load Balancer highway toll plaza la pani chestundi — empty lane chusi incoming traffic ni healthy backend servers ki share chestundi.',
      en: 'A Load Balancer acts like a smart highway toll plaza, spreading incoming traffic across healthy backend servers.',
    },
    tags: ['Load Balancer', 'Round Robin', 'Health Checks', 'HA'],
    nodes: [
      { id: 'users', label: 'Crores of Users', sublabel: 'Incoming Traffic', type: 'browser', x: 115, y: 245 },
      { id: 'lb', label: 'Load Balancer', sublabel: 'Round Robin / Least Conn', type: 'loadbalancer', x: 380, y: 245 },
      { id: 's1', label: 'Server Node 1', sublabel: '33% Traffic', type: 'server', x: 700, y: 115 },
      { id: 's2', label: 'Server Node 2', sublabel: '33% Traffic', type: 'server', x: 700, y: 250 },
      { id: 's3', label: 'Server Node 3', sublabel: '33% Traffic', type: 'server', x: 700, y: 385 },
    ],
    connections: [
      { id: 'c0', from: 'users', to: 'lb', label: 'All Requests' },
      { id: 'c1', from: 'lb', to: 's1', label: 'Lane 1', curveOffset: -16 },
      { id: 'c2', from: 'lb', to: 's2', label: 'Lane 2' },
      { id: 'c3', from: 'lb', to: 's3', label: 'Lane 3', curveOffset: 16 },
    ],
    hookText: {
      tenglish: 'Highway meeda 10 lanes unna anni cars Lane 1 lo matrame nilabadithe jam avtundi! Toll attendant cars ni Lanes 1, 2, 3 lo divide cheyyali.',
      en: 'Even with 3 server lanes, if every car enters Lane 1, traffic grinds to a halt. Someone has to direct cars evenly!',
    },
    hookPackets: [{ id: 'd16h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'All to #1!', durationSec: 1.2, repeat: true }],
    problemTitle: { tenglish: 'Traffic Distribution Lekapothe Oka Server Melt, Migathavi Idle!', en: 'Without Load Balancing, One Node Melts While Others Sit Idle' },
    problemText: {
      tenglish: 'Direct IP ki connect ayithe okka server 100% traffic teeskoni crash avtundi, migatha 2 servers free ga kurchuntayi.',
      en: 'Hardcoding one server IP overloads a single node while extra capacity sits unused.',
    },
    problemNodeIds: ['users', 'lb', 's1'],
    problemErrorNodes: ['s1'],
    problemPackets: [{ id: 'd16p', connectionId: 'c1', direction: 'forward', signal: 'error', label: '100% Load!', durationSec: 1.2, repeat: true }],
    archTitle: { tenglish: 'Load Balancer Distributes Across Server Pool', en: 'Load Balancer Distributes Requests Across Pool' },
    archText: {
      tenglish: 'Users kevalam Load Balancer IP tho matladutaru. LB internal ga Round Robin (1→2→3) or Least Connections tho packets distribute chestundi.',
      en: 'Clients connect to the Load Balancer, which spreads packets across Nodes 1, 2, and 3 using Round Robin or Least Connections.',
    },
    archInsight: {
      tenglish: 'Round Robin = Turn by turn (1, 2, 3, 1, 2, 3). Least Connections = Takkuva busy ga unna server ki pampadam.',
      en: 'Round Robin rotates evenly; Least Connections picks whichever server currently has the fewest active requests.',
    },
    internalTitle: { tenglish: 'Round Robin Distribution in Action', en: 'Round Robin Alternating Across Nodes 1, 2, 3' },
    internalText: {
      tenglish: 'Req 1 → Node 1, Req 2 → Node 2, Req 3 → Node 3! Prathi server ki equal 33% workload vastundi.',
      en: 'Request 1 goes to Node 1, Request 2 to Node 2, Request 3 to Node 3 — smooth 33% utilization everywhere.',
    },
    internalPackets: [
      { id: 'd16i1', connectionId: 'c0', direction: 'forward', signal: 'request', label: 'Incoming', durationSec: 1.1, repeat: true },
      { id: 'd16i2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Req #1', durationSec: 1.3, delaySec: 0.2, repeat: true },
      { id: 'd16i3', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Req #2', durationSec: 1.3, delaySec: 0.5, repeat: true },
      { id: 'd16i4', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Req #3', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Continuous Health Checks Keep Traffic Safe', en: 'Periodic Health Checks Monitor Every Node' },
    deeperText: {
      tenglish: 'LB prathi 5 seconds ki `/health` ping pampistundi — healthy servers ke traffic veltundi.',
      en: 'The Load Balancer continuously pings /health on every server to verify readiness.',
    },
    deeperPackets: [
      { id: 'd16d1', connectionId: 'c1', direction: 'reverse', signal: 'response', label: '200 Healthy', durationSec: 1.4, repeat: true },
      { id: 'd16d2', connectionId: 'c2', direction: 'reverse', signal: 'response', label: '200 Healthy', durationSec: 1.4, delaySec: 0.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Node 2 Crash → LB Auto-Removes It From Rotation', en: 'Node 2 Fails → Traffic Shifts to Nodes 1 & 3' },
    failureText: {
      tenglish: 'Server Node 2 fail ayithe Health Check fail avtundi. LB ventane Node 2 ni remove chesi traffic ni Nodes 1 & 3 ki shift chestundi.',
      en: 'When Node 2 fails its health check, the LB drops it from the pool and shifts all requests to Nodes 1 and 3.',
    },
    failureErrorNode: 's2',
    failureRecoveryNode: 's1',
    failurePackets: [
      { id: 'd16f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Unhealthy ✕', durationSec: 1.3, repeat: true },
      { id: 'd16f2', connectionId: 'c1', direction: 'forward', signal: 'success', label: '50% Load', durationSec: 1.3, repeat: true },
      { id: 'd16f3', connectionId: 'c3', direction: 'forward', signal: 'success', label: '50% Load', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Load Balancing horizontal scaling mariyu zero-downtime high availability ki foundation.',
      en: 'Load Balancers turn a cluster of ordinary servers into a resilient, scalable front door.',
    },
    summaryPackets: [
      { id: 'd16s1', connectionId: 'c0', direction: 'forward', signal: 'request', label: 'Traffic', durationSec: 1.2, repeat: true },
      { id: 'd16s2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Pool OK', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd16s3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Pool OK', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd16-q1',
        question: { tenglish: 'Round Robin load balancing ela work chestundi?', en: 'How does Round Robin load balancing assign requests?' },
        options: {
          tenglish: ['Healthy servers ki sequence lo (1, 2, 3, 1, 2, 3) distribute chestundi', 'Always Server 1 ke pampistundi', 'Random ga fail chestundi', 'Database delete chestundi'],
          en: ['Rotates sequentially through healthy servers (1, 2, 3, 1...)', 'Sends all requests to Server 1', 'Blocks every 3rd user', 'Sorts by password'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Round Robin turns basis meeda each healthy server ki request pampistundi.', en: 'Round Robin cycles sequentially through the pool of healthy nodes.' },
      },
      {
        id: 'd16-q2',
        question: { tenglish: 'Oka backend server crash ayithe Load Balancer daanini ela kanugontundi?', en: 'How does a Load Balancer detect a crashed backend server?' },
        options: { tenglish: ['Periodic Health Checks (/health pings)', 'User phone call', 'CSS animation', 'DNS change'], en: ['Periodic Health Checks', 'Manual user complaints', 'Browser LocalStorage', 'DNS deletion'] },
        correctIndex: 0,
        explanation: { tenglish: 'Health checks fail ayinappudu LB aa node ni traffic pool nundi teesesthundi.', en: 'Failed health checks trigger automatic removal from the active pool.' },
      },
      {
        id: 'd16-q3',
        question: { tenglish: 'Long-running video uploads unappudu edi better algorithm?', en: 'Which algorithm helps when some requests take much longer than others?' },
        options: { tenglish: ['Least Connections', 'First Node Only', 'Static IP', 'Random Drop'], en: ['Least Connections', 'Always Node 1', 'No LB', 'HTTP 404'] },
        correctIndex: 0,
        explanation: { tenglish: 'Least Connections currently takkuva active connections unna server ki next request istundi.', en: 'Least Connections routes to whichever server has the fewest open connections.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 17,
    chapterId: 'fundamentals',
    topic: 'Horizontal vs Vertical Scaling',
    example: 'E-commerce traffic growth',
    hook: {
      tenglish: 'Server weak aithe bigger machine konala? Leda more servers add cheyala?',
      en: 'When your server gets overwhelmed, should you buy one giant machine or add more machines?',
    },
    description: {
      tenglish: 'Vertical Scaling (Scale Up) = bigger CPU/RAM machine. Horizontal Scaling (Scale Out) = ekkuva machines Load Balancer kinda add cheyyadam.',
      en: 'Vertical scaling upgrades one server with bigger CPU/RAM; horizontal scaling adds more server machines behind a Load Balancer.',
    },
    tags: ['Scaling', 'Horizontal', 'Vertical', 'Auto-Scaling'],
    nodes: [
      { id: 'lb', label: 'Load Balancer', sublabel: 'Auto-Scaler', type: 'loadbalancer', x: 145, y: 245 },
      { id: 'giant', label: 'Vertical (64-Core)', sublabel: 'Single Hardware Cap', type: 'server', x: 455, y: 140 },
      { id: 'h1', label: 'Horiz Node 1', sublabel: '4-Core Pod', type: 'server', x: 455, y: 345 },
      { id: 'h2', label: 'Horiz Node 2', sublabel: '4-Core Pod', type: 'server', x: 675, y: 265 },
      { id: 'h3', label: 'Horiz Node 3', sublabel: 'Auto Added!', type: 'server', x: 675, y: 395 },
    ],
    connections: [
      { id: 'c1', from: 'lb', to: 'giant', label: 'Scale Up (Limit)', curveOffset: -15 },
      { id: 'c2', from: 'lb', to: 'h1', label: 'Scale Out' },
      { id: 'c3', from: 'h1', to: 'h2', label: 'Clone Pod' },
      { id: 'c4', from: 'h1', to: 'h3', label: 'Elastic +1', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'Oka bike meeda 10 mandi velladaniki bike engine peddadi cheste saripotunda (Vertical)? Leda 5 bikes pettala (Horizontal)?',
      en: 'If 20 people need transport, do you build one giant super-car (Vertical), or deploy a fleet of 5 regular cars (Horizontal)?',
    },
    hookPackets: [{ id: 'd17h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Traffic 10x', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Vertical Scaling Hits a Hardware Wall & Single Point of Failure', en: 'Vertical Scaling Hits Hardware Ceilings & Downtime' },
    problemText: {
      tenglish: 'Okka machine lo entha RAM/CPU add cheyyagalaru? Hardware limit reach avtundi, upgrade ki server reboot cheyyali, mariyu crash ayithe zero backup!',
      en: 'You eventually hit physical hardware limits, upgrading requires downtime, and one machine still equals a single point of failure.',
    },
    problemNodeIds: ['lb', 'giant'],
    problemErrorNodes: ['giant'],
    problemPackets: [{ id: 'd17p', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Max Hardware!', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Horizontal Auto-Scaling Fleet (Stateless Pods)', en: 'Horizontal Fleet Scales Elastically with Demand' },
    archText: {
      tenglish: 'Stateless app servers add cheskuntu velthe (Node 1, 2, 3...) virtually unlimited capacity & built-in redundancy labhistayi.',
      en: 'Adding identical stateless nodes behind a Load Balancer unlocks elastic capacity and zero-downtime resilience.',
    },
    archInsight: {
      tenglish: 'Scale Up = Simple start, fast for databases early on. Scale Out = Unlimited cloud growth + high availability.',
      en: 'Vertical = simpler initially with zero code changes. Horizontal = virtually infinite scale + fault tolerance.',
    },
    internalTitle: { tenglish: 'Stateless Servers Allow Instant Horizontal Clones', en: 'Why Stateless Design Unlocks Horizontal Scaling' },
    internalText: {
      tenglish: 'Session data servers lo kakunda Redis/DB lo store cheste, kotha Node 3 launch chesina ventane traffic serve chestundi!',
      en: 'Because user sessions live in Redis rather than server memory, any newly spun-up Node 3 can handle any request immediately.',
    },
    internalPackets: [
      { id: 'd17i1', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Traffic', durationSec: 1.3, repeat: true },
      { id: 'd17i2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Pod 2 Ready', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd17i3', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Auto-Scale +1', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Elastic Scale-In Saves Money at 3 AM', en: 'Scaling Down at Night Saves Cloud Cost' },
    deeperText: {
      tenglish: 'Night traffic tagginappudu cloud auto-scaler extra nodes ni turn off chesi money save chestundi — vertical machine ni dynamic ga shrink cheyyadam kashtam.',
      en: 'At 3 AM when traffic drops, horizontal auto-scalers shut down idle pods automatically to cut cloud bills.',
    },
    deeperPackets: [
      { id: 'd17d1', connectionId: 'c2', direction: 'reverse', signal: 'response', label: 'Cost Saved ✓', durationSec: 1.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Vertical Crash = Full Outage; Horizontal Crash = Minor Blip', en: 'One Giant Machine Crash vs Fleet Survival' },
    failureText: {
      tenglish: 'Giant server fail ayithe 100% app down. Horizontal Node 2 fail ayina Nodes 1 & 3 traffic continue chestayi!',
      en: 'If the vertical giant crashes, everyone goes offline; in a horizontal fleet, remaining nodes absorb the load.',
    },
    failureErrorNode: 'giant',
    failureRecoveryNode: 'h2',
    failurePackets: [
      { id: 'd17f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'SPOF Down', durationSec: 1.4, repeat: true },
      { id: 'd17f2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Fleet Alive', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Modern cloud architectures stateless horizontal scaling meeda build avtayi.',
      en: 'Horizontal scaling powers cloud-native elasticity, cost efficiency, and zero-downtime resilience.',
    },
    summaryPackets: [
      { id: 'd17s1', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Load', durationSec: 1.3, repeat: true },
      { id: 'd17s2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Scale Out', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd17-q1',
        question: { tenglish: 'Horizontal Scaling ante enti?', en: 'What is Horizontal Scaling (Scaling Out)?' },
        options: {
          tenglish: ['Ekkuva server machines add cheyyadam', 'Okate server lo RAM penchadam', 'Screen brightness penchadam', 'Database delete cheyyadam'],
          en: ['Adding more server machines to the pool', 'Upgrading CPU/RAM on one machine', 'Deleting indexes', 'Changing CSS layout'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Horizontal scaling = adding more nodes; Vertical scaling = upgrading a single node.', en: 'Horizontal adds more machines; vertical makes one machine bigger.' },
      },
      {
        id: 'd17-q2',
        question: { tenglish: 'Horizontal scaling easy avvalante app servers ela undali?', en: 'What property makes app servers easy to scale horizontally?' },
        options: { tenglish: ['Stateless (Shared state Redis/DB lo)', 'Stateful local files lo', 'Single-threaded only', 'No Load Balancer'], en: ['Stateless (session/state stored externally)', 'Saving sessions in local RAM', 'Hardcoded IPs', 'No load balancer'] },
        correctIndex: 0,
        explanation: { tenglish: 'Stateless servers valla ye request aina ye server ki aina vellochu.', en: 'Stateless servers allow any node in the fleet to handle any request.' },
      },
      {
        id: 'd17-q3',
        question: { tenglish: 'Vertical scaling main limitation enti?', en: 'What is a key limitation of Vertical Scaling?' },
        options: { tenglish: ['Hardware ceiling & Single Point of Failure', 'Infinite free speed', 'Zero downtime always', 'No electricity needed'], en: ['Physical hardware limits and Single Point of Failure', 'Too many load balancers', 'Infinite horizontal nodes', 'Zero latency'] },
        correctIndex: 0,
        explanation: { tenglish: 'Oka machine lo CPU/RAM limit untundi mariyu adi okate unte crash ayithe full outage.', en: 'One machine hits hardware limits and remains a single point of failure.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 18,
    chapterId: 'communication',
    topic: 'CDN',
    example: 'Global video delivery',
    hook: {
      tenglish: 'US lo unna video India lo fast ga ela play avtundi?',
      en: 'How does a video hosted in the US start playing in India in under a second?',
    },
    description: {
      tenglish: 'CDN (Content Delivery Network) static files & video chunks ni user ki daggaralo unna Edge Servers lo cache chesi distance latency ni taggistundi.',
      en: 'A CDN caches static media and video segments at Edge Servers close to users worldwide, slashing physical distance latency.',
    },
    tags: ['CDN', 'Edge', 'Latency', 'Video Delivery'],
    nodes: [
      { id: 'india', label: 'User in Hyderabad', sublabel: '12ms to Edge', type: 'phone', x: 120, y: 245 },
      { id: 'edge', label: 'Mumbai CDN Edge', sublabel: 'Local Cache PoP', type: 'cdn', x: 410, y: 245 },
      { id: 'origin', label: 'US Origin Server', sublabel: 'Virginia (180ms)', type: 'server', x: 750, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'india', to: 'edge', label: '12ms Local' },
      { id: 'c2', from: 'edge', to: 'origin', label: '180ms Ocean Hop' },
    ],
    hookText: {
      tenglish: 'Hyderabad nundi US Virginia server ki light fiber lo velli tirigi ravalante minimum 200ms+ padutundi! Prathi video chunk ocean cross cheste buffering avtundi.',
      en: 'Light traveling under oceans from Hyderabad to Virginia takes ~200ms per round trip. Fetching every video chunk from the US would buffer endlessly.',
    },
    hookPackets: [{ id: 'd18h', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Cross Ocean 200ms', durationSec: 1.9, repeat: true }],
    problemTitle: { tenglish: 'Physics Limit: Speed of Light Across Oceans Causes Buffering', en: 'Physical Distance Causes High Latency & Origin Overload' },
    problemText: {
      tenglish: 'Global users andaru okate US Origin server ni hit cheste ocean latency tho patu origin bandwidth jam avtundi.',
      en: 'Routing millions of global viewers directly to one Origin server overloads origin bandwidth and slows playback.',
    },
    problemNodeIds: ['india', 'origin'],
    problemErrorNodes: ['origin'],
    problemPackets: [{ id: 'd18p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Buffering...', durationSec: 1.8, repeat: true }],
    archTitle: { tenglish: 'Global Edge Points of Presence (PoPs)', en: 'CDN Edge Servers Positioned Near Every City' },
    archText: {
      tenglish: 'CDN Mumbai, Chennai, London, Tokyo lo Edge Servers pedutundi. First user fetch chesaka video chunk Mumbai Edge lo cache avtundi!',
      en: 'CDNs place Edge PoPs in major cities. Once cached at Mumbai Edge, every nearby viewer streams from 12ms away.',
    },
    archInsight: {
      tenglish: 'CDN = Local Grocery Store vs Central Factory! Factory US lo unna, local store mee street lo unte instant delivery.',
      en: 'A CDN is a neighborhood warehouse: instead of shipping every item from one factory, popular goods stay local.',
    },
    internalTitle: { tenglish: '1st Viewer: Edge Miss → Pulls from US Origin', en: 'First Local Request Warms the Mumbai Edge' },
    internalText: {
      tenglish: 'Mumbai Edge lo video lekapothe okkasari US Origin nundi fetch chesi Edge disk lo store cheskuntundi.',
      en: 'On a regional miss, the Mumbai Edge fetches the segment once from the US Origin and caches it locally.',
    },
    internalPackets: [
      { id: 'd18i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Video.mp4', durationSec: 1.1, repeat: true },
      { id: 'd18i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Edge Miss', durationSec: 1.5, delaySec: 0.4, repeat: true },
      { id: 'd18i3', connectionId: 'c2', direction: 'reverse', signal: 'async', label: 'Cache at Edge', durationSec: 1.5, delaySec: 0.9, repeat: true },
    ],
    deeperTitle: { tenglish: 'Next 1 Million Viewers: Instant 12ms Edge Hit!', en: 'Next 1 Million Viewers Stream from Mumbai Edge' },
    deeperText: {
      tenglish: 'Ippudu Hyderabad, Pune, Bengaluru users andaru US ki vellakunda Mumbai Edge nundi 12ms lo HD video play chestaru!',
      en: 'Now millions of nearby viewers hit the Mumbai Edge directly in 12ms — US Origin sees almost zero load.',
    },
    deeperPackets: [
      { id: 'd18d1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Chunk #4', durationSec: 0.9, repeat: true },
      { id: 'd18d2', connectionId: 'c1', direction: 'reverse', signal: 'success', label: '12ms HD Hit!', durationSec: 0.9, delaySec: 0.4, repeat: true },
    ],
    deeperBadges: { edge: { text: '98% Cache Hit', tone: 'success' }, origin: { text: 'Shielded', tone: 'response' } },
    failureTitle: { tenglish: 'Edge Server Issue? Anycast Routes to Next Closest City!', en: 'Edge PoP Down? Anycast Shifts to Next City' },
    failureText: {
      tenglish: 'Mumbai Edge maintenance lo unte Anycast DNS user ni automatic ga Chennai or Singapore Edge ki route chestundi.',
      en: 'If the Mumbai PoP goes down, Anycast routing transparently sends traffic to Chennai or Singapore PoPs.',
    },
    failureErrorNode: 'edge',
    failureRecoveryNode: 'origin',
    failurePackets: [
      { id: 'd18f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'PoP Maintenance', durationSec: 1.3, repeat: true },
      { id: 'd18f2', connectionId: 'c2', direction: 'reverse', signal: 'success', label: 'Fallback PoP ✓', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'CDN valla global websites & streaming apps blazing fast loading speeds istayi.',
      en: 'CDNs defeat geographical latency and shield origin servers for fast global media delivery.',
    },
    summaryPackets: [
      { id: 'd18s1', connectionId: 'c1', direction: 'reverse', signal: 'success', label: '12ms Edge Stream', durationSec: 1.1, repeat: true },
    ],
    quiz: [
      {
        id: 'd18-q1',
        question: { tenglish: 'CDN main goal enti?', en: 'What is the primary goal of a CDN?' },
        options: {
          tenglish: ['User ki daggaralo static/media content serve chesi latency tagginchadam', 'SQL tables join cheyyadam', 'Passwords hash cheyyadam', 'Code compile cheyyadam'],
          en: ['Serve cached content from edges close to users to cut latency', 'Run relational SQL joins', 'Encrypt user passwords', 'Replace backend APIs'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Edge locations user ki close ga untayi kabatti network travel time massive ga taggutundi.', en: 'CDNs place cached copies close to users around the globe.' },
      },
      {
        id: 'd18-q2',
        question: { tenglish: 'CDN lo cache ayye common content edi?', en: 'Which content types benefit most from a CDN?' },
        options: { tenglish: ['Videos, Images, JS/CSS bundles', 'Private bank OTPs', 'Live write transactions', 'Admin passwords'], en: ['Videos, images, and static JS/CSS assets', 'Private one-time passwords', 'Bank transfer mutations', 'Raw DB logs'] },
        correctIndex: 0,
        explanation: { tenglish: 'Static & shareable media assets CDN lo cache cheyyataniki ideal.', en: 'Static assets and media streams benefit tremendously from edge caching.' },
      },
      {
        id: 'd18-q3',
        question: { tenglish: 'CDN Edge lo file lekapothe daanini em antaru?', en: 'What happens on a CDN Edge Cache Miss?' },
        options: { tenglish: ['Origin server nundi pull chesi Edge lo cache chestundi', 'Permanent 404 istundi', 'Browser restart chestundi', 'DNS delete chestundi'], en: ['The edge fetches it from the Origin server and caches it', 'Returns permanent 404', 'Reboots client', 'Deletes DNS'] },
        correctIndex: 0,
        explanation: { tenglish: 'Pull CDN first miss lo Origin nundi techukoni next users kosam store chestundi.', en: 'The edge pulls from Origin once and serves subsequent nearby users from cache.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 19,
    chapterId: 'distributed',
    topic: 'Distributed Systems',
    example: 'Global messaging application',
    hook: {
      tenglish: 'Thousands of servers oka single system laga ela work chestayi?',
      en: 'How do thousands of independent servers cooperate as one unified system?',
    },
    description: {
      tenglish: 'Distributed System ante network dwara coordinate ayye multiple independent machines — oka unified app la behave chestayi.',
      en: 'A Distributed System coordinates multiple networked computers so they appear to users as one seamless, reliable platform.',
    },
    tags: ['Distributed Systems', 'Consensus', 'Coordination', 'Heartbeats'],
    nodes: [
      { id: 'client', label: 'Global Client', sublabel: 'Single App View', type: 'phone', x: 120, y: 245 },
      { id: 'coord', label: 'Coordinator (Leader)', sublabel: 'Consensus & Clocks', type: 'gateway', x: 400, y: 245 },
      { id: 'n1', label: 'US-East Node', sublabel: 'Region A', type: 'server', x: 710, y: 125 },
      { id: 'n2', label: 'EU-West Node', sublabel: 'Region B', type: 'server', x: 710, y: 250 },
      { id: 'n3', label: 'AP-South Node', sublabel: 'Region C', type: 'server', x: 710, y: 375 },
    ],
    connections: [
      { id: 'c0', from: 'client', to: 'coord', label: 'Unified API' },
      { id: 'c1', from: 'coord', to: 'n1', label: 'Sync + Heartbeat', curveOffset: -15 },
      { id: 'c2', from: 'coord', to: 'n2', label: 'Sync + Heartbeat' },
      { id: 'c3', from: 'coord', to: 'n3', label: 'Sync + Heartbeat', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'WhatsApp or Google oka machine lo run avvavu — prapancham mottam lo thousands of servers network lo matladukuntu oke system la pani chestayi!',
      en: 'Global apps don’t live on one supercomputer. Thousands of commodity servers across continents talk over unreliable networks to act as one.',
    },
    hookPackets: [{ id: 'd19h', connectionId: 'c0', direction: 'forward', signal: 'request', label: 'Global Msg', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Network Delays, Out-of-Order Messages & Partial Failures', en: 'Networks Are Unreliable & Clocks Drift Apart' },
    problemText: {
      tenglish: 'Different machines clocks exact ga match avvavu, packets late or duplicate ravochu, mariyu oka server silent ga freeze avvochu.',
      en: 'In distributed systems, packets drop or arrive out of order, server clocks drift, and partial failures happen constantly.',
    },
    problemNodeIds: ['coord', 'n2', 'n3'],
    problemErrorNodes: ['n2'],
    problemPackets: [{ id: 'd19p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Packet Lost!', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'Leader Coordination, Heartbeats & Consensus', en: 'Heartbeats, Leader Election & State Sync' },
    archText: {
      tenglish: 'Nodes regular ga "I am alive" heartbeats pampistayi. Leader node order & consensus (Raft/Paxos) maintain chestundi.',
      en: 'Nodes exchange periodic heartbeats to detect crashes and use consensus protocols (like Raft) to agree on state order.',
    },
    archInsight: {
      tenglish: 'Distributed System Golden Rule: Network is unreliable, Latency is non-zero, and Partial Failure is normal.',
      en: 'Assume networks will lag, messages will reorder, and individual nodes will fail — design protocols to agree anyway.',
    },
    internalTitle: { tenglish: 'Heartbeats & Consensus Replication', en: 'Coordinator Syncs State Across Regions' },
    internalText: {
      tenglish: 'Coordinator kotha message order ni Region A, B, mariyu C ki sync chesi majority ack teeskuntundi.',
      en: 'The coordinator replicates the ordered log to regional nodes and confirms majority quorum.',
    },
    internalPackets: [
      { id: 'd19i1', connectionId: 'c1', direction: 'forward', signal: 'async', label: 'Heartbeat', durationSec: 1.3, repeat: true },
      { id: 'd19i2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Append Log', durationSec: 1.3, delaySec: 0.3, repeat: true },
      { id: 'd19i3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Quorum ACK', durationSec: 1.3, delaySec: 0.6, repeat: true },
    ],
    deeperTitle: { tenglish: 'Idempotency & Logical Timestamps', en: 'Logical Clocks & Idempotent Retries' },
    deeperText: {
      tenglish: 'Wall-clock time trust cheyyakunda logical sequence IDs (1, 2, 3...) vadi exact order preserve chestaru.',
      en: 'Instead of trusting physical wall clocks, distributed nodes rely on sequence numbers and idempotent message IDs.',
    },
    deeperPackets: [
      { id: 'd19d1', connectionId: 'c0', direction: 'reverse', signal: 'response', label: 'Ordered ✓', durationSec: 1.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Split Network or Dead Node → Quorum Elects New Leader', en: 'Node Silent → Quorum Re-Elects & Continues' },
    failureText: {
      tenglish: 'EU-West heartbeat aagipothe remaining majority nodes (Quorum) continue ayyi system consistency kapadutayi.',
      en: 'When EU-West stops sending heartbeats, the healthy majority maintains quorum and elects a new leader if needed.',
    },
    failureErrorNode: 'n2',
    failureRecoveryNode: 'n1',
    failurePackets: [
      { id: 'd19f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'No Heartbeat', durationSec: 1.3, repeat: true },
      { id: 'd19f2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Quorum Alive', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Heartbeats, consensus, mariyu quorum valla thousands of separate machines oka single reliable brain la pani chestayi.',
      en: 'Consensus, heartbeats, and quorum turn thousands of unreliable nodes into one dependable global system.',
    },
    summaryPackets: [
      { id: 'd19s1', connectionId: 'c0', direction: 'forward', signal: 'request', label: 'Global Req', durationSec: 1.3, repeat: true },
      { id: 'd19s2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Synced', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd19s3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Synced', durationSec: 1.3, delaySec: 0.7, repeat: true },
    ],
    quiz: [
      {
        id: 'd19-q1',
        question: { tenglish: 'Distributed system lo "Heartbeat" enduku vadataru?', en: 'What is a "Heartbeat" in distributed systems?' },
        options: {
          tenglish: ['Node alive ga unda leda ani regular ga check cheyyadaniki', 'UI pulse animation kosam', 'Passwords reset cheyyadaniki', 'CPU clock speed double cheyyadaniki'],
          en: ['Periodic ping proving a node is alive and reachable', 'A CSS hover effect', 'Password hashing', 'Clearing cache'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Heartbeat missed ayithe aa node crash ayyindi or disconnected ani cluster telusukuntundi.', en: 'Missing heartbeats signal that a node may have crashed or partitioned.' },
      },
      {
        id: 'd19-q2',
        question: { tenglish: 'Multiple nodes okate order meeda agree avvadaniki ye concept vadataru?', en: 'Which mechanism helps nodes agree on a single shared state or leader?' },
        options: { tenglish: ['Consensus (e.g., Raft / Paxos)', 'CSS Flexbox', 'Random guessing', 'LocalStorage'], en: ['Consensus algorithms (e.g., Raft, Paxos)', 'CSS Grid', 'LocalStorage', 'Image compression'] },
        correctIndex: 0,
        explanation: { tenglish: 'Consensus protocols nodes madhya agreement & leader election guarantee chestayi.', en: 'Consensus protocols guarantee agreement across distributed replicas.' },
      },
      {
        id: 'd19-q3',
        question: { tenglish: 'Quorum ante enti?', en: 'What does Quorum mean in a cluster of 5 nodes?' },
        options: { tenglish: ['Majority agreement (at least 3 out of 5 nodes)', 'Only 1 node', 'Zero nodes', 'All 5 must never fail'], en: ['Majority vote (at least 3 of 5 nodes agreeing)', 'Only 1 node', 'Zero nodes', 'Shutting down all nodes'] },
        correctIndex: 0,
        explanation: { tenglish: 'Majority (N/2 + 1) nodes agree ayithe decision safe ga commit avtundi.', en: 'A majority quorum ensures only one consistent decision wins even during partial failures.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 20,
    chapterId: 'distributed',
    topic: 'CAP Theorem',
    example: 'ATM during network failure',
    hook: {
      tenglish: 'Network poyinappudu ATM money istaada?',
      en: 'When the bank network cable gets cut, should an ATM still dispense cash?',
    },
    description: {
      tenglish: 'Network Partition (P) jariginappudu, system Consistency (C: fresh truth) leda Availability (A: always respond) renditilo okate choose cheyyagaladu.',
      en: 'During a Network Partition (P), a distributed store must choose between Consistency (always accurate) or Availability (always responding).',
    },
    tags: ['CAP Theorem', 'Consistency', 'Availability', 'Partition'],
    nodes: [
      { id: 'atm', label: 'ATM Machine', sublabel: 'Withdraw ₹5000', type: 'client', x: 130, y: 245 },
      { id: 'nodeA', label: 'Branch Node A', sublabel: 'Local Bank Server', type: 'server', x: 425, y: 245 },
      { id: 'nodeB', label: 'Central Bank DB', sublabel: 'Master Ledger', type: 'database', x: 750, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'atm', to: 'nodeA', label: 'Check Balance' },
      { id: 'c2', from: 'nodeA', to: 'nodeB', label: 'Sync Link (Partition!)' },
    ],
    hookText: {
      tenglish: 'Oka user phone nundi UPI lo motham ₹10,000 withdraw chesadu. Same second lo network cut ayina ATM nundi malli ₹10,000 withdraw cheste bank ki loss!',
      en: 'Suppose you transfer your entire ₹10,000 balance via mobile, and seconds later the ATM loses network connectivity to Central Bank. Should the ATM pay out?',
    },
    hookPackets: [{ id: 'd20h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Withdraw ₹10K', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Network Partition Breaks Sync Between Branch & Central DB', en: 'Network Partition Splits the Two Nodes Apart' },
    problemText: {
      tenglish: 'Node A & Node B madhya fiber cable cut ayyindi (Partition = P). Ippudu Node A ki Central DB latest balance teliyadu!',
      en: 'When the link between Node A and Central DB breaks, Node A cannot verify if the balance was spent elsewhere.',
    },
    problemNodeIds: ['nodeA', 'nodeB'],
    problemErrorNodes: ['nodeB'],
    problemPackets: [{ id: 'd20p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Cable Cut!', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'CAP Choice During Partition: CP vs AP', en: 'The Inevitable Trade-off: CP vs AP' },
    archText: {
      tenglish: 'Normal time lo C & A rendu untayi. Kani Partition (P) vasthe: CP (Bank ATM) = Error cheppi safe ga reject chestundi. AP (Social App) = Stale data tho reply istundi.',
      en: 'Networks inevitably partition (P). You then pick CP (reject requests to guarantee accuracy, like an ATM) or AP (stay online with possibly stale data, like a social feed).',
    },
    archInsight: {
      tenglish: 'Partition (P) is NOT optional in real networks — cables always break eventually. So real systems choose CP or AP.',
      en: 'In distributed systems, partitions are a fact of physics — the real engineering choice is CP vs AP.',
    },
    internalTitle: { tenglish: 'CP Choice (Banking): Reject Cash When Link Is Down', en: 'CP Mode: ATM Refuses Request to Protect Balance' },
    internalText: {
      tenglish: 'Bank ATM Consistency (C) choose chestundi: Central DB tho sync kakapothe "Service Unavailable" cheppi double-spending aaputundi!',
      en: 'ATMs choose CP: without verifying with Central Bank, Node A refuses cash rather than risk overdrafts.',
    },
    internalPackets: [
      { id: 'd20i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Withdraw?', durationSec: 1.2, repeat: true },
      { id: 'd20i2', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'No Sync', durationSec: 1.2, delaySec: 0.4, repeat: true },
      { id: 'd20i3', connectionId: 'c1', direction: 'reverse', signal: 'error', label: 'Declined (Safe)', durationSec: 1.2, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'AP Choice (Social Feed): Serve Cached View & Reconcile Later', en: 'AP Mode: Stay Available Using Local Data' },
    deeperText: {
      tenglish: 'Adhe Instagram likes counter lo AP choose chestam — network cut ayina user ki old like count chupinchi tarvata sync chestam.',
      en: 'Social feeds choose AP: stay available using local cached counts and reconcile updates once the partition heals.',
    },
    deeperPackets: [
      { id: 'd20d1', connectionId: 'c1', direction: 'reverse', signal: 'success', label: 'Stale OK (AP)', durationSec: 1.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Choosing AP for a Bank = Negative Balance Disaster', en: 'Wrong CAP Choice Causes Double Spending' },
    failureText: {
      tenglish: 'Bank ATM lo AP choose cheste, partition lo iddaru okate money ni 2 times withdraw cheyagalaru!',
      en: 'If a bank chose AP during a partition, two branches could let one user withdraw the same balance twice.',
    },
    failureErrorNode: 'nodeA',
    failureRecoveryNode: 'nodeB',
    failurePackets: [
      { id: 'd20f1', connectionId: 'c1', direction: 'reverse', signal: 'error', label: 'Double Spend!', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'CAP Theorem manaku network failures appudu accuracy (CP) vs uptime (AP) balance cheyyadam nerputundi.',
      en: 'CAP Theorem guides architects to choose between strict accuracy (CP) and continuous uptime (AP) when networks split.',
    },
    summaryPackets: [
      { id: 'd20s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Verify', durationSec: 1.3, repeat: true },
      { id: 'd20s2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Sync Healed', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd20-q1',
        question: { tenglish: 'CAP Theorem lo C, A, P ante enti?', en: 'What do C, A, and P stand for in the CAP Theorem?' },
        options: {
          tenglish: ['Consistency, Availability, Partition Tolerance', 'Caching, APIs, Performance', 'Clients, Auth, Proxies', 'Cloud, Async, Python'],
          en: ['Consistency, Availability, Partition Tolerance', 'Caching, API, Persistence', 'Compute, Auth, Proxy', 'CPU, Architecture, Pods'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'CAP = Consistency, Availability, Partition Tolerance.', en: 'Consistency, Availability, and Partition Tolerance.' },
      },
      {
        id: 'd20-q2',
        question: { tenglish: 'Banking & Money systems usually edi choose chestayi?', en: 'Which CAP trade-off do banking and payment systems choose?' },
        options: { tenglish: ['CP (Consistency over Availability)', 'AP (Stale balances OK)', 'No Partition Tolerance', 'Random'], en: ['CP (Consistency + Partition Tolerance)', 'AP (Availability with stale balance)', 'Neither', 'Ignore partitions'] },
        correctIndex: 0,
        explanation: { tenglish: 'Money accuracy mukhyam kabatti network cut ayithe fail chesi safety kapadutaru (CP).', en: 'Banks prioritize exact consistency over dispensing stale balances.' },
      },
      {
        id: 'd20-q3',
        question: { tenglish: 'Social media view counts / shopping carts usually em choose chestayi?', en: 'Which CAP mode fits social media likes or view counts?' },
        options: { tenglish: ['AP (Availability + Eventual Consistency)', 'CP (Lock entire site)', 'Single DB only', 'No network'], en: ['AP (Stay available, sync eventually)', 'CP (Block all users on lag)', 'Offline only', 'ACID freeze'] },
        correctIndex: 0,
        explanation: { tenglish: 'Like count 2 seconds late ayina parledu kani app open avvali (AP).', en: 'Social apps prefer high availability with eventual consistency.' },
      },
    ],
  }),
]
