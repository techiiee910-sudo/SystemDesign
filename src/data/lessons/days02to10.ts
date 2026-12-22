import { CLIENT_SERVER_LESSON } from '../../animations/clientServerAnimation'
import { buildLessonFromBlueprint } from './lessonFactory'
import type { LessonData } from '../../types/lesson'

export const DAYS_02_TO_10: LessonData[] = [
  CLIENT_SERVER_LESSON,

  buildLessonFromBlueprint({
    day: 3,
    chapterId: 'communication',
    topic: 'DNS, HTTP & HTTPS',
    example: 'Typing google.com and public WiFi security',
    hook: {
      tenglish: 'Free WiFi lo password steal avvochu, HTTPS lekapothe!',
      en: 'Your password can be stolen on free airport WiFi if HTTPS is missing!',
    },
    description: {
      tenglish: 'DNS website peru ni IP address ga marustundi; HTTPS aa communication ni lock chestundi.',
      en: 'DNS translates human domain names into IP addresses, while HTTPS encrypts traffic against eavesdroppers.',
    },
    tags: ['DNS', 'HTTP', 'HTTPS', 'TLS'],
    nodes: [
      { id: 'laptop', label: 'User Laptop', sublabel: 'google.com', type: 'client', x: 130, y: 250 },
      { id: 'dns', label: 'DNS Resolver', sublabel: 'Phonebook → IP', type: 'dns', x: 350, y: 120 },
      { id: 'wifi', label: 'Public WiFi', sublabel: 'Network Router', type: 'network', x: 430, y: 310 },
      { id: 'google', label: 'Google Server', sublabel: '142.250.190.46', type: 'server', x: 740, y: 245 },
    ],
    connections: [
      { id: 'c-dns', from: 'laptop', to: 'dns', label: 'Lookup', curveOffset: -18 },
      { id: 'c-wifi', from: 'laptop', to: 'wifi', label: 'WiFi Hop' },
      { id: 'c-srv', from: 'wifi', to: 'google', label: 'TLS Tunnel' },
    ],
    hookText: {
      tenglish: 'Manam "google.com" type chestam kani computers ki numbers (IP addresses) matrame ardam avtayi. Mariyu plain HTTP vadithe WiFi router lo evaraina mee password chudochu!',
      en: 'Humans remember "google.com", but computers route using IP numbers. And over plain HTTP on public WiFi, anyone sniffing packets can read your password.',
    },
    hookPackets: [{ id: 'd3h', connectionId: 'c-dns', direction: 'forward', signal: 'request', label: 'google.com?', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Plain HTTP lo Password Plaintext la veltundi!', en: 'Plain HTTP Sends Passwords in Readable Text' },
    problemText: {
      tenglish: 'HTTPS (TLS lock) lekapothe, Public WiFi lo attacker packet inspect chesi mee login credentials chadavagaladu.',
      en: 'Without TLS encryption, an attacker on public WiFi can intercept HTTP traffic and read plaintext credentials.',
    },
    problemNodeIds: ['laptop', 'wifi', 'google'],
    problemErrorNodes: ['wifi'],
    problemPackets: [{ id: 'd3p', connectionId: 'c-wifi', direction: 'forward', signal: 'error', label: 'pw=1234!', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'Step 1: DNS Phonebook, Step 2: Encrypted HTTPS Tunnel', en: 'DNS Resolution + Encrypted HTTPS Pipeline' },
    archText: {
      tenglish: 'Mundu DNS Resolver "google.com" ki IP address istundi. Tarvata Laptop & Server TLS handshake chesi encrypted tunnel open chestayi.',
      en: 'First, DNS resolves google.com to an IP address. Next, Laptop and Server perform a TLS handshake to encrypt every byte.',
    },
    archInsight: {
      tenglish: 'DNS = Internet Phonebook. HTTPS = Sealed Lockbox over HTTP.',
      en: 'DNS is the phonebook of the internet; HTTPS is HTTP wrapped inside an unbreakable TLS lockbox.',
    },
    internalTitle: { tenglish: 'DNS Lookup: Domain → IP Address', en: 'DNS Translates Domain Name to IP' },
    internalText: {
      tenglish: 'Browser DNS Resolver ni "google.com IP enti?" ani adugutundi. Resolver 142.250.190.46 ani return chestundi.',
      en: 'The browser queries the DNS Resolver for google.com and receives its numeric IP address in milliseconds.',
    },
    internalPackets: [
      { id: 'd3i1', connectionId: 'c-dns', direction: 'forward', signal: 'request', label: 'Where is google.com?', durationSec: 1.4, repeat: true },
      { id: 'd3i2', connectionId: 'c-dns', direction: 'reverse', signal: 'response', label: '142.250.190.46', durationSec: 1.4, delaySec: 0.7, repeat: true },
    ],
    internalBadges: { dns: { text: 'IP Found', tone: 'response' } },
    deeperTitle: { tenglish: 'HTTPS TLS Handshake & Encrypted Traffic', en: 'TLS Handshake Protects Public WiFi Packets' },
    deeperText: {
      tenglish: 'IP dorikaka, Laptop mariyu Server TLS keys exchange cheskuntayi. Ippudu Public WiFi lo packets vellina hacker ki random scrambled text matrame kanipistundi!',
      en: 'With the IP known, Laptop and Server exchange cryptographic keys. Now packets crossing public WiFi look like unreadable ciphertext.',
    },
    deeperPackets: [
      { id: 'd3d1', connectionId: 'c-wifi', direction: 'forward', signal: 'success', label: '🔒 x9f#k2!', durationSec: 1.4, repeat: true },
      { id: 'd3d2', connectionId: 'c-srv', direction: 'forward', signal: 'success', label: '🔒 Encrypted', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd3d3', connectionId: 'c-srv', direction: 'reverse', signal: 'response', label: '🔒 200 OK', durationSec: 1.4, delaySec: 0.9, repeat: true },
    ],
    deeperBadges: { wifi: { text: 'Cannot Read 🔒', tone: 'success' }, google: { text: 'TLS Verified', tone: 'success' } },
    failureTitle: { tenglish: 'DNS Down or Expired SSL Certificate', en: 'DNS Failure or Invalid Certificate Warning' },
    failureText: {
      tenglish: 'DNS fail ayithe "Server IP address could not be found" vastundi. SSL cert fake/expired ayithe browser red security warning chupistundi.',
      en: 'If DNS fails, browsers cannot locate the server. If a TLS certificate is invalid, the browser blocks the connection with a warning.',
    },
    failureErrorNode: 'dns',
    failureRecoveryNode: 'google',
    failurePackets: [
      { id: 'd3f', connectionId: 'c-dns', direction: 'forward', signal: 'error', label: 'NXDOMAIN', durationSec: 1.4, repeat: true, bounceBack: true, bounceLabel: 'Not Found' },
    ],
    summaryText: {
      tenglish: 'Prathi safe website visit mundu DNS resolution tho start ayyi HTTPS encrypted channel lo nadustundi.',
      en: 'Every safe web visit begins with DNS resolution and travels inside an encrypted HTTPS tunnel.',
    },
    summaryPackets: [
      { id: 'd3s1', connectionId: 'c-dns', direction: 'forward', signal: 'request', label: 'DNS', durationSec: 1.3, repeat: true },
      { id: 'd3s2', connectionId: 'c-wifi', direction: 'forward', signal: 'success', label: '🔒 HTTPS', durationSec: 1.5, delaySec: 0.4, repeat: true },
      { id: 'd3s3', connectionId: 'c-srv', direction: 'reverse', signal: 'response', label: '🔒 Page', durationSec: 1.5, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd3-q1',
        question: { tenglish: 'DNS main job enti?', en: 'What is the primary role of DNS?' },
        options: {
          tenglish: ['Domain name ni IP address ga convert cheyyadam', 'Passwords encrypt cheyyadam', 'Videos compress cheyyadam', 'RAM clear cheyyadam'],
          en: ['Translate domain names to IP addresses', 'Encrypt user passwords', 'Compress images', 'Host databases'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'DNS domain names (google.com) ni numeric IP addresses ga translate chestundi.', en: 'DNS acts like a phonebook mapping human domain names to IP addresses.' },
      },
      {
        id: 'd3-q2',
        question: { tenglish: 'Public WiFi lo HTTPS enduku compulsory?', en: 'Why is HTTPS critical on public WiFi?' },
        options: {
          tenglish: ['Data encrypt ayyi attackers chadavalekapovadam kosam', 'Battery save cheyyadaniki', 'CPU speed double cheyyadaniki', 'Fonts load cheyyadaniki'],
          en: ['It encrypts packets so WiFi sniffers cannot read secrets', 'It boosts battery life', 'It skips DNS', 'It caches images locally'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'HTTPS TLS encryption valla network lo evaraina packet capture chesina data read cheyyaleru.', en: 'HTTPS uses TLS encryption so intercepted packets remain unreadable.' },
      },
      {
        id: 'd3-q3',
        question: { tenglish: 'HTTP ki HTTPS ki main difference enti?', en: 'What does the "S" in HTTPS stand for / provide?' },
        options: {
          tenglish: ['Secure (TLS/SSL Encryption)', 'Superfast CSS', 'Serverless', 'Static Storage'],
          en: ['Secure (TLS/SSL encryption & identity verification)', 'Static HTML', 'Serverless execution', 'Shortened URLs'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'HTTPS = HTTP + TLS/SSL security layer.', en: 'HTTPS adds TLS encryption and certificate verification on top of HTTP.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 4,
    chapterId: 'communication',
    topic: 'REST APIs',
    example: 'UPI payment',
    hook: {
      tenglish: '₹500 cut ayyindi, ekkadiki vellindi?',
      en: '₹500 was debited from your account — how did it reach the receiver?',
    },
    description: {
      tenglish: 'REST APIs ante apps madhya clean JSON contracts — GET, POST, PUT, DELETE methods tho data exchange chestayi.',
      en: 'REST APIs define standard HTTP contracts (GET, POST, PUT, DELETE) using JSON so apps communicate cleanly.',
    },
    tags: ['REST', 'API', 'HTTP Methods', 'JSON', 'UPI'],
    nodes: [
      { id: 'upi-app', label: 'UPI Mobile App', sublabel: 'Pay ₹500', type: 'phone', x: 130, y: 245 },
      { id: 'api-gw', label: 'Payment API Gateway', sublabel: 'POST /v1/pay', type: 'gateway', x: 375, y: 245 },
      { id: 'pay-svc', label: 'Payment Service', sublabel: 'Validate & Route', type: 'server', x: 615, y: 185 },
      { id: 'ledger', label: 'Bank Ledger DB', sublabel: 'Debit / Credit', type: 'database', x: 775, y: 315 },
    ],
    connections: [
      { id: 'c1', from: 'upi-app', to: 'api-gw', label: 'POST /pay' },
      { id: 'c2', from: 'api-gw', to: 'pay-svc', label: 'JSON Body' },
      { id: 'c3', from: 'pay-svc', to: 'ledger', label: 'Commit ₹500' },
    ],
    hookText: {
      tenglish: 'Mee phone lo UPI Pay click chesinappudu mee app direct ga bank database ni touch cheyyadu. Adi oka clean REST API endpoint ki JSON request pampistundi!',
      en: 'When you tap Pay in a UPI app, your phone never touches the bank database directly — it sends a structured REST API request.',
    },
    hookPackets: [{ id: 'd4h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'POST ₹500', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Standard Contract lekapothe Apps ela matladukuntayi?', en: 'Without a Standard API, Every App Breaks' },
    problemText: {
      tenglish: 'Mobile app okka format, bank server inkoka format expect cheste payments fail avtayi. Anduke REST standards vadataru.',
      en: 'If clients and bank backends lacked uniform endpoints, methods, and status codes, every integration would break.',
    },
    problemNodeIds: ['upi-app', 'api-gw'],
    problemErrorNodes: ['api-gw'],
    problemPackets: [{ id: 'd4p', connectionId: 'c1', direction: 'forward', signal: 'error', label: '400 Bad Format', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'RESTful Endpoints + HTTP Verbs + Status Codes', en: 'REST Endpoints, HTTP Verbs & Status Codes' },
    archText: {
      tenglish: 'GET balance chustundi, POST kotha payment create chestundi. Response lo 200/201 ante Success, 400/500 ante Error.',
      en: 'GET reads balance, POST creates a payment. Status codes communicate clearly: 201 Created for success, 4xx/5xx for errors.',
    },
    archInsight: {
      tenglish: 'REST API = Restaurant Waiter. Client menu order istadu, API kitchen (Server) ki cheppi plate (JSON) testadu.',
      en: 'A REST API acts like a restaurant waiter carrying structured orders between your app and the backend kitchen.',
    },
    internalTitle: { tenglish: 'POST /v1/pay with JSON Payload', en: 'Sending POST /v1/pay JSON Payload' },
    internalText: {
      tenglish: 'UPI App { amount: 500, to: "ravi@upi" } ani POST request pampistundi. Payment Service validate chesi Bank Ledger DB lo update chestundi.',
      en: 'The UPI App sends a POST JSON body. The Payment Service validates signatures and commits the ₹500 transfer in the Ledger DB.',
    },
    internalPackets: [
      { id: 'd4i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'POST /pay', durationSec: 1.4, repeat: true },
      { id: 'd4i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: '{₹500}', durationSec: 1.4, delaySec: 0.35, repeat: true },
      { id: 'd4i3', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'UPDATE', durationSec: 1.4, delaySec: 0.7, repeat: true },
    ],
    internalBadges: { 'api-gw': { text: 'POST /v1/pay', tone: 'request' }, ledger: { text: 'Committed', tone: 'success' } },
    deeperTitle: { tenglish: 'Idempotency Key — Double Payment Aapadam Ela?', en: 'Idempotency Prevents Double Charges' },
    deeperText: {
      tenglish: 'Network slow ga unappudu user Pay button 2 times click cheste? Idempotency-Key header valla API second request ni duplicate ani gurthunchi ₹500 okkasari matrame cut chestundi!',
      en: 'What if flaky mobile internet causes a retry? An Idempotency-Key ensures the server recognizes the duplicate and charges ₹500 only once.',
    },
    deeperPackets: [
      { id: 'd4d1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Key: #98a1', durationSec: 1.5, repeat: true },
      { id: 'd4d2', connectionId: 'c2', direction: 'reverse', signal: 'response', label: '201 Paid ✓', durationSec: 1.5, delaySec: 0.7, repeat: true },
    ],
    deeperBadges: { 'pay-svc': { text: 'Idempotent ✓', tone: 'success' } },
    failureTitle: { tenglish: '402 / 504 Timeout — Pending Status', en: 'Handling 504 Gateway Timeout Safely' },
    failureText: {
      tenglish: 'Bank DB respond avvadaniki late ayithe API 504 Timeout return chestundi; UPI app "Payment Pending" status chupinchi reconcile chestundi.',
      en: 'If the bank ledger times out, the API returns 504; the app marks the transaction Pending instead of blindly retrying.',
    },
    failureErrorNode: 'ledger',
    failureRecoveryNode: 'api-gw',
    failurePackets: [
      { id: 'd4f', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'DB Slow', durationSec: 1.4, repeat: true, bounceBack: true, bounceLabel: '504 Pending' },
    ],
    summaryText: {
      tenglish: 'Clean REST endpoints, clear HTTP status codes, mariyu idempotency keys modern digital payments ki backbone.',
      en: 'Well-designed REST APIs combine clear resource URLs, HTTP verbs, status codes, and idempotency for reliable transactions.',
    },
    summaryPackets: [
      { id: 'd4s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'POST', durationSec: 1.4, repeat: true },
      { id: 'd4s2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Ledger OK', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd4s3', connectionId: 'c1', direction: 'reverse', signal: 'response', label: '201 Receipt', durationSec: 1.4, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd4-q1',
        question: { tenglish: 'Kotha payment create cheyyadaniki ye HTTP method vadataru?', en: 'Which HTTP verb is standard for creating a new payment resource?' },
        options: { tenglish: ['POST', 'GET', 'DELETE', 'HEAD'], en: ['POST', 'GET', 'DELETE', 'HEAD'] },
        correctIndex: 0,
        explanation: { tenglish: 'GET data read cheyyataniki; POST kotha action/resource create cheyyataniki.', en: 'POST submits a payload to create a new resource or transaction.' },
      },
      {
        id: 'd4-q2',
        question: { tenglish: 'Idempotency-Key enduku vadataru?', en: 'Why do payment APIs require an Idempotency-Key?' },
        options: {
          tenglish: ['Network retry valla double debit avvakunda aapadaniki', 'UI colors marchadaniki', 'Database delete cheyyadaniki', 'WiFi speed penchadaniki'],
          en: ['To prevent duplicate charges when a client retries', 'To style buttons', 'To bypass HTTPS', 'To compress JSON'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Same idempotency key tho retry vachina server okkasari matrame charge chestundi.', en: 'It guarantees retries execute the charge at most once.' },
      },
      {
        id: 'd4-q3',
        question: { tenglish: 'HTTP 200 / 201 status codes denni chupistayi?', en: 'What do HTTP 200 and 201 status codes mean?' },
        options: { tenglish: ['Success', 'Server Crash', 'Unauthorized', 'Not Found'], en: ['Success', 'Server Error', 'Unauthorized', 'Not Found'] },
        correctIndex: 0,
        explanation: { tenglish: '2xx status codes request successful ga complete ayyindi ani cheptayi.', en: '2xx status codes indicate the request succeeded.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 5,
    chapterId: 'fundamentals',
    topic: 'Monolithic vs Microservices',
    example: 'E-commerce Big Billion Days',
    hook: {
      tenglish: 'Sale day lo e-commerce application ela handle chestundi?',
      en: 'How does an e-commerce app survive Big Billion Days traffic?',
    },
    description: {
      tenglish: 'Monolith lo anni features oka code lo untayi; Microservices lo Search, Cart, Payment separate services ga scale avtayi.',
      en: 'A monolith bundles everything into one deployable unit; microservices split domains so hot paths can scale independently.',
    },
    tags: ['Monolith', 'Microservices', 'Scaling', 'E-commerce'],
    nodes: [
      { id: 'gw', label: 'API Gateway', sublabel: 'Traffic Router', type: 'gateway', x: 140, y: 245 },
      { id: 'search', label: 'Search Service', sublabel: 'High Read Scale', type: 'server', x: 430, y: 120 },
      { id: 'orders', label: 'Order Service', sublabel: 'Checkout Flow', type: 'server', x: 430, y: 255 },
      { id: 'pay', label: 'Payment Service', sublabel: 'Isolated Vault', type: 'server', x: 430, y: 385 },
      { id: 'db', label: 'Service DBs', sublabel: 'Per-Service Data', type: 'database', x: 745, y: 255 },
    ],
    connections: [
      { id: 'c1', from: 'gw', to: 'search', label: '/search', curveOffset: -18 },
      { id: 'c2', from: 'gw', to: 'orders', label: '/orders' },
      { id: 'c3', from: 'gw', to: 'pay', label: '/pay', curveOffset: 18 },
      { id: 'c4', from: 'search', to: 'db', label: 'Catalog' },
      { id: 'c5', from: 'orders', to: 'db', label: 'Orders' },
    ],
    hookText: {
      tenglish: 'Flipkart Big Billion Days lo 90% users search chestaru, 10% checkout chestaru. Review system bug valla motham checkout aapithe loss enno crores!',
      en: 'During flash sales, 90% of users browse and 10% check out. A bug in Reviews shouldn’t crash Checkout!',
    },
    hookPackets: [{ id: 'd5h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Search Sale', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Monolith lo Oka Bug Motham App ni Down Chestundi', en: 'One Memory Leak Crashes the Entire Monolith' },
    problemText: {
      tenglish: 'Anni modules okka single process lo unte, Reviews module crash ayina Orders mariyu Payments kooda down avtayi.',
      en: 'When all features share one runtime process, a spike or crash in one feature brings down everything else.',
    },
    problemNodeIds: ['gw', 'orders', 'pay'],
    problemErrorNodes: ['orders', 'pay'],
    problemPackets: [{ id: 'd5p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Process Crash', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Independent Microservices Connected via Gateway', en: 'Decomposed Microservices Behind an API Gateway' },
    archText: {
      tenglish: 'Search, Orders, mariyu Payments separate services ga divide chestam. Search ki ekkuva servers, Payments ki extra security ivvochu.',
      en: 'Splitting Search, Orders, and Payments lets teams deploy, secure, and scale each service independently.',
    },
    archInsight: {
      tenglish: 'Start small with a clean Monolith; split into Microservices when team & traffic scale demand isolation.',
      en: 'Start with a modular monolith early on; adopt microservices when independent scaling and fault isolation matter.',
    },
    internalTitle: { tenglish: 'Gateway Routes Each Feature to Its Service', en: 'API Gateway Routes to Specialized Services' },
    internalText: {
      tenglish: '/search requests Search Service ki, /orders requests Order Service ki independent ga veltayi.',
      en: 'Search queries hit Search Service while checkout traffic hits Order and Payment services cleanly.',
    },
    internalPackets: [
      { id: 'd5i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'GET /search', durationSec: 1.3, repeat: true },
      { id: 'd5i2', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'POST /order', durationSec: 1.6, delaySec: 0.3, repeat: true },
      { id: 'd5i3', connectionId: 'c4', direction: 'reverse', signal: 'response', label: 'Products', durationSec: 1.4, delaySec: 0.7, repeat: true },
    ],
    deeperTitle: { tenglish: 'Independent Scaling on Flash Sale Day', en: 'Scaling Only Hot Services During Flash Sales' },
    deeperText: {
      tenglish: 'Sale hour lo Search Service ni 50 instances ki scale chesi, Payment Service ni 10 secure instances lo run cheyyochu — money & CPU save avtayi.',
      en: 'You can scale Search Service to 50 replicas while keeping Payment Service smaller and tightly audited.',
    },
    deeperPackets: [
      { id: 'd5d1', connectionId: 'c1', direction: 'forward', signal: 'success', label: '50x Replicas', durationSec: 1.2, repeat: true },
      { id: 'd5d2', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Secure Pay', durationSec: 1.7, delaySec: 0.4, repeat: true },
    ],
    deeperBadges: { search: { text: '50x Scale', tone: 'success' }, pay: { text: 'PCI Isolated', tone: 'async' } },
    failureTitle: { tenglish: 'Fault Isolation: Search Fail Ayina Orders Safe!', en: 'Fault Isolation Keeps Checkout Alive' },
    failureText: {
      tenglish: 'Search overload ayina Order & Payment services unaffected ga run avtayi — complete outage jaragadu.',
      en: 'Even if Search hits trouble, Order and Payment services keep processing existing carts smoothly.',
    },
    failureErrorNode: 'search',
    failureRecoveryNode: 'orders',
    failurePackets: [
      { id: 'd5f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Search Busy', durationSec: 1.4, repeat: true, bounceBack: true, bounceLabel: 'Isolated' },
      { id: 'd5f2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Orders OK ✓', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Monolith simple start istundi; Microservices large teams ki independent scaling & fault isolation istayi.',
      en: 'Monoliths keep early development fast; microservices unlock fault isolation and independent scaling for large apps.',
    },
    summaryPackets: [
      { id: 'd5s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Search', durationSec: 1.4, repeat: true },
      { id: 'd5s2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Order', durationSec: 1.4, delaySec: 0.3, repeat: true },
      { id: 'd5s3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Pay', durationSec: 1.4, delaySec: 0.6, repeat: true },
    ],
    quiz: [
      {
        id: 'd5-q1',
        question: { tenglish: 'Microservices main advantage enti?', en: 'What is a key benefit of Microservices over a Monolith?' },
        options: {
          tenglish: ['Fault isolation & independent scaling', 'Zero network calls', 'Zero deployment complexity', 'Single file codebase'],
          en: ['Fault isolation & independent scaling per service', 'Zero network latency', 'No DevOps needed', 'Only one database allowed'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Prathi service ni independent ga scale & deploy cheyyochu, oka bug anni features ni crash cheyyadu.', en: 'Services scale independently and isolate failures from one another.' },
      },
      {
        id: 'd5-q2',
        question: { tenglish: 'Startup day-1 lo usually edi better?', en: 'Which architecture is usually faster to build for a 3-person startup on day 1?' },
        options: { tenglish: ['Clean Modular Monolith', '50 Microservices', 'No backend at all', 'Manual spreadsheets'], en: ['Clean Modular Monolith', '50 Microservices', 'Multi-region Kafka mesh', 'No database'] },
        correctIndex: 0,
        explanation: { tenglish: 'Small teams ki modular monolith chala fast & simple; tarvata avasaram ayithe split cheyyochu.', en: 'A modular monolith avoids premature distributed complexity while keeping code organized.' },
      },
      {
        id: 'd5-q3',
        question: { tenglish: 'Microservices lo requests ni right service ki evaru route chestaru?', en: 'Which component routes incoming client requests to the right microservice?' },
        options: { tenglish: ['API Gateway', 'CSS Grid', 'Browser Cache', 'LocalStorage'], en: ['API Gateway', 'CSS Grid', 'LocalStorage', 'DNS TTL'] },
        correctIndex: 0,
        explanation: { tenglish: 'API Gateway entry point la pani chesi path basis meeda service ki route chestundi.', en: 'The API Gateway routes incoming paths (/search, /orders) to the matching service.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 6,
    chapterId: 'databases',
    topic: 'SQL vs NoSQL',
    example: 'Bank transactions vs social media feeds',
    hook: {
      tenglish: 'Bank ki oka database, social media ki inkoka database, endhuku?',
      en: 'Why do banks use one type of database and social feeds use another?',
    },
    description: {
      tenglish: 'SQL strict structure & ACID safety istundi (Banking); NoSQL flexible schema & massive horizontal speed istundi (Social Feeds).',
      en: 'SQL excels at strict schemas and ACID transactions (banking); NoSQL shines at flexible schemas and rapid horizontal scale (social feeds).',
    },
    tags: ['SQL', 'NoSQL', 'Postgres', 'MongoDB'],
    nodes: [
      { id: 'app', label: 'Backend App', sublabel: 'Data Router', type: 'server', x: 150, y: 245 },
      { id: 'sql', label: 'SQL (Postgres)', sublabel: 'Strict Tables + ACID', type: 'database', x: 470, y: 155 },
      { id: 'nosql', label: 'NoSQL (Document)', sublabel: 'Flexible JSON Scale', type: 'database', x: 470, y: 345 },
      { id: 'client', label: 'Users', sublabel: 'Bank & Feed UI', type: 'phone', x: 760, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'app', to: 'sql', label: 'Tx Ledger', curveOffset: -15 },
      { id: 'c2', from: 'app', to: 'nosql', label: 'Feed Posts', curveOffset: 15 },
      { id: 'c3', from: 'sql', to: 'client', label: 'Balance' },
      { id: 'c4', from: 'nosql', to: 'client', label: 'Posts' },
    ],
    hookText: {
      tenglish: 'Bank balance lo ₹1 kooda miss avvakudadu — strict rules kavali. Kani Instagram post lo text, video, polls, stickers untayi — structure roju marutundi!',
      en: 'A bank cannot afford a ₹1 mismatch. Meanwhile, an Instagram post keeps evolving with reels, polls, and tags.',
    },
    hookPackets: [{ id: 'd6h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Transfer ₹500', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Oka DB Type Anni Problems Solve Cheyyadu', en: 'One Database Style Cannot Fit Every Workload' },
    problemText: {
      tenglish: 'Rigid SQL table lo dynamic social posts fit cheyyadam kashtam; strict transactions leni NoSQL lo bank money pettadam risky.',
      en: 'Forcing dynamic JSON posts into rigid SQL joins slows down feeds, while weak transactions risk money mismatches.',
    },
    problemNodeIds: ['app', 'sql', 'nosql'],
    problemErrorNodes: ['nosql'],
    problemPackets: [{ id: 'd6p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Schema Mismatch', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Polyglot Persistence: Right Tool for Right Job', en: 'Choosing SQL vs NoSQL by Data Shape' },
    archText: {
      tenglish: 'Payments & Users kosam SQL tables vadandi; Posts, Logs, Sessions kosam NoSQL documents/key-value vadandi.',
      en: 'Use SQL for relational integrity & money; use NoSQL for rapid, schema-flexible feeds and massive write throughput.',
    },
    archInsight: {
      tenglish: 'SQL = Fixed Spreadsheet with strict rules. NoSQL = Flexible JSON folders across many machines.',
      en: 'SQL = Strict relational tables with ACID guarantees. NoSQL = Flexible documents built for horizontal scale.',
    },
    internalTitle: { tenglish: 'SQL Runs ACID Bank Transfer', en: 'SQL Enforces Strict Debit + Credit' },
    internalText: {
      tenglish: 'Account A minus ₹500 & Account B plus ₹500 — rendu okate transaction lo jarugutayi.',
      en: 'SQL wraps debit and credit inside one atomic transaction so money never disappears mid-way.',
    },
    internalPackets: [
      { id: 'd6i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'BEGIN TX', durationSec: 1.3, repeat: true },
      { id: 'd6i2', connectionId: 'c3', direction: 'forward', signal: 'success', label: 'Balance Safe', durationSec: 1.4, delaySec: 0.6, repeat: true },
    ],
    deeperTitle: { tenglish: 'NoSQL Scales Social Feeds Globally', en: 'NoSQL Serves Dynamic Social Feeds Fast' },
    deeperText: {
      tenglish: 'NoSQL lo oka post oka JSON document la store avtundi — joins lekunda instant ga fetch avtundi.',
      en: 'NoSQL stores an entire post with tags and reactions as one JSON document — zero expensive table joins needed.',
    },
    deeperPackets: [
      { id: 'd6d1', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Insert JSON', durationSec: 1.3, repeat: true },
      { id: 'd6d2', connectionId: 'c4', direction: 'forward', signal: 'response', label: 'Instant Feed', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    failureTitle: { tenglish: 'Wrong DB Choice = Lock Contention or Data Drift', en: 'Schema Rigidness or Stale Reads Under Load' },
    failureText: {
      tenglish: 'Heavy social traffic SQL joins meeda padithe table locks valla latency spike avtundi; NoSQL lo careful ga design cheyyakapothe stale reads ravochu.',
      en: 'Heavy joins on SQL under millions of writes cause lock contention; NoSQL requires careful consistency tuning.',
    },
    failureErrorNode: 'sql',
    failureRecoveryNode: 'nosql',
    failurePackets: [
      { id: 'd6f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Lock Wait', durationSec: 1.3, repeat: true },
      { id: 'd6f2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Scaled OK', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Real companies rendu databases kalipi vadatayi — Payments ki SQL, Feeds ki NoSQL!',
      en: 'Modern platforms combine both: SQL for transactional truth and NoSQL for high-volume flexible feeds.',
    },
    summaryPackets: [
      { id: 'd6s1', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'ACID Tx', durationSec: 1.4, repeat: true },
      { id: 'd6s2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'JSON Feed', durationSec: 1.4, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd6-q1',
        question: { tenglish: 'Bank money transfers ki ye database best?', en: 'Which database category fits strict financial transactions best?' },
        options: { tenglish: ['SQL (Relational + ACID)', 'LocalStorage', 'CSV files', 'Browser Cache'], en: ['SQL (Relational with ACID)', 'Plain text files', 'Browser cookies', 'Static CDN'] },
        correctIndex: 0,
        explanation: { tenglish: 'SQL strict schema & ACID guarantees money safety ni ensure chestayi.', en: 'SQL ensures atomic, consistent transactions for financial ledgers.' },
      },
      {
        id: 'd6-q2',
        question: { tenglish: 'Changing JSON fields tho social feed scale cheyyataniki edi suit avtundi?', en: 'Which suits rapidly evolving JSON schemas and horizontal feed scale?' },
        options: { tenglish: ['NoSQL Document DB', 'Single Excel sheet', 'DNS Cache', 'SMTP Server'], en: ['NoSQL Document DB', 'Single spreadsheet', 'DNS Cache', 'BIOS ROM'] },
        correctIndex: 0,
        explanation: { tenglish: 'NoSQL flexible JSON documents mariyu horizontal sharding ki super.', en: 'NoSQL handles flexible JSON documents and scales horizontally with ease.' },
      },
      {
        id: 'd6-q3',
        question: { tenglish: 'Oke app lo SQL + NoSQL rendu vadacha?', en: 'Can one large application use both SQL and NoSQL together?' },
        options: { tenglish: ['Yes, Polyglot Persistence antaru', 'No, illegal', 'Only on Mondays', 'Database crashes'], en: ['Yes — called polyglot persistence', 'No, only one DB per company', 'Only in Python', 'Never in production'] },
        correctIndex: 0,
        explanation: { tenglish: 'Yes! Amazon, Netflix, Uber lanti companies right job ki right DB vadatayi.', en: 'Yes! Most large systems pair SQL for core transactions with NoSQL for high-volume data.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 7,
    chapterId: 'databases',
    topic: 'Database Indexing',
    example: 'Searching one crore contacts',
    hook: {
      tenglish: 'One crore records lo oka name fast ga ela dorukutundi?',
      en: 'How do you find 1 name out of 10,000,000 records in milliseconds?',
    },
    description: {
      tenglish: 'Index lekapothe DB prathi row check chestundi (Full Table Scan). B-Tree Index book index la direct page ki jump chestundi.',
      en: 'Without an index, databases scan every single row. A B-Tree index acts like a book index to jump directly to the record.',
    },
    tags: ['Indexing', 'B-Tree', 'Database', 'Latency'],
    nodes: [
      { id: 'query', label: 'SQL Query', sublabel: "WHERE name='Ravi'", type: 'server', x: 135, y: 245 },
      { id: 'btree', label: 'B-Tree Index', sublabel: 'Sorted Shortcuts', type: 'cache', x: 440, y: 175 },
      { id: 'table', label: '1 Crore Rows', sublabel: 'Disk Storage', type: 'database', x: 745, y: 255 },
    ],
    connections: [
      { id: 'c1', from: 'query', to: 'btree', label: 'Index Lookup', curveOffset: -15 },
      { id: 'c2', from: 'btree', to: 'table', label: 'Direct Pointer' },
      { id: 'c3', from: 'query', to: 'table', label: 'Full Scan (Slow)', curveOffset: 45 },
    ],
    hookText: {
      tenglish: '1000-page textbook lo oka topic kosam page 1 nundi page 1000 varaku chadavaru — back side Index chusi direct page 742 ki veltaru!',
      en: 'You don’t read a 1,000-page book from page 1 to find a topic — you check the index at the back and jump straight to page 742.',
    },
    hookPackets: [{ id: 'd7h', connectionId: 'c3', direction: 'forward', signal: 'request', label: 'Search Ravi', durationSec: 2.0, repeat: true }],
    problemTitle: { tenglish: 'Full Table Scan: 1 Crore Rows Okkokati Check!', en: 'Full Table Scan Checks All 10 Million Rows' },
    problemText: {
      tenglish: 'Index lekapothe Database row 1, row 2... row 1,00,00,000 varaku scan chestundi — idi seconds pattina CPU blast avtundi.',
      en: 'Without an index, the database reads every row from 1 to 10,000,000 sequentially, taking seconds and burning disk I/O.',
    },
    problemNodeIds: ['query', 'table'],
    problemErrorNodes: ['table'],
    problemPackets: [{ id: 'd7p', connectionId: 'c3', direction: 'forward', signal: 'error', label: '4.8s Full Scan', durationSec: 2.1, repeat: true }],
    archTitle: { tenglish: 'Sorted B-Tree Index Shortcut Layer', en: 'Adding a Sorted B-Tree Index Layer' },
    archText: {
      tenglish: 'B-Tree Index values ni sorted tree lo store chesi exact row memory location pointer ni istundi.',
      en: 'A B-Tree Index keeps keys sorted in a balanced tree that points directly to the target row on disk.',
    },
    archInsight: {
      tenglish: 'Index Reads ni 1000x fast chestundi — kani Writes (Insert/Update) konchem slow chestundi endukante Index kooda update avvali.',
      en: 'Indexes make Reads 1000x faster, at the small cost of slightly slower Writes since the index must also update.',
    },
    internalTitle: { tenglish: 'Binary Search via B-Tree (O(log N))', en: 'Jumping Straight to Row #8,421,092' },
    internalText: {
      tenglish: '1 crore records lo B-Tree kevalam 3-4 hops lo exact "Ravi" row address ni pattukuntundi — 4.8s nundi 2ms ki taggutundi!',
      en: 'In just 3–4 tree hops across 10 million rows, the B-Tree locates the exact disk pointer in ~2ms!',
    },
    internalPackets: [
      { id: 'd7i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Key: Ravi', durationSec: 1.1, repeat: true },
      { id: 'd7i2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Ptr #8421092', durationSec: 1.1, delaySec: 0.4, repeat: true },
      { id: 'd7i3', connectionId: 'c2', direction: 'reverse', signal: 'response', label: '2ms Row!', durationSec: 1.1, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Write Trade-off: Too Many Indexes Slow Inserts', en: 'The Index Trade-off on Writes' },
    deeperText: {
      tenglish: 'Prathi column meeda index pedithe INSERT chesinappudu anni indexes update cheyyali. Only frequently searched columns ke index ivvali.',
      en: 'Every extra index must be updated on INSERT/UPDATE. Index only columns frequently used in WHERE or JOIN clauses.',
    },
    deeperPackets: [
      { id: 'd7d1', connectionId: 'c1', direction: 'forward', signal: 'async', label: 'Update B-Tree', durationSec: 1.5, repeat: true },
    ],
    failureTitle: { tenglish: 'Missing Index in Production Causes DB Freeze', en: 'Unindexed Query Freezes Database CPU' },
    failureText: {
      tenglish: 'Oka developer index lekunda WHERE query deploy cheste, 1000 concurrent users valla DB CPU 100% ki reach avtundi.',
      en: 'Deploying one unindexed query on a large table under heavy traffic spikes database CPU to 100%.',
    },
    failureErrorNode: 'table',
    failureRecoveryNode: 'btree',
    failurePackets: [
      { id: 'd7f1', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'Full Scan!', durationSec: 1.6, repeat: true },
      { id: 'd7f2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Add Index ✓', durationSec: 1.3, repeat: true },
    ],
    summaryText: {
      tenglish: 'Database Indexing tho crores of records lo kooda millisecond search speed sadhyam!',
      en: 'B-Tree Indexing turns sluggish multi-second table scans into crisp millisecond lookups.',
    },
    summaryPackets: [
      { id: 'd7s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Lookup', durationSec: 1.3, repeat: true },
      { id: 'd7s2', connectionId: 'c2', direction: 'reverse', signal: 'success', label: '2ms Hit', durationSec: 1.3, delaySec: 0.5, repeat: true },
    ],
    quiz: [
      {
        id: 'd7-q1',
        question: { tenglish: 'Index leni table lo search cheste DB em chestundi?', en: 'What happens when querying a large unindexed column?' },
        options: { tenglish: ['Full Table Scan (Slow)', 'Instant 1ms hit', 'Auto deletes rows', 'Skips database'], en: ['Full Table Scan', 'Instant O(1) hit', 'Skips disk completely', 'Compresses table'] },
        correctIndex: 0,
        explanation: { tenglish: 'Index lekapothe DB row by row check chestundi — Full Table Scan.', en: 'Without an index, the database must scan every row sequentially.' },
      },
      {
        id: 'd7-q2',
        question: { tenglish: 'Chala ekkuva indexes add cheste em avtundi?', en: 'What is the main downside of adding too many indexes?' },
        options: { tenglish: ['INSERT/UPDATE writes slow avtayi & storage perugutundi', 'Reads fail avtayi', 'HTTPS stop avtundi', 'Server crashes'], en: ['Writes (INSERT/UPDATE) slow down and storage grows', 'Reads become slower', 'HTTPS breaks', 'Queries return wrong rows'] },
        correctIndex: 0,
        explanation: { tenglish: 'Prathi write lo anni indexes maintain cheyyali kabatti writes konchem slow avtayi.', en: 'Every write must update all indexes on that table, increasing write overhead.' },
      },
      {
        id: 'd7-q3',
        question: { tenglish: 'SQL databases commonly ye data structure index kosam vadatayi?', en: 'Which data structure do SQL databases commonly use for indexes?' },
        options: { tenglish: ['B-Tree / B+Tree', 'Stack', 'Queue', 'CSS Tree'], en: ['B-Tree / B+Tree', 'FIFO Queue', 'Call Stack', 'DOM Tree'] },
        correctIndex: 0,
        explanation: { tenglish: 'Balanced B-Tree lookups mariyu range queries renditiki super fast.', en: 'B-Trees keep keys sorted for fast equality and range queries.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 8,
    chapterId: 'databases',
    topic: 'Database Replication',
    example: 'Live cricket streaming',
    hook: {
      tenglish: 'Millions of users same data ni okesari ela access chestaru?',
      en: 'How do millions of users read the exact same live data simultaneously?',
    },
    description: {
      tenglish: 'Primary DB writes handle chestundi; Read Replicas copies ni sync cheskoni crores of read requests share chestayi.',
      en: 'A Primary database handles writes and replicates data to Read Replicas that absorb massive concurrent read traffic.',
    },
    tags: ['Replication', 'Read Replicas', 'High Availability', 'Database'],
    nodes: [
      { id: 'app', label: 'Cricket App', sublabel: '10M Viewers', type: 'phone', x: 125, y: 245 },
      { id: 'primary', label: 'Primary DB', sublabel: 'Writes (Score)', type: 'database', x: 430, y: 145 },
      { id: 'rep1', label: 'Read Replica 1', sublabel: '5M Readers', type: 'database', x: 430, y: 355 },
      { id: 'rep2', label: 'Read Replica 2', sublabel: '5M Readers', type: 'database', x: 745, y: 245 },
    ],
    connections: [
      { id: 'c1', from: 'app', to: 'primary', label: 'Write Score', curveOffset: -14 },
      { id: 'c2', from: 'primary', to: 'rep1', label: 'Sync Log' },
      { id: 'c3', from: 'primary', to: 'rep2', label: 'Sync Log', curveOffset: -16 },
      { id: 'c4', from: 'app', to: 'rep1', label: 'Read Live', curveOffset: 16 },
    ],
    hookText: {
      tenglish: 'India vs Pakistan live match score 2 crore mandi okesari refresh chestunnaru. Okka database meeda 2 crore reads padithe adi melt avtundi!',
      en: '20 million fans refresh the live cricket score at once. One single database cannot survive 20 million simultaneous reads.',
    },
    hookPackets: [{ id: 'd8h', connectionId: 'c4', direction: 'forward', signal: 'request', label: 'Score?', durationSec: 1.4, repeat: true }],
    problemTitle: { tenglish: 'Single DB Overwhelmed by Read Flood', en: 'Read-Heavy Traffic Crushes a Single Database' },
    problemText: {
      tenglish: '99% traffic reads (score chuddam) unte, aa load valla score update chese write kooda block avtundi.',
      en: 'When 99% of queries are reads, a lone database becomes congested and even critical score writes get delayed.',
    },
    problemNodeIds: ['app', 'primary'],
    problemErrorNodes: ['primary'],
    problemPackets: [{ id: 'd8p', connectionId: 'c1', direction: 'forward', signal: 'error', label: '10M Reads!', durationSec: 1.3, repeat: true }],
    archTitle: { tenglish: 'Primary-Replica (Master-Slave) Architecture', en: 'Primary for Writes, Replicas for Reads' },
    archText: {
      tenglish: 'Score updates anni Primary DB ki veltayi. Primary automatic ga changes ni Read Replicas ki copy chestundi. Fans Replicas nundi chaduvutaru.',
      en: 'All writes go to the Primary DB, which streams change logs to multiple Read Replicas that serve fan traffic.',
    },
    archInsight: {
      tenglish: 'Writes scale Vertical/Primary lo; Reads scale Replicas add cheskuntu!',
      en: 'Separating Writes (Primary) from Reads (Replicas) unlocks effortless read scalability and backup safety.',
    },
    internalTitle: { tenglish: 'Umpire Updates Score → Replicas Sync', en: 'Primary Writes & Replicates Logs' },
    internalText: {
      tenglish: 'Sixer kottagane Primary DB lo score update ayyi, async replication stream dwara Replica 1 & Replica 2 ki sync avtundi.',
      en: 'When a boundary is scored, Primary writes the new total and streams the replication log to Replica 1 and Replica 2.',
    },
    internalPackets: [
      { id: 'd8i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: '184/2 (+6)', durationSec: 1.3, repeat: true },
      { id: 'd8i2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'WAL Sync', durationSec: 1.4, delaySec: 0.5, repeat: true },
      { id: 'd8i3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'WAL Sync', durationSec: 1.4, delaySec: 0.5, repeat: true },
    ],
    deeperTitle: { tenglish: 'Replication Lag: 100ms Delay Trade-off', en: 'Understanding Replication Lag' },
    deeperText: {
      tenglish: 'Async replication lo Replica sync avvadaniki konni milliseconds padutundi — danine Replication Lag antaru. Live score lo 0.2s lag okay!',
      en: 'Asynchronous replication takes a few milliseconds to reach replicas — known as replication lag.',
    },
    deeperPackets: [
      { id: 'd8d1', connectionId: 'c4', direction: 'reverse', signal: 'response', label: 'Score 184/2', durationSec: 1.4, repeat: true },
    ],
    deeperBadges: { rep1: { text: '5M Reads ✓', tone: 'success' }, rep2: { text: 'Lag: 40ms', tone: 'async' } },
    failureTitle: { tenglish: 'Primary DB Crash → Replica Promoted to Primary!', en: 'Primary Fails → Replica Promoted Automatically' },
    failureText: {
      tenglish: 'Primary DB hardware fail ayithe, Replica 2 ni kotha Primary ga promote chestaru — data zero loss tho app nadustundi.',
      en: 'If the Primary crashes, a healthy Replica is promoted to become the new Primary, ensuring high availability.',
    },
    failureErrorNode: 'primary',
    failureRecoveryNode: 'rep2',
    failurePackets: [
      { id: 'd8f1', connectionId: 'c1', direction: 'forward', signal: 'error', label: 'Primary Down', durationSec: 1.4, repeat: true },
      { id: 'd8f2', connectionId: 'c3', direction: 'reverse', signal: 'success', label: 'Promoted ✓', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Database Replication tho read traffic share avtundi mariyu automatic failover backup kooda labhistundi.',
      en: 'Replication delivers both massive read throughput and built-in disaster recovery failover.',
    },
    summaryPackets: [
      { id: 'd8s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Write', durationSec: 1.4, repeat: true },
      { id: 'd8s2', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Sync', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd8s3', connectionId: 'c4', direction: 'reverse', signal: 'response', label: 'Read', durationSec: 1.4, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd8-q1',
        question: { tenglish: 'Primary-Replica setup lo Writes ekkadiki veltayi?', en: 'Where should all INSERT/UPDATE writes go in a Primary-Replica setup?' },
        options: { tenglish: ['Primary DB', 'Random Read Replica', 'Browser Cache', 'CDN'], en: ['Primary DB', 'Any Read Replica', 'CDN Edge', 'CSS File'] },
        correctIndex: 0,
        explanation: { tenglish: 'Data conflicts rakunda writes anni Primary DB ki matrame veltayi.', en: 'Sending writes to the single Primary avoids conflicting updates.' },
      },
      {
        id: 'd8-q2',
        question: { tenglish: 'Replication Lag ante enti?', en: 'What is Replication Lag?' },
        options: {
          tenglish: ['Primary nundi Replica ki update sync avvadaniki patte chinna delay', 'Server shutdown', 'WiFi password error', 'Index deletion'],
          en: ['The slight delay before a Primary write appears on Replicas', 'Total data loss', 'SSL expiry', 'Full table scan'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Async sync lo Primary -> Replica transfer avvadaniki patte milliseconds delay ne Replication Lag.', en: 'It is the brief propagation delay between Primary commit and Replica update.' },
      },
      {
        id: 'd8-q3',
        question: { tenglish: 'Primary DB crash ayithe em cheyyochu?', en: 'How does replication protect uptime if the Primary crashes?' },
        options: {
          tenglish: ['Healthy Replica ni Primary ga promote cheyyochu', 'App delete cheyyali', 'Users ki wait cheppali', 'Restart WiFi'],
          en: ['Promote an up-to-date Replica to become the new Primary', 'Delete all tables', 'Switch to HTTP', 'Drop indexes'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Replica lo data copy untundi kabatti automatic failover tho daani Primary cheyyochu.', en: 'Replicas hold live copies and can be promoted during failover.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 9,
    chapterId: 'databases',
    topic: 'Database Sharding',
    example: 'Large-scale identity record storage',
    hook: {
      tenglish: '140 crore records ni oka database lo store cheyagalama?',
      en: 'Can 1.4 billion citizen records fit comfortably inside one single database?',
    },
    description: {
      tenglish: 'Oka DB chala peddaga ayithe, data ni horizontal ga chunks (Shards) ga split chesi multiple DB machines lo pedatham.',
      en: 'When one database grows too large for a single machine, sharding splits rows horizontally across independent database servers.',
    },
    tags: ['Sharding', 'Partitioning', 'Scale', 'Database'],
    nodes: [
      { id: 'router', label: 'Shard Router', sublabel: 'Hash(ID) % 3', type: 'gateway', x: 145, y: 245 },
      { id: 'shard1', label: 'Shard A (0–49Cr)', sublabel: 'DB Node 1', type: 'database', x: 520, y: 115 },
      { id: 'shard2', label: 'Shard B (50–99Cr)', sublabel: 'DB Node 2', type: 'database', x: 520, y: 250 },
      { id: 'shard3', label: 'Shard C (100–140Cr)', sublabel: 'DB Node 3', type: 'database', x: 520, y: 385 },
    ],
    connections: [
      { id: 'c1', from: 'router', to: 'shard1', label: 'ID % 3 == 0', curveOffset: -16 },
      { id: 'c2', from: 'router', to: 'shard2', label: 'ID % 3 == 1' },
      { id: 'c3', from: 'router', to: 'shard3', label: 'ID % 3 == 2', curveOffset: 16 },
    ],
    hookText: {
      tenglish: '140 crore records & 50 Terabytes data okka hard disk lo pattalante machine slow ayi crash avtundi. Replicas copy chestayi kani size tagginchavu!',
      en: '1.4 billion records won’t fit happily on one machine. Replication copies data, but it does not reduce the size per machine!',
    },
    hookPackets: [{ id: 'd9h', connectionId: 'c2', direction: 'forward', signal: 'request', label: '1.4B Rows', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Single Machine Disk & Write Ceiling', en: 'Hitting the Single-Database Storage & Write Wall' },
    problemText: {
      tenglish: 'Disk 100% full avtundi, index RAM lo pattadu, mariyu writes anni okka machine ke velladam valla bottleneck vastundi.',
      en: 'The index no longer fits in RAM, disk fills up, and write throughput hits a hard ceiling on one server.',
    },
    problemNodeIds: ['router', 'shard2'],
    problemErrorNodes: ['shard2'],
    problemPackets: [{ id: 'd9p', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'Disk 99% Full', durationSec: 1.4, repeat: true }],
    archTitle: { tenglish: 'Horizontal Partitioning Across Shards', en: 'Splitting Rows Across Independent Shards' },
    archText: {
      tenglish: 'Shard Router Shard Key (like User ID) chusi data ni Shard A, B, or C ki divide chestundi. Prathi shard 1/3rd data matrame hold chestundi!',
      en: 'A Shard Router hashes the Shard Key (e.g., User ID) to distribute rows evenly across Shard A, B, and C.',
    },
    archInsight: {
      tenglish: 'Replication = Same data copied on many servers. Sharding = Different slices of data on many servers.',
      en: 'Replication copies the full dataset; Sharding splits the dataset into smaller independent slices.',
    },
    internalTitle: { tenglish: 'Shard Key Routing: Hash(ID) → Target Shard', en: 'Routing Requests Using the Shard Key' },
    internalText: {
      tenglish: 'ID #1042 vachinappudu Router math chesi direct Shard B ki veltundi — Shard A & C ni disturb cheyyadu.',
      en: 'For User ID #1042, the router computes Hash(1042) % 3 = 1 and queries only Shard B directly.',
    },
    internalPackets: [
      { id: 'd9i1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'ID #900', durationSec: 1.4, repeat: true },
      { id: 'd9i2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'ID #1042', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd9i3', connectionId: 'c3', direction: 'forward', signal: 'request', label: 'ID #3005', durationSec: 1.4, delaySec: 0.8, repeat: true },
    ],
    deeperTitle: { tenglish: 'Danger of Hotspots (Celebrity Key Skew)', en: 'Avoiding Hot Shards (Celebrity Skew)' },
    deeperText: {
      tenglish: 'Manam State/Region batti shard cheste, pedda state shard full ayyi chinna state shard empty untundi. Hash(ID) even distribution istundi.',
      en: 'Bad shard keys (like Country or Date) overload one shard while others sit idle. Consistent hashing spreads load evenly.',
    },
    deeperPackets: [
      { id: 'd9d1', connectionId: 'c1', direction: 'reverse', signal: 'response', label: '33% Load', durationSec: 1.4, repeat: true },
      { id: 'd9d2', connectionId: 'c2', direction: 'reverse', signal: 'response', label: '33% Load', durationSec: 1.4, delaySec: 0.3, repeat: true },
      { id: 'd9d3', connectionId: 'c3', direction: 'reverse', signal: 'response', label: '33% Load', durationSec: 1.4, delaySec: 0.6, repeat: true },
    ],
    failureTitle: { tenglish: 'Cross-Shard Joins & Single Shard Outage', en: 'Cross-Shard Queries Are Expensive' },
    failureText: {
      tenglish: 'Shard A lo data mariyu Shard C lo data join cheyyalante router anni shards ni adagali — idi slow. Anduke sharding avasaram ayinappude cheyyali!',
      en: 'Queries without a shard key must scatter-gather across every shard, adding high latency.',
    },
    failureErrorNode: 'shard3',
    failureRecoveryNode: 'shard1',
    failurePackets: [
      { id: 'd9f1', connectionId: 'c3', direction: 'forward', signal: 'error', label: 'Scatter Slow', durationSec: 1.4, repeat: true },
      { id: 'd9f2', connectionId: 'c1', direction: 'forward', signal: 'success', label: 'Keyed Fast', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Sharding billions of records & massive write load ni handle cheyyadaniki ultimate database scaling weapon.',
      en: 'Sharding unlocks virtually unlimited storage and write throughput when a single database maxes out.',
    },
    summaryPackets: [
      { id: 'd9s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Slice A', durationSec: 1.4, repeat: true },
      { id: 'd9s2', connectionId: 'c2', direction: 'forward', signal: 'success', label: 'Slice B', durationSec: 1.4, delaySec: 0.4, repeat: true },
      { id: 'd9s3', connectionId: 'c3', direction: 'forward', signal: 'async', label: 'Slice C', durationSec: 1.4, delaySec: 0.8, repeat: true },
    ],
    quiz: [
      {
        id: 'd9-q1',
        question: { tenglish: 'Replication ki Sharding ki main difference enti?', en: 'What is the difference between Replication and Sharding?' },
        options: {
          tenglish: ['Replication data copy chestundi; Sharding data ni slices ga split chestundi', 'Rendu same', 'Sharding CSS kosam', 'Replication deletes data'],
          en: ['Replication copies the same data; Sharding splits data into partitions', 'They are identical', 'Sharding is only for images', 'Replication reduces total rows'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Sharding dataset ni mukkalu chesi different DB nodes lo store chestundi.', en: 'Sharding partitions rows across machines; replication duplicates data.' },
      },
      {
        id: 'd9-q2',
        question: { tenglish: 'Bad Shard Key select cheste em problem vastundi?', en: 'What happens if you pick a poor Shard Key?' },
        options: { tenglish: ['Hot Shard (Oka shard overload, verevi empty)', 'Faster joins', 'Zero storage used', 'Automatic HTTPS'], en: ['Hotspot / uneven load on one shard', 'Faster cross-shard joins', 'Zero disk usage', 'Automatic caching'] },
        correctIndex: 0,
        explanation: { tenglish: 'Uneven key valla oka machine 100% busy ayyi bottleneck avtundi.', en: 'Skewed keys route too much traffic to one hot shard.' },
      },
      {
        id: 'd9-q3',
        question: { tenglish: 'Sharding epudu use cheyyali?', en: 'When should a team introduce Database Sharding?' },
        options: {
          tenglish: ['Indexing, Caching, Read Replicas sariponappudu massive scale kosam', 'Day 1 hackathon lo', '100 rows ki', 'Static website ki'],
          en: ['After indexing, caching, and replicas are exhausted at huge scale', 'On Day 1 for 50 users', 'For static HTML blogs', 'Before adding indexes'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Sharding complexity ekkuva kabatti indexing/caching/replicas tarvata scale kosam vadataru.', en: 'Sharding adds complexity, so teams apply indexing, caching, and replicas first.' },
      },
    ],
  }),

  buildLessonFromBlueprint({
    day: 10,
    chapterId: 'performance',
    topic: 'Caching',
    example: 'Frequently visited maps and locations',
    hook: {
      tenglish: 'Second time app fast ga endhuku open avtundi?',
      en: 'Why does the app open much faster the second time you visit?',
    },
    description: {
      tenglish: 'Cache frequently requested results ni fast RAM lo store chestundi — Cache Miss lo DB ki veltundi, Cache Hit lo instant return!',
      en: 'Caching stores frequent results in ultra-fast RAM: the first request hits the database (miss), and subsequent requests hit the cache (hit).',
    },
    tags: ['Caching', 'Cache Hit', 'Cache Miss', 'TTL'],
    nodes: [
      { id: 'client', label: 'Maps App', sublabel: 'Search Location', type: 'phone', x: 130, y: 245 },
      { id: 'server', label: 'App Server', sublabel: 'Check Cache First', type: 'server', x: 385, y: 245 },
      { id: 'cache', label: 'Memory Cache', sublabel: 'RAM (~1ms)', type: 'cache', x: 645, y: 135 },
      { id: 'db', label: 'Geo Database', sublabel: 'Disk (~120ms)', type: 'database', x: 695, y: 355 },
    ],
    connections: [
      { id: 'c1', from: 'client', to: 'server', label: 'GET /city' },
      { id: 'c2', from: 'server', to: 'cache', label: '1. Check RAM', curveOffset: -15 },
      { id: 'c3', from: 'server', to: 'db', label: '2. If Miss -> DB', curveOffset: 15 },
    ],
    hookText: {
      tenglish: 'Meeru Hyderabad map ni first time open chesinappudu server database nundi techukuntundi. Kani next user adhe adigithe malli disk enduku chadavali?',
      en: 'First time someone loads Hyderabad map tiles, the server fetches from disk. Why repeat that slow work for the next 10,000 users?',
    },
    hookPackets: [{ id: 'd10h', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Load Map', durationSec: 1.5, repeat: true }],
    problemTitle: { tenglish: 'Same Data Kosam Repeated Slow Disk Reads', en: 'Repeatedly Querying Slow Disk for Hot Data' },
    problemText: {
      tenglish: 'Prathi user request slow Disk DB varaku velthe 120ms+ latency & database overload avtayi.',
      en: 'Sending identical requests to slow disk storage wastes CPU and adds 100ms+ delay on every single tap.',
    },
    problemNodeIds: ['client', 'server', 'db'],
    problemErrorNodes: ['db'],
    problemPackets: [{ id: 'd10p', connectionId: 'c3', direction: 'forward', signal: 'error', label: '120ms Disk', durationSec: 1.6, repeat: true }],
    archTitle: { tenglish: 'Cache-Aside Pattern (RAM First, DB Fallback)', en: 'The Cache-Aside Pattern' },
    archText: {
      tenglish: 'Server mundu Cache check chestundi. Dorikithe "Cache Hit" (1ms). Dorakakapothe "Cache Miss" — DB nundi techi Cache lo save chestundi.',
      en: 'Server checks Cache first. On a Miss, it reads from DB and populates the Cache so future requests get instant Hits.',
    },
    archInsight: {
      tenglish: 'RAM is 50–100x faster than SSD/Disk — anduke hot data ni RAM lo cache chestam.',
      en: 'RAM access is orders of magnitude faster than disk I/O — caching keeps hot data right in memory.',
    },
    internalTitle: { tenglish: '1st Request: Cache Miss → Fetch DB → Save to Cache', en: 'First Request: Cache Miss Populates RAM' },
    internalText: {
      tenglish: 'First user request ki Cache empty untundi (MISS), so server DB nundi data techi Cache lo save chesi user ki istundi.',
      en: 'Request #1 misses the cache, reads from Geo DB, writes the result into RAM with a TTL, and responds.',
    },
    internalPackets: [
      { id: 'd10i1', connectionId: 'c2', direction: 'forward', signal: 'error', label: 'MISS', durationSec: 1.1, repeat: true },
      { id: 'd10i2', connectionId: 'c3', direction: 'forward', signal: 'request', label: 'Query DB', durationSec: 1.3, delaySec: 0.4, repeat: true },
      { id: 'd10i3', connectionId: 'c2', direction: 'forward', signal: 'async', label: 'Store TTL', durationSec: 1.3, delaySec: 0.9, repeat: true },
    ],
    internalBadges: { cache: { text: 'MISS → Stored', tone: 'async' } },
    deeperTitle: { tenglish: '2nd Request: Cache Hit in 1 Millisecond!', en: 'Second Request: Instant 1ms Cache Hit!' },
    deeperText: {
      tenglish: 'Second user adhe location adigithe DB ni touch cheyyakundaane Memory Cache nundi 1ms lo instant response vastundi!',
      en: 'Request #2 finds the key right in Memory Cache and replies in 1ms without touching the database!',
    },
    deeperPackets: [
      { id: 'd10d1', connectionId: 'c2', direction: 'forward', signal: 'request', label: 'Check RAM', durationSec: 1.0, repeat: true },
      { id: 'd10d2', connectionId: 'c2', direction: 'reverse', signal: 'success', label: 'HIT 1ms ⚡', durationSec: 1.0, delaySec: 0.4, repeat: true },
      { id: 'd10d3', connectionId: 'c1', direction: 'reverse', signal: 'response', label: 'Fast Map', durationSec: 1.1, delaySec: 0.8, repeat: true },
    ],
    deeperBadges: { cache: { text: 'HIT 1ms ⚡', tone: 'success' }, db: { text: '0% Load', tone: 'response' } },
    failureTitle: { tenglish: 'Stale Cache & TTL Eviction', en: 'Stale Cache Data When Source Changes' },
    failureText: {
      tenglish: 'DB lo location update ayyi Cache lo old data unte users ki stale info kanipistundi. Anduke TTL (expiry time) or invalidation vadataru.',
      en: 'If the DB updates while old data stays in Cache, users see stale info. TTL expiry and cache invalidation keep data fresh.',
    },
    failureErrorNode: 'cache',
    failureRecoveryNode: 'db',
    failurePackets: [
      { id: 'd10f1', connectionId: 'c2', direction: 'reverse', signal: 'error', label: 'Stale Data!', durationSec: 1.3, repeat: true },
      { id: 'd10f2', connectionId: 'c3', direction: 'reverse', signal: 'success', label: 'Fresh DB ✓', durationSec: 1.4, repeat: true },
    ],
    summaryText: {
      tenglish: 'Caching valla latency 100x taggutundi mariyu Database traffic massive ga save avtundi.',
      en: 'Smart caching slashes latency by up to 100x while protecting databases from repetitive read storms.',
    },
    summaryPackets: [
      { id: 'd10s1', connectionId: 'c1', direction: 'forward', signal: 'request', label: 'Req', durationSec: 1.2, repeat: true },
      { id: 'd10s2', connectionId: 'c2', direction: 'reverse', signal: 'success', label: 'Cache Hit', durationSec: 1.2, delaySec: 0.4, repeat: true },
    ],
    quiz: [
      {
        id: 'd10-q1',
        question: { tenglish: 'Cache Hit ante enti?', en: 'What does a "Cache Hit" mean?' },
        options: {
          tenglish: ['Kavalasina data DB ki vellakundaane Cache lo dorakadam', 'Cache crash avvadam', 'Database delete avvadam', 'Slow response'],
          en: ['Requested data is found directly in the fast cache', 'The cache server crashed', 'A query missed RAM and hit disk', 'Network timeout'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'Data RAM Cache lo direct ga dorikithe adi Cache Hit.', en: 'A Cache Hit means the data was served directly from memory without querying the DB.' },
      },
      {
        id: 'd10-q2',
        question: { tenglish: 'TTL (Time To Live) enduku set chestaru?', en: 'Why do we configure a TTL (Time To Live) on cached items?' },
        options: {
          tenglish: ['Old/stale data automatic ga expire avvadaniki', 'Disk format cheyyadaniki', 'HTTPS disable cheyyadaniki', 'Font size penchadaniki'],
          en: ['So stale entries automatically expire and refresh', 'To erase the primary database', 'To slow down requests', 'To disable encryption'],
        },
        correctIndex: 0,
        explanation: { tenglish: 'TTL expire ayyaka fresh data DB nundi reload avtundi, so stale data problem taggutundi.', en: 'TTL forces old entries to expire so fresh values are fetched periodically.' },
      },
      {
        id: 'd10-q3',
        question: { tenglish: 'Cache full ayinappudu old keys ni teeseyataniki popular policy edi?', en: 'Which eviction policy removes the least recently used item when cache RAM is full?' },
        options: { tenglish: ['LRU (Least Recently Used)', 'FIFO only', 'Random Delete', 'Manual Email'], en: ['LRU (Least Recently Used)', 'B-Tree', 'ACID', 'TLS'] },
        correctIndex: 0,
        explanation: { tenglish: 'LRU recent ga use avvani data ni evict chesi hot data ki space istundi.', en: 'LRU keeps actively accessed items in RAM and drops older unused ones.' },
      },
    ],
  }),
]
