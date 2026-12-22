import { buildLessonFromBlueprint } from './lessonFactory'
import type { LessonData } from '../../types/lesson'

export const DAYS_21_TO_30: LessonData[] = [
  buildLessonFromBlueprint({
    day: 21,
    chapterId: 'distributed',
    topic: 'Consistency vs Availability',
    example: 'Bank balance vs social media like count',
    hook: {
      tenglish: 'Like count late aithe parledu, bank balance late aithe?',
      en: 'A delayed like count is fine — what if your bank balance is delayed?',
    },
    description: {
      tenglish: 'Strong Consistency prathi reader ki latest exact value istundi; Eventual Consistency speed & uptime kosam konni seconds delay allow chestundi.',
      en: 'Strong Consistency guarantees every reader sees the latest write; Eventual Consistency trades brief staleness for global speed.',
    },
    tags: ['Consistency', 'Availability', 'Eventual', 'Tradeoffs'],
    nodes: [
      { id: 'writer', label: 'Write Update', sublabel: 'Balance / Like +1', type: 'server', x: 130, y: 245 },
      { id: 'strong', label: 'Strong Ledger (Sync)', sublabel: 'Lock Until All Sync', type: 'database', x: 455, y: 145 },
      { id: 'eventual', label: 'Eventual Counter (Async)', sublabel: 'Fast Local Reply', type: 'cache', x: 455, y: 345 },
      { id: 'reader', label: 'Other Users', sublabel: 'Global Readers', type: 'phone', x: 755, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'writer', to: 'strong', label: 'Sync Lock', curveOffset: -15 },
      { id: 'c2', from: 'writer', to: 'eventual', label: 'Async Update', curveOffset: 15 },
      { id: 'c3', from: 'strong', to: 'reader', label: '100% Fresh' },
      { id: 'c4', from: 'eventual', to: 'reader', label: 'Eventually Fresh' },
    ],
    hookText: {
      tenglish: 'Mee friend video ki like kottinappudu 3 seconds late ga 104 nundi 105 kanipinchina evaru feel avvaru. Kani ₹10,000 transfer ayyaka old balance chupisthe panic avtaru!',
      en: 'Nobody minds if a viral reel shows 10,401 likes instead of 10,402 for 2 seconds. Everyone panics if a bank shows money that was already spent!',
    },
    hookPackets: [{ id: 'd21h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Sync Write', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Strong Consistency Anni Features ki Apply Cheste App Slow Avtundi', en: 'Forcing Strong Consistency Everywhere Slows Global Apps' },
    problemText: {
      tenglish: 'Prathi social media like kosam global servers anni lock cheste likes button 500ms+ lag avtundi.',
      en: 'Waiting for global synchronous locks on every trivial like or view count makes the app sluggish.',
    },
    problemNodeIds: ['writer', 'strong', 'reader'],
    problemErrorNodes: ['strong'],
    problemPackets: [{ id: 'd21p', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Global Lock Lag', durationSec: 1.7, repeat: true }],
    archTitle: { tenglish: 'Strong Consistency for Money, Eventual for Engagement', en: 'Matching Consistency Model to Business Impact' },
    archText: {
      tenglish: 'Critical financial data sync quorum lo commit chestam (Strong). Non-critical counters async replicate chestam (Eventual).',
      en: 'Use Strong Consistency for balances, inventory, and auth; use Eventual Consistency for likes, views, and feeds.',
    },
    archInsight: {
      tenglish: 'Eventual Consistency means: "Update konchem late ayina, kotha writes aagithe anni nodes same final value ki reach avtayi."',
      en: 'Eventual consistency promises that all replicas converge to the exact same truth shortly after writes stop.',
    },
    internalTitle: { tenglish: 'Strong Consistency: Wait Until Replicas Confirm', en: 'Strong Path Waits for Sync Commit' },
    internalText: {
      tenglish: 'Strong Ledger write confirm ayyake reader ki exact new balance kanipistundi.',
      en: 'Readers wait briefly until synchronous replication commits across replicas, guaranteeing zero stale reads.',
    },
    internalPackets: [
      { id: 'd21i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Debit ₹500', durationSec: 1.3, repeat: true },
      { id: 'd21i2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Exact Balance', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    deeperTitle: { tenglish: 'Eventual Consistency: Instant Reply + Async Sync', en: 'Eventual Path Replies Instantly & Syncs Later' },
    deeperText: {
      tenglish: 'Like counter local edge lo +1 chesi instant response istundi, background lo vere regions ki sync avtundi.',
      en: 'The counter increments locally for instant response and propagates asynchronously to other regions.',
    },
    deeperPackets: [
      { id: 'd21d1', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Like +1', durationSec: 1.1, repeat: true },
      { id: 'd21d2', connectionId: 'c4', direction: 'forward', signal: 'response', label: 'Fast UI', durationSec: 1.1, delaySec: 0.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Stale Read Window During Heavy Lag', en: 'Stale Read Window When Async Replication Lags' },
    failureText: {
      tenglish: 'Async queue delay ayinappudu users konni seconds old count chudochu — money ki idi unacceptable, likes ki fine!',
      en: 'If async replication lags, readers briefly observe old values — harmless for likes, unacceptable for balances.',
    },
    failureErrorNode: 'eventual',
    failureRecoveryNode: 'strong',
    failurePackets: [
      { id: 'd21f1', connectionId: 'c4', direction: 'forward', signal: 'error', label: 'Stale 2s', durationSec: 1.4, repeat: true },
      { id: 'd21f2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Exact ✓', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Consistency level ni feature criticality batti choose cheyyadam senior engineers skill!',
      en: 'Choosing between Strong and Eventual consistency per feature unlocks both trust and global speed.',
    },
    summaryPackets: [
      { id: 'd21s1', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Strong Ledger', durationSec: 1.4, repeat: true },
      { id: 'd21s2', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Eventual Likes', durationSec: 1.4, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd21-q1',
        question: { tenglish: 'Bank balance check cheyyadaniki ye consistency kavali?', en: 'Which consistency model is required for checking a bank balance?' },
        options: { tenglish: ['Strong Consistency', 'Eventual Consistency (10 min delay)', 'No Consistency', 'Random'], en: ['Strong Consistency', 'Eventual with 10m lag', 'None', 'Random'] },
        correctIndex: 0,
        explanation: { tenglish: 'Bank balance eppudu latest exact amount chupinchali (Strong Consistency).', en: 'Financial balances require Strong Consistency so spent money never appears available.' },
      },
      {
        id: 'd21-q2',
        question: { tenglish: 'Eventual Consistency main benefit enti?', en: 'Why do platforms use Eventual Consistency for likes and views?' },
        options: { tenglish: ['High availability & low latency worldwide', '100% synchronous locks', 'Zero network usage', 'No databases'], en: ['Lower latency and higher availability worldwide', 'Global write locks', 'Zero RAM needed', 'No servers'] },
        correctIndex: 0,
        explanation: { tenglish: 'Global lock wait lekunda instant response & high uptime istundi.', en: 'Avoiding global write locks gives fast responses and higher availability.' },
      },
      {
        id: 'd21-q3',
        question: { tenglish: 'Eventual Consistency lo konni seconds tarvata anni replicas em avtayi?', en: 'What does Eventual Consistency guarantee once updates settle?' },
        options: { tenglish: ['Anni replicas same latest value ki converge avtayi', 'Data delete avtundi', 'Server crash avtundi', 'Replicas forever mismatch untayi'], en: ['All replicas converge to the same final value', 'Data vanishes', 'Replicas diverge permanently', 'Reads stop'] },
        correctIndex: 0,
        explanation: { tenglish: 'Eventually anni replicas sync ayyi identical state ki vastayi.', en: 'Given enough time without new writes, every replica converges to the latest state.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 22,
    chapterId: 'distributed',
    topic: 'Fault Tolerance',
    example: 'Cloud service outage',
    hook: {
      tenglish: 'Oka server crash ayina application continue ela avtundi?',
      en: 'How does a cloud application stay online even when servers or data centers crash?',
    },
    description: {
      tenglish: 'Fault Tolerance ante hardware or zone fail ayina app downtime lekunda graceful ga continue avvadam — Redundancy + Multi-AZ failover tho.',
      en: 'Fault Tolerance ensures an application continues operating smoothly despite hardware or zone failures via redundancy and automatic failover.',
    },
    tags: ['Fault Tolerance', 'Multi-AZ', 'Failover', 'Redundancy'],
    nodes: [
      { id: 'lb', label: 'Global Router', sublabel: 'Health Monitor', type: 'loadbalancer', x: 130, y: 245 },
      { id: 'az1', label: 'Zone A (Primary)', sublabel: 'Server + DB', type: 'server', x: 455, y: 145 },
      { id: 'az2', label: 'Zone B (Standby)', sublabel: 'Hot Replica', type: 'server', x: 455, y: 345 },
      { id: 'monitor', label: 'Auto-Healer', sublabel: 'Replace Dead Pod', type: 'monitor', x: 750, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'lb', to: 'az1', label: 'Active Zone', curveOffset: -15 },
      { id: 'c2', from: 'lb', to: 'az2', label: 'Failover Zone', curveOffset: 15 },
      { id: 'c3', from: 'az1', to: 'monitor', label: 'Telemetry' },
      { id: 'c4', from: 'az2', to: 'monitor', label: 'Telemetry' },
    ],
    hookText: {
      tenglish: 'Oka data center lo power cut or fiber cut jarigithe millions of users app down avvakunda ela kapadataru?',
      en: 'When an entire cloud availability zone loses power or networking, how do top apps stay online without users noticing?',
    },
    hookPackets: [{ id: 'd22h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Live Traffic', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Single Availability Zone = Total Outage Risk', en: 'Running Everything in One Zone Risks Total Outage' },
    problemText: {
      tenglish: 'Anni servers okate building/zone lo unte, cooling or power failure tho motham company website offline pothundi.',
      en: 'Hosting all replicas in one building means a single power or network failure takes your entire product dark.',
    },
    problemNodeIds: ['lb', 'az1'],
    problemErrorNodes: ['az1'],
    problemPackets: [{ id: 'd22p', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Zone A Dark!', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Multi-AZ Redundancy & Hot Standby Failover', en: 'Multi-Zone Redundancy + Auto-Healing' },
    archText: {
      tenglish: 'System ni separate physical buildings (Zone A & Zone B) lo deploy chestam. Auto-Healer dead nodes ni replace chestundi.',
      en: 'Deploying across isolated Availability Zones (Zone A & Zone B) ensures a local disaster never wipes out all capacity.',
    },
    archInsight: {
      tenglish: 'Redundancy + Automatic Detection + Graceful Degradation = True Fault Tolerance.',
      en: 'Fault tolerance combines physical redundancy, automated health checks, and graceful fallback.',
    },
    internalTitle: { tenglish: 'Active-Active / Hot-Standby Continuous Sync', en: 'Both Zones Sync & Report Health' },
    internalText: {
      tenglish: 'Zone A & Zone B rendu continuous ga ready untayi — Auto-Healer metrics track chestundi.',
      en: 'Both zones stay warm and synced while the Auto-Healer monitors latency and error rates.',
    },
    internalPackets: [
      { id: 'd22i1', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Zone A OK', durationSec: 1.3, repeat: true },
      { id: 'd22i2', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Standby Warm', durationSec: 1.5, delaySec: 0.4, repeat: true },
    ],
    deeperTitle: { tenglish: 'Graceful Degradation Under Heavy Stress', en: 'Graceful Degradation Keeps Core Features Up' },
    deeperText: {
      tenglish: 'Recommendations fail ayina, core video playback or checkout continue avtundi — non-critical widgets hide chesi core app kapadataru.',
      en: 'If non-critical recommendations fail, the UI gracefully hides that widget while keeping checkout or playback running.',
    },
    deeperPackets: [
      { id: 'd22d1', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Core Alive ✓', durationSec: 1.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Zone A Crash → Instant Failover to Zone B!', en: 'Zone A Outage → Traffic Shifts to Zone B' },
    failureText: {
      tenglish: 'Zone A down avvagane Global Router traffic ni Zone B ki divert chestundi — app zero interruption tho run avtundi!',
      en: 'The instant Zone A goes unreachable, Global Router shifts traffic cleanly to Zone B with minimal impact.',
    },
    failureErrorNode: 'az1',
    failureRecoveryNode: 'az2',
    failurePackets: [
      { id: 'd22f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Zone A Down', durationSec: 1.3, repeat: true },
      { id: 'd22f2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Zone B Live ✓', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Fault tolerance ante failures ni stop cheyyadam kadu — failures jarigina service aapukokunda nadapadam!',
      en: 'Fault tolerance isn’t preventing all crashes — it’s surviving crashes gracefully without losing users.',
    },
    summaryPackets: [
      { id: 'd22s1', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Failover Safe', durationSec: 1.3, repeat: true },
      { id: 'd22s2', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Auto-Heal', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    quiz: [
      {
        id: 'd22-q1',
        question: { tenglish: 'Multi-AZ deployment enduku chestaru?', en: 'Why do cloud engineers deploy across multiple Availability Zones (Multi-AZ)?' },
        options: {
          tenglish: ['Oka data center/zone down ayina app online lo undadaniki', 'CSS colors marchadaniki', 'Single point of failure create cheyyadaniki', 'Internet slow cheyyadaniki'],
          en: ['So an outage in one physical zone doesn’t bring down the app', 'To increase latency', 'To create a single point of failure', 'To save disk space'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Separate zones lo replicas unte power/network failure nundi safe untam.', en: 'Isolated physical zones protect against localized power or network outages.' },
      },
      {
        id: 'd22-q2',
        question: { tenglish: 'Graceful Degradation ante enti?', en: 'What is Graceful Degradation?' },
        options: {
          tenglish: ['Optional features fail ayina core application continue avvadam', 'Motham app crash cheyyadam', 'Database delete cheyyadam', 'User ni logout cheyyadam'],
          en: ['Keeping core functionality running even when non-essential features fail', 'Shutting down the whole site on any error', 'Deleting cache', 'Ignoring backups'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Recommendations down ayina Play button pani cheyyadam Graceful Degradation.', en: 'Core user journeys remain usable even if secondary widgets fail.' },
      },
      {
        id: 'd22-q3',
        question: { tenglish: 'Auto-healer (Kubernetes/Cloud) dead pod chusinappudu em chestundi?', en: 'What does an orchestrator like Kubernetes do when a server pod crashes?' },
        options: { tenglish: ['Automatic ga kotha healthy pod start chestundi', 'Manual email pampi wait chestundi', 'App delete chestundi', 'Nothing'], en: ['Automatically spins up a fresh healthy replacement pod', 'Waits for manual SSH login', 'Deletes database', 'Disables load balancer'] },
        correctIndex: 0,
        explanation: { tenglish: 'Self-healing orchestrators failed containers ni automatic ga replace chestayi.', en: 'Orchestrators detect unhealthy pods and automatically recreate healthy ones.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 23,
    chapterId: 'distributed',
    topic: 'Circuit Breaker',
    example: 'House MCB and electrical protection',
    hook: {
      tenglish: 'Oka service fail aithe motham application ni ela kapadatharu?',
      en: 'How do you stop one failing service from crashing your entire application?',
    },
    description: {
      tenglish: 'Intlo short-circuit vasthe MCB trip ayinattu, software Circuit Breaker failing service ki calls aapivesi cascading failure ni stop chestundi.',
      en: 'Just like a home electrical breaker trips on overload, a software Circuit Breaker stops calling a dead dependency to prevent cascading failure.',
    },
    tags: ['Circuit Breaker', 'Resilience', 'Cascading Failure', 'Fallback'],
    nodes: [
      { id: 'order', label: 'Order Service', sublabel: 'Caller', type: 'server', x: 130, y: 245 },
      { id: 'cb', label: 'Circuit Breaker', sublabel: 'Closed / Open / Half-Open', type: 'gateway', x: 425, y: 245 },
      { id: 'pay', label: 'External Payment API', sublabel: 'Down / Hanging', type: 'server', x: 745, y: 155 },
      { id: 'fallback', label: 'Fallback Queue', sublabel: 'Pay Later / Retry', type: 'queue', x: 745, y: 350 },
    ],
    connections: [
      { id: 'c1', from: 'order', to: 'cb', label: 'Call Pay' },
      { id: 'c2', from: 'cb', to: 'pay', label: 'Closed State', curveOffset: -15 },
      { id: 'c3', from: 'cb', to: 'fallback', label: 'Open Fallback', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'Intlo AC short circuit ayithe MCB trip ayi illu motham kaalakunda kapadutundi. Software lo kooda oka third-party API hang ayithe MCB kavali!',
      en: 'When an appliance shorts out, your home MCB breaker trips to save the house wiring. Microservices need the exact same protection!',
    },
    hookPackets: [{ id: 'd23h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Pay Call', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Cascading Failure: Oka Slow API Threads Anni Block Chestundi', en: 'Cascading Failure Exhausts Every Thread Waiting on Dead API' },
    problemText: {
      tenglish: 'Payment API 30 seconds hang ayithe, Order Service lo anni threads wait chestu freeze ayyi motham app crash avtundi!',
      en: 'If External Payment hangs for 30s, every Order Service thread piles up waiting — soon the entire app crashes.',
    },
    problemNodeIds: ['order', 'pay'],
    problemErrorNodes: ['order', 'pay'],
    problemPackets: [{ id: 'd23p', connectionId: 'c2', direction: 'forward', signal: 'error', label: '30s Hang!', durationSec: 1.8, repeat: true }],
    archTitle: { tenglish: '3 States: CLOSED (Normal) → OPEN (Tripped) → HALF-OPEN (Test)', en: 'The Three Circuit Breaker States' },
    archText: {
      tenglish: 'Errors threshold cross ayithe Breaker OPEN (Trip) avtundi — dead API ki call cheyyakunda instant fallback istundi. Konchem time tarvata HALF-OPEN lo 1 test ping pampistundi.',
      en: 'After repeated failures, the breaker trips OPEN and returns fast fallbacks. After a cooldown, HALF-OPEN tests recovery with a probe request.',
    },
    archInsight: {
      tenglish: 'Fail Fast > Hang Slowly! 30 seconds wait chesi fail avvadam kante 1ms lo fallback cheppadam better.',
      en: 'Failing fast in 1ms with a graceful fallback beats hanging 30 seconds and exhausting thread pools.',
    },
    internalTitle: { tenglish: 'CLOSED State: Traffic Flows Normally', en: 'CLOSED State Passes Requests While Counting Errors' },
    internalText: {
      tenglish: 'Payment API healthy ga unappudu Breaker CLOSED untundi, calls normal ga pass avtayi.',
      en: 'While Payment API is healthy, the Circuit Breaker stays CLOSED and lets calls pass.',
    },
    internalPackets: [
      { id: 'd23i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Pay ₹200', durationSec: 1.2, repeat: true },
      { id: 'd23i2', connectionId: 'c2', direction: 'forward', signal: 'success', label: '200 Paid', durationSec: 1.2, delaySec: 0.4, repeat: true },
    ],
    deeperTitle: { tenglish: 'HALF-OPEN Probe Checks Recovery Automatically', en: 'HALF-OPEN Probes Whether Dependency Recovered' },
    deeperText: {
      tenglish: '30s cooldown tarvata Breaker HALF-OPEN state lo oka trial request pampi Payment API tirigi batikithe malli CLOSED avtundi!',
      en: 'After cooldown, HALF-OPEN lets a single test request through; if it succeeds, the breaker closes back to normal.',
    },
    deeperPackets: [
      { id: 'd23d1', connectionId: 'c2', direction: 'forward', signal: 'async', label: '1 Test Ping', durationSec: 1.4, repeat: true },
    ],
    failureTitle: { tenglish: 'OPEN State (Tripped!): Instant Fallback Protects Order Service', en: 'OPEN State Trips Breaker & Routes to Fallback' },
    failureText: {
      tenglish: '5 failures vachagane Breaker OPEN ayi Payment API ni call cheyyadam aaputundi — instant ga Fallback Queue ("Cash on Delivery / Retry") istundi!',
      en: 'After 5 failures, the breaker trips OPEN: calls stop hitting the broken API and go straight to Fallback Queue.',
    },
    failureErrorNode: 'pay',
    failureRecoveryNode: 'fallback',
    failurePackets: [
      { id: 'd23f1', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Fast Fallback ✓', durationSec: 1.2, repeat: true },
    ],
    summaryText: {
      tenglish: 'Circuit Breakers cascading outages ni stop chesi distributed apps ni self-protecting ga chestayi.',
      en: 'Circuit Breakers isolate broken dependencies, preventing cascading failures across microservices.',
    },
    summaryPackets: [
      { id: 'd23s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Protected Call', durationSec: 1.3, repeat: true },
      { id: 'd23s2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Safe Fallback', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd23-q1',
        question: { tenglish: 'Circuit Breaker "OPEN" state lo unappudu em jarugutundi?', en: 'What happens when a Circuit Breaker is in the OPEN state?' },
        options: {
          tenglish: ['Failing service ki calls aapivesi instant fallback return chestundi', '100x ekkuva calls pampistundi', 'Database format chestundi', 'Wait 60 seconds'],
          en: ['Stops calling the failing service and returns a fast fallback', 'Multiplies retries 100x', 'Deletes logs', 'Waits 60s per call'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'OPEN state failing service ni overload cheyyakunda fast fallback istundi.', en: 'OPEN trips the circuit so requests fail fast without hammering the broken service.' },
      },
      {
        id: 'd23-q2',
        question: { tenglish: 'Dependency recover ayyinda leda ani check chese state edi?', en: 'Which state sends a test probe after cooldown to check if the dependency recovered?' },
        options: { tenglish: ['HALF-OPEN', 'CLOSED', 'PERMA-DEAD', 'IDLE'], en: ['HALF-OPEN', 'CLOSED', 'LOCKED', 'RESTART'] },
        correctIndex: 0,
        explanation: { tenglish: 'HALF-OPEN state konni trial requests pampi recovery test chestundi.', en: 'HALF-OPEN tests recovery with limited trial traffic.' },
      },
      {
        id: 'd23-q3',
        question: { tenglish: 'Circuit Breaker enduku vadataru?', en: 'What catastrophic problem does a Circuit Breaker prevent?' },
        options: { tenglish: ['Cascading Failure across services', 'CSS misalignment', 'DNS expiry', 'Low screen brightness'], en: ['Cascading failures across upstream services', 'Font mismatch', 'Missing favicons', 'DNS typos'] },
        correctIndex: 0,
        explanation: { tenglish: 'Oka slow service motham microservice chain ni crash cheyyakunda aaputundi.', en: 'It stops one failing service from exhausting threads in every caller.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 24,
    chapterId: 'databases',
    topic: 'ACID Properties',
    example: 'Money transfer between two accounts in one bank',
    hook: {
      tenglish: '₹1000 debit ayyindi, receiver account ki credit kakapothe?',
      en: 'What if ₹1000 is debited from your account, and the server crashes before crediting your friend?',
    },
    description: {
      tenglish: 'ACID (Atomicity, Consistency, Isolation, Durability) ensures bank transactions either finish 100% completely or roll back cleanly — never half-done!',
      en: 'ACID guarantees transactions are All-or-Nothing (Atomic), valid (Consistent), concurrent-safe (Isolated), and permanently saved (Durable).',
    },
    tags: ['ACID', 'Transactions', 'SQL', 'Banking'],
    nodes: [
      { id: 'tx', label: 'Bank TX Manager', sublabel: 'BEGIN ... COMMIT', type: 'server', x: 140, y: 245 },
      { id: 'accA', label: 'Account A (-₹1000)', sublabel: 'Balance: ₹5000', type: 'database', x: 455, y: 145 },
      { id: 'accB', label: 'Account B (+₹1000)', sublabel: 'Balance: ₹2000', type: 'database', x: 455, y: 345 },
      { id: 'wal', label: 'Write-Ahead Log', sublabel: 'Durable Disk Proof', type: 'database', x: 755, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'tx', to: 'accA', label: '1. Debit -1000', curveOffset: -15 },
      { id: 'c2', from: 'tx', to: 'accB', label: '2. Credit +1000', curveOffset: 15 },
      { id: 'c3', from: 'accA', to: 'wal', label: 'WAL Commit' },
      { id: 'c4', from: 'accB', to: 'wal', label: 'WAL Commit' },
    ],
    hookText: {
      tenglish: 'Account A nundi ₹1000 minus chesaka power cut ayyi Account B lo plus avvakapothe dabbulu gaali lo mayam avtayi! Bank lo idi zero tolerance.',
      en: 'If power fails right after debiting Account A but before crediting Account B, ₹1000 vanishes into thin air. ACID forbids half-finished states.',
    },
    hookPackets: [{ id: 'd24h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Debit -1000', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Partial Write = Lost Money & Corrupted Balances', en: 'Mid-Transaction Crash Corrupts Financial Ledgers' },
    problemText: {
      tenglish: 'Atomicity lekapothe oka step pass ayyi second step fail ayinappudu ledger imbalance avtundi.',
      en: 'Without Atomicity, a crash between debit and credit leaves the bank ledger permanently unbalanced.',
    },
    problemNodeIds: ['tx', 'accA', 'accB'],
    problemErrorNodes: ['accB'],
    problemPackets: [{ id: 'd24p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Crash Before +1000!', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'The 4 ACID Guarantees', en: 'Atomicity, Consistency, Isolation, Durability' },
    archText: {
      tenglish: 'A = All or Nothing. C = Valid rules (Balance >= 0). I = Concurrent transfers collide avvavu. D = Commit ayyaka power poyina data safe!',
      en: 'Atomic (all or nothing), Consistent (rules enforced), Isolated (concurrent TXs don’t interfere), Durable (survives power loss via WAL).',
    },
    archInsight: {
      tenglish: 'ACID = Gold standard of data integrity. Write-Ahead Log (WAL) crash tarvata kooda safe recovery istundi.',
      en: 'WAL (Write-Ahead Logging) ensures committed transactions survive crashes while unfinished ones roll back cleanly.',
    },
    internalTitle: { tenglish: 'Atomic Debit + Credit Commit Together', en: 'Debit and Credit Commit as One Unit' },
    internalText: {
      tenglish: 'Account A -₹1000 mariyu Account B +₹1000 rendu WAL disk lo record ayyake COMMIT avtundi.',
      en: 'Both Account A debit and Account B credit are written to the Write-Ahead Log before committing together.',
    },
    internalPackets: [
      { id: 'd24i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: '-₹1000', durationSec: 1.2, repeat: true },
      { id: 'd24i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: '+₹1000', durationSec: 1.2, delaySec: 0.3, repeat: true },
      { id: 'd24i3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'WAL COMMIT ✓', durationSec: 1.2, delaySec: 0.7, repeat: true },
    ],
    deeperTitle: { tenglish: 'Isolation Prevents Concurrent Overdrafts', en: 'Isolation Shields Concurrent Transfers' },
    deeperText: {
      tenglish: 'Ibbandi lekunda iddaru users okate account nundi okesari withdraw try cheste Isolation okariki okaru wait cheyinchadam valla balance minus loki velladu.',
      en: 'Isolation locks/serializes conflicting updates so two simultaneous transfers cannot double-spend the same balance.',
    },
    deeperPackets: [
      { id: 'd24d1', connectionId: 'c4', direction: 'forward', signal: 'success', label: 'Isolated Lock', durationSec: 1.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Crash Mid-Way → Automatic ROLLBACK Restores ₹1000!', en: 'Failure Mid-Transfer → Clean ROLLBACK Restores Account A' },
    failureText: {
      tenglish: 'Credit fail ayithe Transaction Manager automatic ROLLBACK run chesi Account A ₹1000 ni tirigi restore chestundi — zero money lost!',
      en: 'Because Credit failed, the Transaction Manager runs ROLLBACK, undoing the debit on Account A cleanly.',
    },
    failureErrorNode: 'accB',
    failureRecoveryNode: 'accA',
    failurePackets: [
      { id: 'd24f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Credit Failed', durationSec: 1.3, repeat: true },
      { id: 'd24f2', connectionId: 'c1', direction: 'reverse', signal: 'success', label: 'ROLLBACK +1000', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'ACID properties financial systems, ticket bookings, mariyu inventory management ki unbreakable trust istayi.',
      en: 'ACID guarantees keep financial ledgers, bookings, and mission-critical data rock solid.',
    },
    summaryPackets: [
      { id: 'd24s1', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Atomic', durationSec: 1.3, repeat: true },
      { id: 'd24s2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Consistent', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd24s3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Durable WAL', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd24-q1',
        question: { tenglish: 'ACID lo "Atomicity" ante enti?', en: 'What does "Atomicity" mean in ACID transactions?' },
        options: {
          tenglish: ['All-or-Nothing: Anni steps pass avvali leda motham Rollback avvali', 'Small CSS files', 'Fast caching', 'Multi-region DNS'],
          en: ['All-or-Nothing: either every step succeeds or all steps roll back', 'Splitting DB shards', 'Encrypting HTTP', 'Compressing images'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Atomicity half-completed transactions ni allow cheyyadu.', en: 'Atomicity guarantees no partial transaction ever persists.' },
      },
      {
        id: 'd24-q2',
        question: { tenglish: 'Commit ayyaka power poyina data safe ga undadaniki edi guarantee chestundi?', en: 'Which ACID property guarantees committed data survives a crash or power outage?' },
        options: { tenglish: ['Durability', 'Isolation', 'Availability', 'Sharding'], en: ['Durability', 'Isolation', 'Latency', 'Caching'] },
        correctIndex: 0,
        explanation: { tenglish: 'Durability non-volatile disk & WAL dwara committed data ni save chestundi.', en: 'Durability ensures committed records survive crashes via disk/WAL.' },
      },
      {
        id: 'd24-q3',
        question: { tenglish: 'Parallel transactions okati inkokati corrupt cheyyakunda aapedi edi?', en: 'Which property prevents concurrent transactions from corrupting each other?' },
        options: { tenglish: ['Isolation', 'Durability', 'CDN', 'DNS'], en: ['Isolation', 'Durability', 'Compression', 'CDN'] },
        correctIndex: 0,
        explanation: { tenglish: 'Isolation concurrent transactions madhya interference ni prevent chestundi.', en: 'Isolation keeps concurrent transactions from seeing half-finished state.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 25,
    chapterId: 'distributed',
    topic: 'Observability',
    example: 'Food delivery application monitoring',
    hook: {
      tenglish: 'Application crash aithe developers problem ni ela identify chestaru?',
      en: 'When an app slows down or crashes for users, how do engineers pinpoint the exact bug in minutes?',
    },
    description: {
      tenglish: 'Observability has 3 pillars: Logs (what happened), Metrics (health numbers/alerts), and Distributed Traces (which microservice was slow).',
      en: 'Observability combines Logs, Metrics, and Distributed Traces so teams diagnose latency spikes and failures across microservices fast.',
    },
    tags: ['Observability', 'Logs', 'Metrics', 'Tracing'],
    nodes: [
      { id: 'app', label: 'Delivery App', sublabel: 'Checkout Slow!', type: 'phone', x: 120, y: 245 },
      { id: 'gw', label: 'API Gateway', sublabel: 'TraceID: #tr-91', type: 'gateway', x: 375, y: 245 },
      { id: 'pay', label: 'Payment Node', sublabel: '12ms OK', type: 'server', x: 640, y: 140 },
      { id: 'obs', label: 'Observability Hub', sublabel: 'Logs + Metrics + Traces', type: 'monitor', x: 745, y: 350 },
    ],
    connections: [
      { id: 'c1', from: 'app', to: 'gw', label: 'Request' },
      { id: 'c2', from: 'gw', to: 'pay', label: 'Trace #tr-91', curveOffset: -15 },
      { id: 'c3', from: 'gw', to: 'obs', label: 'Emit Metrics', curveOffset: 15 },
      { id: 'c4', from: 'pay', to: 'obs', label: 'Logs + Span' },
    ],
    hookText: {
      tenglish: '50 microservices unna food delivery app lo "Checkout failed!" ani user complaint chesthe, ye service lo error undo ela kanipettali?',
      en: 'Across 50 microservices, a user reports "Checkout failed!" Without observability, finding the culprit is like searching a dark maze.',
    },
    hookPackets: [{ id: 'd25h', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Checkout Slow!', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Blind Debugging Wastes Hours During Outages', en: 'Flying Blind Without Telemetry Delays Recovery' },
    problemText: {
      tenglish: 'Logs, metrics, tracing lekapothe developers okkokka server SSH chesi guess cheyyalsi vastundi — outage extend avtundi.',
      en: 'SSH-ing into dozens of servers manually wastes precious minutes while revenue and user trust drop.',
    },
    problemNodeIds: ['app', 'gw', 'pay'],
    problemErrorNodes: ['gw', 'pay'],
    problemPackets: [{ id: 'd25p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Where is bug?', durationSec: 1.5, repeat: true }],
    archTitle: { tenglish: 'The 3 Pillars: Logs, Metrics & Traces', en: 'Logs + Metrics + Distributed Tracing Pipeline' },
    archText: {
      tenglish: 'Prathi request ki TraceID attach avtundi. Metrics dashboard (CPU, p99 latency) alert chestundi; Traces exact slow hop chupistayi; Logs error detail istayi.',
      en: 'Metrics trigger alerts on p99 latency; Distributed Traces follow a TraceID across services; Structured Logs show the exact exception.',
    },
    archInsight: {
      tenglish: 'Metrics = Smoke alarm (Something is burning!). Traces = Which room? Logs = Exact spark!',
      en: 'Metrics = Smoke detector; Traces = Which room; Logs = The exact cause of the fire.',
    },
    internalTitle: { tenglish: 'TraceID Follows Request Across Every Hop', en: 'Propagating TraceID Across Microservices' },
    internalText: {
      tenglish: 'Gateway `TraceID: #tr-91` create chesi downstream services ki pass chestundi — anni spans Observability Hub lo timeline la kanipistayi.',
      en: 'Gateway tags requests with TraceID #tr-91 so every downstream span aligns on one visual waterfall timeline.',
    },
    internalPackets: [
      { id: 'd25i1', connectionId: 'c2', direction: 'forward', signal: 'request', label: '#tr-91', durationSec: 1.3, repeat: true },
      { id: 'd25i2', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'p99 Metric', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd25i3', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'JSON Log', durationSec: 1.3, delaySec: 0.7, repeat: true },
    ],
    deeperTitle: { tenglish: 'p95 / p99 Latency vs Average Latency', en: 'Why Engineers Track p99 Latency Instead of Average' },
    deeperText: {
      tenglish: 'Average 50ms unna, slowest 1% users (p99) ki 4 seconds padithe vallu app uninstall chestaru! Anduke p99 monitor chestam.',
      en: 'Averages hide outliers: if 1% of users (p99) wait 4 seconds, thousands of people have a broken checkout.',
    },
    deeperPackets: [
      { id: 'd25d1', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'p99: 110ms ✓', durationSec: 1.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Alert Fires on p99 Spike → Trace Points Straight to Bug!', en: 'Alert Triggers → Trace Pinpoints Failing Span in 30s' },
    failureText: {
      tenglish: 'Error rate 5% cross avvagane Slack/PagerDuty alert vastundi; Trace open cheste Payment DB lock ani 30 seconds lo dorukutundi!',
      en: 'An automated alert fires as error rate spikes, and the Trace waterfall highlights the exact slow query in seconds.',
    },
    failureErrorNode: 'pay',
    failureRecoveryNode: 'obs',
    failurePackets: [
      { id: 'd25f1', connectionId: 'c4', direction: 'forward', signal: 'error', label: 'Alert: DB Lock!', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Observability valla complex distributed systems transparent ga mariyu debug cheyyataniki easy ga untayi.',
      en: 'Logs, Metrics, and Traces give engineering teams x-ray vision into live distributed systems.',
    },
    summaryPackets: [
      { id: 'd25s1', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Metrics', durationSec: 1.3, repeat: true },
      { id: 'd25s2', connectionId: 'c4', direction: 'forward', signal: 'success', label: 'Traces', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd25-q1',
        question: { tenglish: 'Observability lo 3 main pillars enti?', en: 'What are the Three Pillars of Observability?' },
        options: {
          tenglish: ['Logs, Metrics, Distributed Traces', 'HTML, CSS, JS', 'SQL, NoSQL, Cache', 'HTTP, DNS, TLS'],
          en: ['Logs, Metrics, and Distributed Traces', 'HTML, CSS, and JavaScript', 'SQL, Redis, and CDN', 'CPU, RAM, and SSD'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Logs, Metrics, mariyu Traces kalisi full system visibility istayi.', en: 'Logs, Metrics, and Traces together provide complete runtime visibility.' },
      },
      {
        id: 'd25-q2',
        question: { tenglish: 'Oka request ye microservices lo entha time teesukundo chupinchedi edi?', en: 'Which pillar tracks one request across multiple microservices?' },
        options: { tenglish: ['Distributed Tracing (TraceID)', 'Static CSS', 'DNS Lookup', 'Password Hash'], en: ['Distributed Tracing', 'CPU fan speed', 'DNS TTL', 'Cache eviction'] },
        correctIndex: 0,
        explanation: { tenglish: 'Distributed Tracing prathi service hop timing ni TraceID dwara track chestundi.', en: 'Traces attach a TraceID to follow latency across every service hop.' },
      },
      {
        id: 'd25-q3',
        question: { tenglish: 'Average latency kante p99 enduku important?', en: 'Why monitor p99 latency rather than only average latency?' },
        options: {
          tenglish: ['Slowest 1% users experience chese real worst latency ni chupistundi', 'Colors nice untayi', 'Storage zero avtundi', 'Code delete chestundi'],
          en: ['Averages hide worst-case delays affecting your slowest 1% of requests', 'It reduces server RAM', 'It compresses images', 'It skips logs'],
        },
        correctIndex: 0,
        explanation: { tenglish: '99th percentile tail latency issues ni catch chestundi.', en: 'p99 exposes tail latency spikes that averages completely mask.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 26,
    chapterId: 'real-world',
    topic: 'URL Shortener',
    example: 'bit.ly',
    hook: {
      tenglish: 'Pedda URL ni seven characters lo ela convert chestaru?',
      en: 'How does bit.ly turn a 200-character URL into a 7-character link and redirect millions instantly?',
    },
    description: {
      tenglish: 'Base62 encoding (a-z, A-Z, 0-9) 7 characters lo 3.5 trillion unique links istundi; Redis Cache 301/302 redirects ni sub-millisecond lo serve chestundi.',
      en: 'Base62 encoding generates 3.5 trillion short codes in 7 characters, while Redis caches hot links for sub-millisecond 301/302 redirects.',
    },
    tags: ['URL Shortener', 'Base62', 'Redis', 'Redirect'],
    nodes: [
      { id: 'user', label: 'Browser Click', sublabel: 'bit.ly/3xK9aP', type: 'browser', x: 120, y: 245 },
      { id: 'api', label: 'Shortener Service', sublabel: 'Base62 Encoder', type: 'server', x: 380, y: 245 },
      { id: 'redis', label: 'Redis Hot Links', sublabel: '1ms Redirect Cache', type: 'cache', x: 640, y: 140 },
      { id: 'db', label: 'URL Mapping DB', sublabel: 'ShortCode → LongURL', type: 'database', x: 745, y: 345 },
    ],
    connections: [
      { id: 'c1', from: 'user', to: 'api', label: 'GET /3xK9aP' },
      { id: 'c2', from: 'api', to: 'redis', label: '1. Lookup Cache', curveOffset: -15 },
      { id: 'c3', from: 'api', to: 'db', label: '2. If Miss → DB', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'Oka long Amazon product URL ni 7 letters (`3xK9aP`) ga marchadaniki randomness + Base62 math ela pani chestundo chuddam!',
      en: '7 characters of Base62 (62^7) creates over 3.5 trillion unique links! And reads outnumber writes 100:1.',
    },
    hookPackets: [{ id: 'd26h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'bit.ly/3xK9aP', durationSec: 1.3, repeat: true }],
    problemTitle: { tenglish: 'Collision Risk & 100:1 Read Storm on Viral Links', en: 'Hash Collisions & Massive Redirect Read Spikes' },
    problemText: {
      tenglish: 'Random strings clash avvakudadu, mariyu oka viral link 1 million clicks/min vasthe Database down avvakunda redirect cheyyali.',
      en: 'Short codes must never collide, and viral links receiving millions of clicks cannot hammer the disk database every time.',
    },
    problemNodeIds: ['user', 'api', 'db'],
    problemErrorNodes: ['db'],
    problemPackets: [{ id: 'd26p', connectionId: 'c3', direction: 'forward', signal: 'error', label: '1M Redirects!', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Base62 ID Generator + Read-Through Redis Cache', en: 'Base62 Encoding + Cache-First Redirect Pipeline' },
    archText: {
      tenglish: 'Write flow: Unique counter ID ni Base62 ga convert chesi DB lo save chestam. Read flow: Redis cache nundi 1ms lo HTTP 302 redirect!',
      en: 'Writes convert a unique numeric ID into a 7-char Base62 string and store it in DB. Reads hit Redis for instant 302 redirects.',
    },
    archInsight: {
      tenglish: '301 (Permanent) browser lo cache avtundi; 302 (Temporary) prathi click analytics count cheyyadaniki server ki vastundi!',
      en: '301 lets browsers cache the redirect (less server load); 302 hits your server every click so you can track analytics.',
    },
    internalTitle: { tenglish: 'Write: Long URL → Base62 Code Saved in DB', en: 'Shortening Flow: ID → Base62 Short Code' },
    internalText: {
      tenglish: 'ID `198374210` ni Base62 cheste `3xK9aP` vastundi — zero collisions guarantee!',
      en: 'Encoding unique ID 198374210 in Base62 yields 3xK9aP — mathematically collision-free.',
    },
    internalPackets: [
      { id: 'd26i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'POST /shorten', durationSec: 1.3, repeat: true },
      { id: 'd26i2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Save 3xK9aP', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    deeperTitle: { tenglish: 'Read: Viral Clicks Served From Redis in 1ms', en: 'Redirect Flow: Instant 302 from Redis Cache' },
    deeperText: {
      tenglish: 'Users link click chesinappudu Redis lo long URL doriki `302 Found -> Location: https://...` instant ga return avtundi.',
      en: 'Clicks hit Redis Cache first and immediately respond with HTTP 302 Location redirect.',
    },
    deeperPackets: [
      { id: 'd26d1', connectionId: 'c2', direction: 'reverse', signal: 'success', label: '302 Redirect!', durationSec: 1.1, repeat: true },
      { id: 'd26d2', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Open Long URL', durationSec: 1.1, delaySec: 0.4, repeat: true },
    ],
    failureTitle: { tenglish: 'Unknown Short Code or Redis Flush Recovery', en: 'Cache Miss Falls Back Safely to Mapping DB' },
    failureText: {
      tenglish: 'Redis restart ayina Mapping DB nundi URL reload chesi cache warm chestundi; invalid code ki clean 404 page chupistundi.',
      en: 'On cache miss, the service falls back to the Mapping DB and repopulates Redis; unknown codes return 404.',
    },
    failureErrorNode: 'redis',
    failureRecoveryNode: 'db',
    failurePackets: [
      { id: 'd26f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Cache Miss', durationSec: 1.2, repeat: true },
      { id: 'd26f2', connectionId: 'c3', direction: 'reverse', signal: 'success', label: 'DB Fallback ✓', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Base62 math + Redis caching valla bit.ly billions of redirects milliseconds lo serve chestundi.',
      en: 'Combining Base62 ID generation with Redis caching powers billions of instant short-link redirects.',
    },
    summaryPackets: [
      { id: 'd26s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Click', durationSec: 1.1, repeat: true },
      { id: 'd26s2', connectionId: 'c2', direction: 'reverse', signal: 'success', label: '302 Hit', durationSec: 1.1, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd26-q1',
        question: { tenglish: '7-character Base62 lo enni unique URLs generate cheyyochu?', en: 'Approximately how many unique codes fit in 7 Base62 characters (62^7)?' },
        options: { tenglish: ['~3.5 Trillion', 'Only 1,000', '100 Million', '500'], en: ['~3.5 Trillion', '10,000', '1 Million', '620'] },
        correctIndex: 0,
        explanation: { tenglish: '62^7 = 3.52 trillion combinations — decades varaku saripotayi!', en: '62^7 exceeds 3.5 trillion unique combinations.' },
      },
      {
        id: 'd26-q2',
        question: { tenglish: 'Click analytics track cheyyadaniki 301 vs 302 lo edi better?', en: 'Which HTTP redirect status lets your server count every click for analytics?' },
        options: { tenglish: ['302 Found (Temporary)', '301 Permanent (Browser caches)', '404 Not Found', '500 Error'], en: ['302 Found (Temporary)', '301 Moved Permanently', '404 Not Found', '204 No Content'] },
        correctIndex: 0,
        explanation: { tenglish: '301 browser lo cache ayyi server ni skip chestundi; 302 analytics track cheyyataniki server ki vastundi.', en: '302 tells browsers to ask your server each time so clicks can be counted.' },
      },
      {
        id: 'd26-q3',
        question: { tenglish: 'Viral short links fast ga serve cheyyataniki primary helper edi?', en: 'Which layer keeps viral short links from overloading the primary database?' },
        options: { tenglish: ['Redis In-Memory Cache', 'Manual SQL scan', 'Cron job', 'HTML table'], en: ['Redis In-Memory Cache', 'Unindexed SQL', 'FTP Server', 'LocalStorage'] },
        correctIndex: 0,
        explanation: { tenglish: 'Redis hot short links ni RAM lo petti sub-millisecond redirects istundi.', en: 'Redis serves popular short codes directly from RAM.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 27,
    chapterId: 'real-world',
    topic: 'WhatsApp System Design',
    example: 'Message sent → delivered → seen',
    hook: {
      tenglish: 'WhatsApp lo blue tick ela vastundi?',
      en: 'How does WhatsApp deliver messages in real time and show single, double, and blue ticks?',
    },
    description: {
      tenglish: 'Persistent WebSockets two-way real-time connection open unchutayi: Single Tick (server received), Double Grey (device delivered), Double Blue (user read).',
      en: 'Persistent WebSockets keep bidirectional connections open: 1 tick = server ACK, 2 grey ticks = delivered to device, 2 blue ticks = read.',
    },
    tags: ['WhatsApp', 'WebSockets', 'Real-Time', 'Chat'],
    nodes: [
      { id: 'alice', label: 'Alice (Sender)', sublabel: '✓ → ✓✓ → Blue ✓✓', type: 'phone', x: 115, y: 245 },
      { id: 'ws', label: 'WebSocket Gateway', sublabel: 'Live Connections', type: 'gateway', x: 375, y: 245 },
      { id: 'chat-svc', label: 'Chat & Presence', sublabel: 'Online / Offline Map', type: 'server', x: 605, y: 145 },
      { id: 'inbox', label: 'Offline Inbox DB', sublabel: 'Store Until Online', type: 'queue', x: 605, y: 355 },
      { id: 'bob', label: 'Bob (Receiver)', sublabel: 'Live WebSocket', type: 'phone', x: 800, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'alice', to: 'ws', label: 'Send Msg' },
      { id: 'c2', from: 'ws', to: 'chat-svc', label: 'Route', curveOffset: -14 },
      { id: 'c3', from: 'chat-svc', to: 'bob', label: 'Push Live', curveOffset: -14 },
      { id: 'c4', from: 'ws', to: 'inbox', label: 'If Bob Offline', curveOffset: 14 },
    ],
    hookText: {
      tenglish: 'Normal HTTP lo server munduga client ki message pampaledu. Mari Bob phone ki message instant ga push avvadam & blue tick tirigi ravadam ela?',
      en: 'In standard HTTP, the server cannot push new messages unprompted. How does WhatsApp push chats instantly and flip ticks to blue?',
    },
    hookPackets: [{ id: 'd27h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Hi Bob!', durationSec: 1.3, repeat: true }],
    problemTitle: { tenglish: 'HTTP Polling Every Second Drains Phone Battery & Servers', en: 'Polling Every Second Kills Battery & Wastes Bandwidth' },
    problemText: {
      tenglish: 'Phone prathi second "New message unda?" ani HTTP poll cheste battery fast ga ayipoyi servers choke avtayi.',
      en: 'Repeatedly polling HTTP endpoints wastes 99% empty requests, draining mobile batteries and flooding servers.',
    },
    problemNodeIds: ['alice', 'ws'],
    problemErrorNodes: ['ws'],
    problemPackets: [{ id: 'd27p', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Empty Poll x100', durationSec: 1.2, repeat: true }],
    archTitle: { tenglish: 'Persistent WebSockets + Presence + Offline Queue', en: 'Bidirectional WebSockets + Offline Store-and-Forward' },
    archText: {
      tenglish: 'Alice & Bob server tho permanent WebSocket tunnel open unchutaru. Bob online unte live push; offline unte Offline Inbox DB lo wait chestundi.',
      en: 'Clients hold open persistent WebSockets. If Bob is online, messages push directly; if offline, they wait safely in Offline Inbox.',
    },
    archInsight: {
      tenglish: '1 Tick = Server received. 2 Grey Ticks = Bob device received. 2 Blue Ticks = Bob chat open chesadu!',
      en: 'Single Tick = Server ACK; Double Grey = Device ACK; Double Blue = Read Receipt event pushed back.',
    },
    internalTitle: { tenglish: 'Live Delivery: Sent (✓) → Delivered (✓✓)', en: 'Tracing Sent (1 Tick) to Delivered (2 Ticks)' },
    internalText: {
      tenglish: 'WebSocket server receive cheyyagane Alice ki Single Tick (✓) istundi. Bob phone receive cheyyagane Double Tick (✓✓) ACK tirigi vastundi!',
      en: 'Server ACKs Alice with 1 tick; once pushed to Bob’s live WebSocket, Bob’s app sends a delivery ACK giving 2 grey ticks.',
    },
    internalPackets: [
      { id: 'd27i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Msg ✓', durationSec: 1.2, repeat: true },
      { id: 'd27i2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Push to Bob', durationSec: 1.2, delaySec: 0.4, repeat: true },
      { id: 'd27i3', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Delivered ✓✓', durationSec: 1.2, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Blue Tick: Bob Opens Chat → Read Receipt Event', en: 'Blue Ticks: Read Receipt Event Flows Back' },
    deeperText: {
      tenglish: 'Bob screen lo message chusinappudu `read_receipt` packet tirigi Alice ki velli ticks ni Blue ga marustundi!',
      en: 'When Bob opens the chat thread, a read-receipt event travels back over WebSocket turning Alice’s ticks blue.',
    },
    deeperPackets: [
      { id: 'd27d1', connectionId: 'c3', direction: 'reverse', signal: 'response', label: 'Read Event', durationSec: 1.2, repeat: true },
      { id: 'd27d2', connectionId: 'c1', direction: 'reverse', signal: 'success', label: 'Blue ✓✓', durationSec: 1.2, delaySec: 0.5, repeat: true },
    ],
    failureTitle: { tenglish: 'Bob Offline / Airplane Mode → Offline Inbox Saves Msg!', en: 'Receiver Offline → Store-and-Forward Until Reconnect' },
    failureText: {
      tenglish: 'Bob internet off lo unte message Offline Inbox lo store avtundi (Alice ki 1 Tick). Bob online ragane ventane push ayi 2 Ticks avtayi!',
      en: 'If Bob is offline, the message stays queued in Offline Inbox (Alice sees 1 tick) and delivers the instant Bob reconnects.',
    },
    failureErrorNode: 'bob',
    failureRecoveryNode: 'inbox',
    failurePackets: [
      { id: 'd27f1', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Queued Offline', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'WebSockets, presence tracking, mariyu offline store-and-forward queues WhatsApp lanti instant chat ni drive chestayi.',
      en: 'WebSockets and store-and-forward queues deliver instant messaging and real-time delivery receipts globally.',
    },
    summaryPackets: [
      { id: 'd27s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Chat', durationSec: 1.2, repeat: true },
      { id: 'd27s2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Push', durationSec: 1.2, delaySec: 0.3, repeat: true },
      { id: 'd27s3', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Blue ✓✓', durationSec: 1.2, delaySec: 0.7, repeat: true },
    ],
    quiz: [
      {
        id: 'd27-q1',
        question: { tenglish: 'Real-time two-way chat push kosam HTTP polling kante edi best?', en: 'Which protocol gives persistent two-way real-time chat communication?' },
        options: { tenglish: ['WebSockets', 'Static HTML', 'FTP', 'Batch CSV'], en: ['WebSockets', 'HTTP 1.0 Polling', 'SMTP', 'Static DNS'] },
        correctIndex: 0,
        explanation: { tenglish: 'WebSockets open bidirectional channel unchutayi, so server instant push cheyyagaladu.', en: 'WebSockets maintain an open bidirectional tunnel for instant pushes.' },
      },
      {
        id: 'd27-q2',
        question: { tenglish: 'WhatsApp lo Single Grey Tick denni chupistundi?', en: 'What does a single grey tick mean?' },
        options: { tenglish: ['Message server ki safe ga reach ayyindi (receiver offline undochu)', 'Receiver chadivadu', 'Message failed', 'Account blocked'], en: ['Server received the message (not yet delivered to receiver device)', 'Receiver read it', 'Message deleted', 'Encryption failed'] },
        correctIndex: 0,
        explanation: { tenglish: 'Single tick = server received; Double grey = receiver device delivered.', en: '1 tick confirms server receipt; 2 grey ticks confirm device delivery.' },
      },
      {
        id: 'd27-q3',
        question: { tenglish: 'Receiver offline unappudu messages ekkada wait chestayi?', en: 'Where are messages held while the recipient is offline?' },
        options: { tenglish: ['Offline Inbox / Message Queue until reconnect', 'Sender browser cookies lo', 'Deleted immediately', 'DNS server'], en: ['Server Offline Inbox / Queue until reconnect', 'Discarded immediately', 'Stored in DNS', 'Sender CSS'] },
        correctIndex: 0,
        explanation: { tenglish: 'Offline inbox messages hold chesi user online ragane deliver chesi delete chestundi.', en: 'Undelivered messages queue safely until the user reconnects.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 28,
    chapterId: 'real-world',
    topic: 'Instagram Feed System Design',
    example: 'Personalized social media feed',
    hook: {
      tenglish: 'Mee feed lo ye post mundu ravali ani system ela decide chestundi?',
      en: 'How does Instagram assemble and rank your personalized home feed in under 200ms?',
    },
    description: {
      tenglish: 'Feed generation uses Fan-out on Write (pre-building followers feeds in Redis) + Hybrid Fan-out on Read for mega-celebrities + ML Ranking.',
      en: 'Instagram pre-computes feeds into Redis via Fan-out on Write, blends celebrity posts via Fan-out on Read, and ranks by relevance.',
    },
    tags: ['Instagram', 'Feed', 'Fan-Out', 'Ranking'],
    nodes: [
      { id: 'creator', label: 'Creator Posts Photo', sublabel: 'Post Event', type: 'phone', x: 115, y: 245 },
      { id: 'fanout', label: 'Fan-Out Service', sublabel: 'Push vs Pull Hybrid', type: 'worker', x: 375, y: 245 },
      { id: 'feed-cache', label: 'User Feed Cache', sublabel: 'Redis Pre-Built List', type: 'cache', x: 640, y: 145 },
      { id: 'celeb', label: 'Celebrity Store', sublabel: 'Pull on Read (>1M)', type: 'database', x: 640, y: 350 },
      { id: 'viewer', label: 'You Open App', sublabel: 'Ranked 200ms Feed', type: 'browser', x: 815, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'creator', to: 'fanout', label: 'Upload Post' },
      { id: 'c2', from: 'fanout', to: 'feed-cache', label: 'Push Followers', curveOffset: -14 },
      { id: 'c3', from: 'fanout', to: 'celeb', label: 'If Celebrity', curveOffset: 14 },
      { id: 'c4', from: 'feed-cache', to: 'viewer', label: 'Instant Merge' },
      { id: 'c5', from: 'celeb', to: 'viewer', label: 'Merge Pull' },
    ],
    hookText: {
      tenglish: 'Meeru 500 mandi ni follow avutunnaru. App open chesina 0.2 seconds lo vallandari kotha photos sort ayyi screen meeda ela kanipistayi?',
      en: 'You follow 500 accounts. Querying 500 users’ posts and sorting them live every time you open the app would take ages!',
    },
    hookPackets: [{ id: 'd28h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'New Photo!', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Querying 500 Friends Live on Every Refresh Is Too Slow', en: 'Live SQL Joins Across 500 Followed Accounts Timeout' },
    problemText: {
      tenglish: 'Prathi app open lo 500 timelines merge cheyyalante seconds padutundi — feed infinite scroll freeze avtundi.',
      en: 'Joining hundreds of timelines dynamically on every scroll kills read latency.',
    },
    problemNodeIds: ['creator', 'celeb', 'viewer'],
    problemErrorNodes: ['celeb'],
    problemPackets: [{ id: 'd28p', connectionId: 'c5', direction: 'forward', signal: 'error', label: '500-Way Join!', durationSec: 1.6, repeat: true }],
    archTitle: { tenglish: 'Hybrid Fan-Out (Push Normal Users, Pull Celebrities)', en: 'Hybrid Push + Pull Feed Architecture' },
    archText: {
      tenglish: 'Normal friend post pedithe Fan-Out Service followers Redis feeds lo mundhe push chestundi (Fast Read!). Kani Virat Kohli (250M followers) post chesthe Pull on Read vadataru!',
      en: 'Normal users’ posts are pushed into followers’ Redis caches immediately; mega-celebrities are pulled at read time to avoid 250M cache writes.',
    },
    archInsight: {
      tenglish: 'Celebrity Problem: 100M followers ki okesari push cheste Redis melt avtundi — anduke Hybrid Push + Pull vadataru!',
      en: 'The Celebrity Problem is solved by mixing Fan-out on Write for normal accounts with Fan-out on Read for mega-influencers.',
    },
    internalTitle: { tenglish: 'Fan-Out on Write: Pre-Building Your Feed in Redis', en: 'Pre-Computing Timelines in Redis' },
    internalText: {
      tenglish: 'Friend photo upload cheyyagane Fan-Out Worker mee Redis feed list lo aa Post ID add chestundi.',
      en: 'When a friend posts, workers push that post ID directly into followers’ pre-built Redis feed lists.',
    },
    internalPackets: [
      { id: 'd28i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Post #99', durationSec: 1.2, repeat: true },
      { id: 'd28i2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Push to 500', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    deeperTitle: { tenglish: 'Read + ML Ranking Merges Feed in 200ms', en: 'Merging Pre-Built Cache + Celebrity Pull + ML Ranker' },
    deeperText: {
      tenglish: 'Meeru app open cheyyagane pre-built Redis cache + followed celebrities posts merge ayi ML model engagement score prakaram top lo rank chestundi.',
      en: 'When you open Instagram, your cached timeline merges with followed celebrities and passes through an ML ranker.',
    },
    deeperPackets: [
      { id: 'd28d1', connectionId: 'c4', direction: 'forward', signal: 'success', label: 'Cached Posts', durationSec: 1.1, repeat: true },
      { id: 'd28d2', connectionId: 'c5', direction: 'forward', signal: 'response', label: '+ Celeb Posts', durationSec: 1.3, delaySec: 0.3, repeat: true },
    ],
    failureTitle: { tenglish: 'Celebrity Fan-Out Storm Avoided via Pull Fallback', en: 'Avoiding Fan-Out Storms on Mega-Accounts' },
    failureText: {
      tenglish: 'Celebrity account ki accidental push run ayithe queue spike avtundi; Hybrid flag aa account ni automatic ga Pull mode lo unchutundi.',
      en: 'Separating mega-accounts into pull-on-read protects the write fan-out queues from massive bursts.',
    },
    failureErrorNode: 'celeb',
    failureRecoveryNode: 'feed-cache',
    failurePackets: [
      { id: 'd28f1', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Skip Push ✓', durationSec: 1.3, repeat: true },
      { id: 'd28f2', connectionId: 'c4', direction: 'forward', signal: 'success', label: 'Feed Healthy', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Pre-computed Redis feeds + Hybrid Celebrity Pull + Ranking models Instagram feed ni instant ga unchutayi.',
      en: 'Hybrid fan-out plus Redis caching keeps personalized feeds fast even at hundreds of millions of users.',
    },
    summaryPackets: [
      { id: 'd28s1', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Fan-out', durationSec: 1.3, repeat: true },
      { id: 'd28s2', connectionId: 'c4', direction: 'forward', signal: 'success', label: '200ms Feed', durationSec: 1.3, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd28-q1',
        question: { tenglish: 'Fan-out on Write ante enti?', en: 'What does "Fan-out on Write" do?' },
        options: {
          tenglish: ['Post upload ayinappude followers feeds lo mundhe push cheyyadam', 'Post delete cheyyadam', 'User open chesaka wait cheyyadam', 'Images blur cheyyadam'],
          en: ['Pre-populates followers’ feed caches the moment a post is created', 'Queries all friends live on read', 'Compresses SQL', 'Sends emails only'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Write time lo pre-compute cheyyadam valla feed reading instant avtundi.', en: 'Doing the work at write time makes opening the feed super fast.' },
      },
      {
        id: 'd28-q2',
        question: { tenglish: '100M followers unna celebrities ki Fan-out on Write enduku cheyyaru?', en: 'Why avoid Fan-out on Write for celebrities with 100M followers?' },
        options: { tenglish: ['Oka post ki 100M cache writes massive bottleneck create chestayi', 'Celebrities photos upload cheyyaru', 'Redis 100M support cheyyadu', 'CSS break avtundi'], en: ['Writing to 100M caches for one post causes huge write amplification', 'Celebrities use FTP', 'Browsers reject it', 'It turns off HTTPS'] },
        correctIndex: 0,
        explanation: { tenglish: 'Hybrid model lo celebrities posts ni read time lo merge chestaru.', en: 'Hybrid systems pull mega-celebrity posts at read time instead.' },
      },
      {
        id: 'd28-q3',
        question: { tenglish: 'Feed lo ye post top lo kanipinchalo decide chesedi edi?', en: 'What decides the order of posts in a modern social feed?' },
        options: { tenglish: ['ML Ranking Model (Relevance + Recency + Engagement)', 'Alphabetical username order', 'Random shuffle only', 'File size'], en: ['Ranking model scoring engagement, affinity, and recency', 'Alphabetical order', 'Disk sector ID', 'Random number'] },
        correctIndex: 0,
        explanation: { tenglish: 'Ranking pipelines engagement, recency, mariyu user interest score chesi top posts chupistayi.', en: 'Ranking models score relevance and engagement to surface the best posts.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 29,
    chapterId: 'real-world',
    topic: 'YouTube Video Streaming',
    example: 'Video upload → processing → playback',
    hook: {
      tenglish: 'Upload chesina video 1080p, 480p ela avtundi?',
      en: 'How does one uploaded video file magically become 1080p, 720p, 480p, and stream smoothly?',
    },
    description: {
      tenglish: 'YouTube uploaded raw videos ni chunks ga split chesi async transcoding workers tho multiple resolutions (HLS/DASH) create chesi CDN lo store chestundi.',
      en: 'YouTube splits raw uploads into chunks, transcodes multiple resolutions asynchronously via worker queues, and serves adaptive segments via CDN.',
    },
    tags: ['YouTube', 'Transcoding', 'HLS', 'Adaptive Bitrate'],
    nodes: [
      { id: 'creator', label: 'Creator Upload', sublabel: 'Raw 4K .mp4 (2GB)', type: 'client', x: 115, y: 245 },
      { id: 'raw', label: 'Object Storage (S3)', sublabel: 'Raw Video + Chunks', type: 'database', x: 350, y: 245 },
      { id: 'transcode', label: 'Transcoder Queue', sublabel: '1080p / 720p / 360p', type: 'worker', x: 565, y: 145 },
      { id: 'cdn', label: 'Global Video CDN', sublabel: 'HLS Segments', type: 'cdn', x: 565, y: 350 },
      { id: 'viewer', label: 'Mobile Viewer', sublabel: 'Adaptive Bitrate', type: 'phone', x: 800, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'creator', to: 'raw', label: 'Chunked Upload' },
      { id: 'c2', from: 'raw', to: 'transcode', label: 'Async Encode', curveOffset: -14 },
      { id: 'c3', from: 'transcode', to: 'cdn', label: 'Push Segments' },
      { id: 'c4', from: 'cdn', to: 'viewer', label: 'HLS Stream' },
    ],
    hookText: {
      tenglish: 'Creator 2GB 4K video upload cheste, slow 3G mobile user aa 2GB file download cheyyaledu! System danni chinna 2-second chunks & multiple qualities ga marchali.',
      en: 'A creator uploads a 2GB 4K file, yet someone on slow train 4G needs smooth 360p playback without downloading 2GB first.',
    },
    hookPackets: [{ id: 'd29h', connectionId: 'c1', direction: 'forward', signal: 'request', label: '2GB 4K Video', durationSec: 1.6, repeat: true }],
    problemTitle: { tenglish: 'Single Raw Video File Breaks on Slow Networks', en: 'Serving One Giant File Causes Endless Buffering' },
    problemText: {
      tenglish: 'Oka pedda MP4 file play avvalante heavy bandwidth kavali — network drop ayithe playback freeze avtundi.',
      en: 'One huge video file cannot adapt to changing mobile signal strength and saturates origin servers.',
    },
    problemNodeIds: ['raw', 'viewer'],
    problemErrorNodes: ['viewer'],
    problemPackets: [{ id: 'd29p', connectionId: 'c4', direction: 'forward', signal: 'error', label: 'Buffering 2GB!', durationSec: 1.6, repeat: true }],
    archTitle: { tenglish: 'DAG Transcoding Pipeline + Adaptive Bitrate (HLS/DASH)', en: 'Chunked Upload → Parallel Transcoding → CDN Streaming' },
    archText: {
      tenglish: 'Raw video ni 2-second segments ga cut chesi parallel Transcoder workers ki pampistam. Prathi chunk ki 1080p, 720p, 480p, 360p files ready avtayi.',
      en: 'Videos split into short segments encoded in parallel across resolutions (1080p–360p) and pushed to global CDN edges.',
    },
    archInsight: {
      tenglish: 'Adaptive Bitrate Streaming: Mee WiFi fast unte 1080p chunk, tunnel loki velli signal slow ayithe next 2s chunk 360p lo vastundi — zero buffering!',
      en: 'Adaptive Bitrate (ABR) lets the player switch seamlessly between 1080p and 360p per 2-second segment as your signal changes.',
    },
    internalTitle: { tenglish: 'Parallel Transcoding Cuts 2-Hour Wait to 3 Minutes', en: 'Parallel Chunk Transcoding Speeds Processing' },
    internalText: {
      tenglish: 'Oka 60-minute video ni 1800 chunks ga split chesi multiple workers parallel ga encode chestayi — chala fast ga publish avtundi!',
      en: 'Splitting the upload into segments lets dozens of workers encode 1080p/720p/360p simultaneously.',
    },
    internalPackets: [
      { id: 'd29i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Raw Chunks', durationSec: 1.2, repeat: true },
      { id: 'd29i2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Encode 1080/480', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd29i3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Push CDN', durationSec: 1.3, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Adaptive Bitrate Switches Quality Mid-Video', en: 'Player Auto-Switches Bitrate Between Segments' },
    deeperText: {
      tenglish: 'Player bandwidth monitor cheskuntu right resolution segment CDN nundi fetch chestundi.',
      en: 'The player reads an HLS manifest and picks 1080p segments on WiFi or 360p segments when bandwidth dips.',
    },
    deeperPackets: [
      { id: 'd29d1', connectionId: 'c4', direction: 'forward', signal: 'success', label: '1080p → 480p ✓', durationSec: 1.2, repeat: true },
    ],
    failureTitle: { tenglish: 'Worker Crash During Encode? Retry Only That 2s Chunk!', en: 'Worker Fails? Only One 2-Second Chunk Retries' },
    failureText: {
      tenglish: 'Chunk #42 encode chestunna worker crash ayina, queue aa okka 2-second chunk ni inkoka worker ki istundi — motham 2GB restart cheyyalsina pani ledu!',
      en: 'If a worker dies encoding chunk #42, only that single 2-second chunk retries instead of restarting the whole 2GB video.',
    },
    failureErrorNode: 'transcode',
    failureRecoveryNode: 'cdn',
    failurePackets: [
      { id: 'd29f1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Chunk #42 Fail', durationSec: 1.2, repeat: true },
      { id: 'd29f2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Retried OK ✓', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Chunked uploads, parallel transcoding, ABR streaming, mariyu CDNs YouTube smooth playback ki secret sauce.',
      en: 'Chunked transcoding, adaptive bitrate (ABR), and edge CDNs power smooth global video playback.',
    },
    summaryPackets: [
      { id: 'd29s1', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Transcode', durationSec: 1.3, repeat: true },
      { id: 'd29s2', connectionId: 'c4', direction: 'forward', signal: 'success', label: 'ABR Stream', durationSec: 1.2, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd29-q1',
        question: { tenglish: 'Video ni multiple qualities (1080p, 720p, 480p) lo marchadaniki em antaru?', en: 'What is the process of converting one video into 1080p, 720p, and 480p called?' },
        options: { tenglish: ['Transcoding', 'Sharding', 'DNS Lookup', 'Rate Limiting'], en: ['Transcoding', 'Database Sharding', 'TLS Handshake', 'Indexing'] },
        correctIndex: 0,
        explanation: { tenglish: 'Transcoding video formats & resolutions ni multiple bitrates lo encode chestundi.', en: 'Transcoding encodes raw video into multiple resolutions and bitrates.' },
      },
      {
        id: 'd29-q2',
        question: { tenglish: 'Network slow ayinappudu playback pause avvakunda quality automatic ga taggadam deni valla?', en: 'What lets the video player drop from 1080p to 480p mid-stream without buffering?' },
        options: { tenglish: ['Adaptive Bitrate Streaming (HLS / DASH)', 'SQL Indexing', 'Circuit Breaker', 'ACID'], en: ['Adaptive Bitrate Streaming (HLS / DASH)', 'SQL B-Tree', 'ACID Rollback', 'Base62'] },
        correctIndex: 0,
        explanation: { tenglish: 'HLS/DASH segment by segment internet speed check chesi matching quality fetch chestayi.', en: 'Adaptive Bitrate protocols select the best segment quality dynamically.' },
      },
      {
        id: 'd29-q3',
        question: { tenglish: 'Pedda video ni chinna chunks ga split chesi encode cheyyadam valla benefit enti?', en: 'Why split a raw video into 2-second chunks before transcoding?' },
        options: { tenglish: ['Parallel processing speed + okka chunk fail ayina easy retry', 'Colors brighter avtayi', 'No storage needed', 'Skips CDN'], en: ['Parallel worker speed and cheap per-chunk failure retries', 'Skips CDN', 'Removes audio', 'Deletes S3'] },
        correctIndex: 0,
        explanation: { tenglish: 'Parallel workers fast ga encode chestayi mariyu failed chunks matrame retry avtayi.', en: 'Chunking enables parallel encoding and resilient retries.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 30,
    chapterId: 'real-world',
    topic: 'Netflix System Design',
    example: 'Global video streaming',
    hook: {
      tenglish: 'Millions of people okesari Netflix ela chustunnaru?',
      en: 'How do hundreds of millions of people stream 4K Netflix simultaneously with near-zero buffering?',
    },
    description: {
      tenglish: 'Netflix Control Plane (AWS Cloud: login, search, recommendations) ni Data Plane (Open Connect ISP Edge boxes inside local telecom networks) nundi separate chestundi!',
      en: 'Netflix separates its AWS Control Plane (auth, search, recommendations) from its Open Connect Data Plane (custom video caches placed inside local ISPs).',
    },
    tags: ['Netflix', 'Open Connect', 'Control Plane', 'Global Scale'],
    nodes: [
      { id: 'tv', label: 'Smart TV / App', sublabel: '4K Dolby Vision', type: 'tv', x: 115, y: 245 },
      { id: 'ctrl', label: 'AWS Control Plane', sublabel: 'Auth, Catalog, ML Recs', type: 'gateway', x: 400, y: 145 },
      { id: 'oca', label: 'Open Connect (ISP Box)', sublabel: 'Video Inside Local ISP!', type: 'cdn', x: 430, y: 350 },
      { id: 'catalog', label: 'Catalog & Profile DB', sublabel: 'Continue Watching', type: 'database', x: 750, y: 145 },
      { id: 'origin', label: 'S3 Master Vault', sublabel: 'Nightly Pre-Fill', type: 'server', x: 750, y: 350 },
    ],
    connections: [
      { id: 'c1', from: 'tv', to: 'ctrl', label: 'Browse & Play Token', curveOffset: -15 },
      { id: 'c2', from: 'ctrl', to: 'catalog', label: 'Personalized Row' },
      { id: 'c3', from: 'tv', to: 'oca', label: '4K Stream (5ms!)', curveOffset: 15 },
      { id: 'c4', from: 'origin', to: 'oca', label: 'Off-Peak Pre-Load' },
    ],
    hookText: {
      tenglish: 'Stranger Things kotha season release ayinappudu prapancham mottam okesari Play nokkutaru! Public internet kooda ee traffic ni tattukoledu — mari Netflix ela deliver chestundi?',
      en: 'When a blockbuster season drops, millions press Play at once. Even public internet backbones would choke — how does Netflix pull it off?',
    },
    hookPackets: [{ id: 'd30h', connectionId: 'c3', direction: 'reverse', signal: 'request', label: '4K Drop Night!', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Streaming Petabytes From Central Cloud Would Melt the Internet', en: 'Streaming 4K Video From Central Cloud Overwhelms Backbones' },
    problemText: {
      tenglish: 'Millions of 4K streams central cloud nundi public ISP links meeda travel cheste congestion & buffering valla nobody can watch.',
      en: 'Pushing petabits of 4K video across long-haul ISP links saturates public transit networks.',
    },
    problemNodeIds: ['tv', 'origin'],
    problemErrorNodes: ['origin'],
    problemPackets: [{ id: 'd30p', connectionId: 'c4', direction: 'reverse', signal: 'error', label: 'Transit Jam!', durationSec: 1.6, repeat: true }],
    archTitle: { tenglish: 'Control Plane (AWS) + Open Connect Appliances Inside Local ISPs', en: 'Control Plane vs Open Connect Data Plane' },
    archText: {
      tenglish: 'Netflix mee local internet provider (Airtel/Jio/Comcast) office lone custom storage servers (Open Connect Appliances) pettindi! Night time lo trending movies akkada pre-load avtayi.',
      en: 'Netflix places Open Connect Appliances (OCAs) directly inside local ISPs (Airtel, Jio, Comcast). Popular shows pre-load overnight!',
    },
    archInsight: {
      tenglish: 'Data Plane inside your ISP = Video mee city cable nunde vastundi, ocean/AWS cross cheyyadu!',
      en: 'By embedding Open Connect inside your local ISP, 4K streams travel only a few miles — zero internet backbone bottleneck.',
    },
    internalTitle: { tenglish: 'Play Flow: AWS Gives Manifest → Local ISP Box Streams 4K', en: 'Control Plane Authorizes; Open Connect Streams' },
    internalText: {
      tenglish: 'Smart TV AWS Control Plane nundi user profile & URL manifest teeskuntundi. Next second lo actual heavy 4K video local ISP Open Connect Box nundi 5ms lo stream avtundi!',
      en: 'Your TV gets your profile and playback URL from AWS Control Plane, then pulls heavy 4K chunks directly from the local ISP Open Connect box.',
    },
    internalPackets: [
      { id: 'd30i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Play Auth', durationSec: 1.1, repeat: true },
      { id: 'd30i2', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'OCA URL', durationSec: 1.1, delaySec: 0.4, repeat: true },
      { id: 'd30i3', connectionId: 'c3', direction: 'reverse', signal: 'success', label: '4K 5ms Stream', durationSec: 1.0, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Predictive Pre-Positioning at 3 AM', en: 'Overnight Predictive Caching Before Release Day' },
    deeperText: {
      tenglish: 'Traffic takkuva unna midnight hours lo ML models predict chesina top shows ISP Open Connect boxes lo mundhe download avtayi!',
      en: 'During quiet off-peak hours (2–5 AM), Netflix pushes predicted hit shows from S3 Vaults onto local ISP OCA drives.',
    },
    deeperPackets: [
      { id: 'd30d1', connectionId: 'c4', direction: 'forward', signal: 'async', label: '3AM Pre-Load', durationSec: 1.5, repeat: true },
    ],
    failureTitle: { tenglish: 'Chaos Engineering: AWS Microservice Crash? Graceful Playback!', en: 'Chaos Monkey Testing Keeps Playback Resilient' },
    failureText: {
      tenglish: 'Personalization service fail ayina Netflix home screen popular fallback rows chupinchi playback continuous ga unchutundi — Chaos Monkey tho regular ga test chestaru!',
      en: 'Even if recommendations fail in AWS, Netflix degrades gracefully to cached rows while Open Connect keeps 4K playback uninterrupted.',
    },
    failureErrorNode: 'ctrl',
    failureRecoveryNode: 'oca',
    failurePackets: [
      { id: 'd30f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Recs Down', durationSec: 1.3, repeat: true },
      { id: 'd30f2', connectionId: 'c3', direction: 'reverse', signal: 'success', label: '4K Plays On ✓', durationSec: 1.2, repeat: true },
    ],
    summaryText: {
      tenglish: 'Congratulations! 30 Days lo mee system design foundation nundi global Netflix architecture varaku complete chesaru!',
      en: 'Congratulations! You’ve journeyed from Day 01 fundamentals all the way to global Netflix-scale architecture.',
    },
    summaryPackets: [
      { id: 'd30s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Control', durationSec: 1.2, repeat: true },
      { id: 'd30s2', connectionId: 'c3', direction: 'reverse', signal: 'success', label: 'Open Connect 4K', durationSec: 1.1, delaySec: 0.4, repeat: true },
      { id: 'd30s3', connectionId: 'c4', direction: 'forward', signal: 'async', label: 'Pre-Fill', durationSec: 1.4, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd30-q1',
        question: { tenglish: 'Netflix Open Connect Appliances (OCAs) ekkada place chestaru?', en: 'Where does Netflix place its Open Connect Appliances (OCAs)?' },
        options: {
          tenglish: ['Local Internet Service Providers (ISPs) networks lopala', 'Users pockets lo', 'Only one US server lo', 'Browser cookies lo'],
          en: ['Directly inside local ISP networks worldwide', 'Inside user TVs', 'Only in one Virginia building', 'On DNS servers'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'ISP networks lopala pettadam valla heavy 4K video user ki shortest distance nundi vastundi.', en: 'Embedding OCAs inside ISPs brings 4K video right next to subscribers.' },
      },
      {
        id: 'd30-q2',
        question: { tenglish: 'Netflix architecture lo AWS Control Plane em handle chestundi?', en: 'What does Netflix’s AWS Control Plane handle?' },
        options: {
          tenglish: ['Login, Search, Profiles, Billing, Recommendations', 'Raw 4K video streaming bytes only', 'ISP fiber cables', 'TV remote batteries'],
          en: ['Auth, Search, Profiles, Billing, and ML Recommendations', 'Direct 4K chunk bytes only', 'Home WiFi passwords', 'Local router firmware'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Control Plane metadata & personalization handle chestundi; Data Plane (Open Connect) video bytes stream chestundi.', en: 'AWS runs business logic and personalization; Open Connect delivers the video bytes.' },
      },
      {
        id: 'd30-q3',
        question: { tenglish: 'Production lo random servers ni off chesi resilience test chese Netflix tool edi?', en: 'What practice/tool did Netflix pioneer to test resilience in production?' },
        options: { tenglish: ['Chaos Engineering (Chaos Monkey)', 'Full Table Scan', 'Plain HTTP', 'Manual Excel'], en: ['Chaos Engineering (Chaos Monkey)', 'B-Tree Indexing', 'Base62', 'Long Polling'] },
        correctIndex: 0,
        explanation: { tenglish: 'Chaos Monkey intentional ga instances fail chesi system survival verify chestundi.', en: 'Chaos Engineering proactively injects faults to verify graceful recovery.' },
      },
    ],
  }),
]
