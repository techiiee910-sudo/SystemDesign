import type { LessonData } from '../types/lesson'

/**
 * Storyboarded 7-step Client-Server Isometric Animation Lesson (Day 02)
 * Step 1: Laptop on isometric platform typing "youtube.com" live on screen
 * Step 2: Laptop & Server rack appear on opposite sides (problem: can't fit YouTube on 1 phone/laptop)
 * Step 3: Network connection progressively draws between Laptop -> Network -> Server -> Database
 * Step 4: Orange request packet travels from Laptop to Server
 * Step 5: Server activates + queries Database + Teal response packet returns to Laptop
 * Step 6: Failure scenario — Server down, 503 error bounces back to Laptop
 * Step 7: Complete Client-Server architecture with all connections active + 3-Question Quiz
 */
export const CLIENT_SERVER_LESSON: LessonData = {
  id: 'day-02',
  day: 2,
  dayLabel: 'DAY 02',
  chapterId: 'fundamentals',
  topic: 'Client-Server Architecture',
  example: 'Chrome opens YouTube',
  hook: {
    tenglish: 'Website open chesinappudu nijanga evaru matladutunnaru?',
    en: 'Who is actually talking to whom when you open a website?',
  },
  description: {
    tenglish:
      'Client request adugutundi, Server compute chesi response istundi — idi internet yokka core conversation.',
    en: 'The client asks for data or action; the server processes it and responds — the core dialogue of the internet.',
  },
  estimatedMinutes: 10,
  tags: ['Client', 'Server', 'HTTP', 'Browser'],
  isFullDeepDive: true,
  nodes: [
    {
      id: 'chrome',
      label: 'Chrome Laptop',
      sublabel: 'Client App',
      type: 'browser',
      x: 145,
      y: 250,
    },
    {
      id: 'net',
      label: 'Internet',
      sublabel: 'TCP/IP Route',
      type: 'network',
      x: 385,
      y: 250,
    },
    {
      id: 'yt-server',
      label: 'YouTube Server',
      sublabel: 'API + Compute',
      type: 'server',
      x: 615,
      y: 185,
    },
    {
      id: 'video-db',
      label: 'Video Metadata DB',
      sublabel: 'Titles & Streams',
      type: 'database',
      x: 765,
      y: 315,
    },
  ],
  connections: [
    { id: 'c1', from: 'chrome', to: 'net', label: 'HTTPS Req' },
    { id: 'c2', from: 'net', to: 'yt-server', label: 'Route' },
    { id: 'c3', from: 'yt-server', to: 'video-db', label: 'SQL Query' },
  ],
  steps: [
    {
      id: 'day-02-step-1',
      stepNumber: 1,
      phase: 'HOOK',
      conceptBadge: '01 · HOOK',
      title: {
        tenglish: 'Browser lo youtube.com type chesinappudu em jarugutundi?',
        en: 'What Happens When You Type youtube.com?',
      },
      explanation: {
        tenglish: [
          'Mee Chrome laptop screen meeda "youtube.com" ani type chesinappudu, mee laptop lo billions of videos store ayyi undavu.',
          'Mee device oka Client matrame — adi dooramga unna computer nundi video data adugutundi!',
        ],
        en: [
          'When you type "youtube.com" into Chrome, your laptop does not locally store billions of videos.',
          'Your browser acts as a Client—ready to ask a distant machine for the webpage and video streams.',
        ],
      },
      insight: {
        title: { tenglish: 'Client Role', en: 'Client Role' },
        text: {
          tenglish: 'Client ante request initiate chesi screen meeda result chupinche device (Laptop, Phone, TV).',
          en: 'A Client initiates requests and renders the UI—whether on a laptop, smartphone, or smart TV.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Mee laptop/Chrome oka Client application.',
          'Data mee device lo kakunda remote server lo untundi.',
        ],
        en: [
          'Your browser/laptop acts as the Client.',
          'Shared data lives remotely rather than inside every user device.',
        ],
      },
      visualCaption: {
        tenglish: 'Laptop screen meeda youtube.com type avtundi — idi Client start point.',
        en: 'youtube.com is typed into the Client laptop—starting the journey.',
      },
      activeNodeIds: ['chrome'],
      nodeStates: {
        chrome: 'active',
        net: 'hidden',
        'yt-server': 'hidden',
        'video-db': 'hidden',
      },
      nodeBadges: {
        chrome: { text: 'Typing URL...', tone: 'request' },
      },
      typedScreenTexts: {
        chrome: 'youtube.com',
      },
      connectionStates: {
        c1: 'hidden',
        c2: 'hidden',
        c3: 'hidden',
      },
      packets: [],
    },
    {
      id: 'day-02-step-2',
      stepNumber: 2,
      phase: 'REAL-WORLD PROBLEM',
      conceptBadge: '02 · CLIENT & SERVER',
      title: {
        tenglish: 'Client mariyu Server separate ga enduku undali?',
        en: 'Why Client and Server Live on Separate Machines',
      },
      explanation: {
        tenglish: [
          'Prathi phone/laptop lo petabytes of YouTube videos store cheyyadam impossible — storage full ayipoyi device crash avtundi.',
          'Anduke data & processing antha powerful YouTube Server lo untayi; Client only display chestundi.',
        ],
        en: [
          'Storing petabytes of video on every laptop is impossible—your drive would fill up instantly.',
          'Instead, powerful remote Servers store and compute shared data while Clients stay fast and lightweight.',
        ],
      },
      insight: {
        title: { tenglish: 'Separation of Roles', en: 'Separation of Roles' },
        text: {
          tenglish: 'Client = Questioner (UI). Server = Brain + Vault (Logic & Shared Data).',
          en: 'Clients own the interface; Servers own truth, security, and shared data.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Opposite side lo powerful Server rack ready ga untundi.',
          'Ippudu ee renditini connect cheyyadaniki Network kavali.',
        ],
        en: [
          'The Server sits remotely ready to serve millions of clients.',
          'Next, we draw the network link bridging Client and Server.',
        ],
      },
      visualCaption: {
        tenglish: 'Laptop (Client) mariyu YouTube Server opposite sides lo ready ga unnayi.',
        en: 'Client laptop and remote YouTube Server appear on opposite sides.',
      },
      activeNodeIds: ['chrome', 'yt-server'],
      nodeStates: {
        chrome: 'active',
        net: 'hidden',
        'yt-server': 'active',
        'video-db': 'hidden',
      },
      nodeBadges: {
        chrome: { text: 'Client', tone: 'request' },
        'yt-server': { text: 'Remote Server', tone: 'response' },
      },
      nodeScreenTexts: {
        chrome: 'youtube.com',
      },
      connectionStates: {
        c1: 'hidden',
        c2: 'hidden',
        c3: 'hidden',
      },
      packets: [],
    },
    {
      id: 'day-02-step-3',
      stepNumber: 3,
      phase: 'BASIC ARCHITECTURE',
      conceptBadge: '03 · CONNECTION',
      title: {
        tenglish: 'Network Connection Laptop, Server & DB ni kaluputundi',
        en: 'Drawing the Network Path from Client to Database',
      },
      explanation: {
        tenglish: [
          'Internet (TCP/IP network) mee Chrome laptop ni YouTube Server tho connect chestundi.',
          'YouTube Server venuka Video Metadata DB video titles, thumbnails, mariyu stream links ni hold chestundi.',
        ],
        en: [
          'The Internet network bridges your browser across fiber and routers straight to the YouTube Server.',
          'Behind the server, a Video Metadata Database stores titles, views, and video stream URLs.',
        ],
      },
      insight: {
        title: { tenglish: 'Layered Path', en: 'Layered Communication Path' },
        text: {
          tenglish: 'Client direct ga Database ni touch cheyyadu — Server security & logic guard la madhyalo untundi.',
          en: 'Clients never connect directly to the Database—the Server acts as a secure intermediary.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Network pipe Laptop → Internet → Server → DB path create chestundi.',
          'Orange lines active request pathways ni chupistayi.',
        ],
        en: [
          'Progressive connections link Client → Network → Server → Database.',
          'Notice how the database stays safely behind the server tier.',
        ],
      },
      visualCaption: {
        tenglish: 'Network connection Laptop nundi Server mariyu Database varaku draw avtundi.',
        en: 'Network connections draw from Laptop through Internet to Server and Database.',
      },
      activeNodeIds: ['chrome', 'net', 'yt-server', 'video-db'],
      nodeStates: {
        chrome: 'active',
        net: 'active',
        'yt-server': 'active',
        'video-db': 'active',
      },
      nodeBadges: {
        net: { text: 'TCP/IP Link', tone: 'neutral' },
        'video-db': { text: 'Protected DB', tone: 'success' },
      },
      nodeScreenTexts: {
        chrome: 'youtube.com',
      },
      connectionStates: {
        c1: 'active',
        c2: 'active',
        c3: 'active',
      },
      packets: [],
    },
    {
      id: 'day-02-step-4',
      stepNumber: 4,
      phase: 'INTERNAL WORKING',
      conceptBadge: '04 · REQUEST',
      title: {
        tenglish: 'Orange Request Packet Laptop nundi Server ki travel avtundi',
        en: 'Orange Request Packet Travels from Laptop to Server',
      },
      explanation: {
        tenglish: [
          'Browser "GET /watch?v=sys" ane orange HTTP Request packet ni Internet dwara YouTube Server ki pampistundi.',
          'Packet lo destination IP, HTTP method, mariyu headers untayi.',
        ],
        en: [
          'Chrome dispatches an orange HTTP request packet ("GET /watch") over the Internet toward the YouTube Server.',
          'This packet carries the target path, headers, and client metadata.',
        ],
      },
      insight: {
        title: { tenglish: 'Orange = Request', en: 'Orange Signals = Outbound Requests' },
        text: {
          tenglish: 'Prathi client-initiated action orange packet ga Server vaipu travel chestundi.',
          en: 'Every user action begins as an orange request packet flowing inward toward backend servers.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'GET request Internet hop daati YouTube Server ki cherutundi.',
          'Next step lo Server activate ayi Database nundi data techukuntundi.',
        ],
        en: [
          'Watch the orange request travel from Chrome across the Network to the Server.',
          'Next, the Server processes the request and queries the Database.',
        ],
      },
      visualCaption: {
        tenglish: 'Orange request packet Chrome nundi Internet dwara YouTube Server ki veltondi.',
        en: 'Orange request packet travels from Chrome across the network to YouTube Server.',
      },
      activeNodeIds: ['chrome', 'net', 'yt-server'],
      nodeStates: {
        chrome: 'active',
        net: 'processing',
        'yt-server': 'processing',
        'video-db': 'idle',
      },
      nodeBadges: {
        chrome: { text: 'Sending Req', tone: 'request' },
        'yt-server': { text: 'Receiving...', tone: 'request' },
      },
      nodeScreenTexts: {
        chrome: 'GET /watch',
      },
      connectionStates: {
        c1: 'active',
        c2: 'active',
        c3: 'idle',
      },
      packets: [
        {
          id: 'cs-req-1',
          connectionId: 'c1',
          direction: 'forward',
          signal: 'request',
          label: 'GET /watch',
          durationSec: 1.4,
          repeat: true,
        },
        {
          id: 'cs-req-2',
          connectionId: 'c2',
          direction: 'forward',
          signal: 'request',
          label: 'Route HTTP',
          durationSec: 1.4,
          delaySec: 0.5,
          repeat: true,
        },
      ],
    },
    {
      id: 'day-02-step-5',
      stepNumber: 5,
      phase: 'DEEPER WORKING',
      conceptBadge: '05 · PROCESSING & RESPONSE',
      title: {
        tenglish: 'Server Database nundi fetch chesi Teal Response return chestundi',
        en: 'Server Queries Database & Returns Teal Response',
      },
      explanation: {
        tenglish: [
          'YouTube Server activate ayi Metadata DB nundi video title, likes, mariyu stream URL retrieve chestundi.',
          'Tarvata teal color "200 OK" response packet tirigi Chrome browser ki velli screen meeda video play avtundi!',
        ],
        en: [
          'The Server activates, queries the Video Metadata DB for titles and streams, and receives the row data.',
          'It then sends a teal "200 OK" response packet back across the network so Chrome renders the video page!',
        ],
      },
      insight: {
        title: { tenglish: 'Teal = Response', en: 'Teal Signals = Server Responses' },
        text: {
          tenglish: 'Round-trip milliseconds lo complete avtundi — Request (Orange) → DB Query → Response (Teal).',
          en: 'The entire round-trip completes in milliseconds: Request (Orange) → DB Fetch → Response (Teal).',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Server DB nundi data techi clean JSON/HTML response ga pack chestundi.',
          'Teal packet browser ki reach avvagane webpage display avtundi.',
        ],
        en: [
          'Server retrieves records from DB and packages an HTTP 200 OK payload.',
          'Teal packets carry that response back to render the browser UI.',
        ],
      },
      visualCaption: {
        tenglish: 'Server DB ni query chesi Teal "200 OK" response Chrome ki tirigi pampistondi!',
        en: 'Server queries DB and returns a Teal 200 OK response packet to Chrome!',
      },
      activeNodeIds: ['chrome', 'net', 'yt-server', 'video-db'],
      nodeStates: {
        chrome: 'success',
        net: 'active',
        'yt-server': 'processing',
        'video-db': 'success',
      },
      nodeBadges: {
        'yt-server': { text: '200 OK ✓', tone: 'response' },
        'video-db': { text: 'Row Found', tone: 'success' },
      },
      nodeScreenTexts: {
        chrome: '200 OK ▶',
      },
      connectionStates: {
        c1: 'active',
        c2: 'active',
        c3: 'active',
      },
      packets: [
        {
          id: 'cs-db-1',
          connectionId: 'c3',
          direction: 'forward',
          signal: 'request',
          label: 'SELECT *',
          durationSec: 1.3,
          repeat: true,
        },
        {
          id: 'cs-db-2',
          connectionId: 'c3',
          direction: 'reverse',
          signal: 'success',
          label: 'Video Row',
          durationSec: 1.3,
          delaySec: 0.45,
          repeat: true,
        },
        {
          id: 'cs-res-1',
          connectionId: 'c2',
          direction: 'reverse',
          signal: 'response',
          label: '200 OK',
          durationSec: 1.4,
          delaySec: 0.8,
          repeat: true,
        },
        {
          id: 'cs-res-2',
          connectionId: 'c1',
          direction: 'reverse',
          signal: 'response',
          label: 'Video UI',
          durationSec: 1.4,
          delaySec: 1.2,
          repeat: true,
        },
      ],
    },
    {
      id: 'day-02-step-6',
      stepNumber: 6,
      phase: 'FAILURE SCENARIO',
      conceptBadge: '06 · FAILURE CASE',
      title: {
        tenglish: 'Server crash ayithe Client ki 503 Error vastundi',
        en: 'When the Server Goes Down (503 Error)',
      },
      explanation: {
        tenglish: [
          'YouTube server crash ayithe or maintenance lo unte, Chrome pampina request ki response radu.',
          'Connection timeout ayi user screen meeda "503 Service Unavailable" error kanipistundi — anduke next lessons lo redundancy & load balancers add chestam!',
        ],
        en: [
          'If the remote server crashes, outbound requests cannot complete.',
          'The browser receives a 503 timeout bounce—showing why production systems add redundant servers and load balancers.',
        ],
      },
      insight: {
        title: { tenglish: 'Why Redundancy Matters', en: 'Why Single Servers Need Backups' },
        text: {
          tenglish: 'Okka server meeda depend ayithe adi fail avvagane clients anni block avtayi.',
          en: 'Relying on a single server creates a Single Point of Failure for all connected clients.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Server red error state lo unte packets bounce back avtayi.',
          'Browser graceful error message chupinchali.',
        ],
        en: [
          'Failed requests bounce back with 5xx error signals.',
          'Later lessons solve this with Load Balancers and multi-node clusters.',
        ],
      },
      visualCaption: {
        tenglish: 'YouTube Server down ayyindi — request bounce ayyi 503 Error tirigi vastondi.',
        en: 'YouTube Server is down—requests fail and bounce back as 503 errors.',
      },
      activeNodeIds: ['chrome', 'net', 'yt-server'],
      nodeStates: {
        chrome: 'active',
        net: 'error',
        'yt-server': 'error',
        'video-db': 'dimmed',
      },
      nodeBadges: {
        'yt-server': { text: 'DOWN ✕', tone: 'error' },
        chrome: { text: '503 Timeout', tone: 'error' },
      },
      nodeScreenTexts: {
        chrome: '503 ERR!',
      },
      connectionStates: {
        c1: 'error',
        c2: 'error',
        c3: 'dimmed',
      },
      packets: [
        {
          id: 'cs-err-1',
          connectionId: 'c2',
          direction: 'forward',
          signal: 'error',
          label: 'Timeout',
          durationSec: 1.4,
          repeat: true,
          bounceBack: true,
          bounceLabel: '503 Err',
        },
      ],
    },
    {
      id: 'day-02-step-7',
      stepNumber: 7,
      phase: 'SUMMARY + QUIZ',
      conceptBadge: '07 · COMPLETE LOOP',
      title: {
        tenglish: 'Complete Client-Server Architecture + 3-Question Quiz',
        en: 'Complete Client-Server Loop & Quiz',
      },
      explanation: {
        tenglish: [
          'Client-Server model lo billions of lightweight browsers central servers nundi safe ga data access chestayi.',
          'Kindha unna 3 questions answer chesi ee lesson ni complete cheyyandi!',
        ],
        en: [
          'The Client-Server model keeps user devices lightweight while centralizing data, security, and business logic on backend servers.',
          'Answer the 3 quick quiz questions below to lock in Client-Server Architecture!',
        ],
      },
      insight: {
        title: { tenglish: 'Internet Backbone', en: 'The Core Dialogue of the Web' },
        text: {
          tenglish: 'Prathi web app, mobile app, mariyu API ee Request-Response loop meeda nadustundi.',
          en: 'Every website, mobile app, and microservice builds upon this exact Request → Process → Response loop.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Client requests pampistundi; Server process chesi DB data tho response istundi.',
        ],
        en: [
          'Clients initiate requests; Servers coordinate with Databases and return responses.',
        ],
      },
      visualCaption: {
        tenglish: 'Complete Client-Server loop active — Request (Orange) & Response (Teal) smooth ga flow avtunnayi!',
        en: 'Complete Client-Server architecture active with live Request and Response packets!',
      },
      activeNodeIds: ['chrome', 'net', 'yt-server', 'video-db'],
      nodeStates: {
        chrome: 'success',
        net: 'active',
        'yt-server': 'active',
        'video-db': 'success',
      },
      nodeBadges: {
        chrome: { text: 'Streaming ▶', tone: 'success' },
        'yt-server': { text: 'Healthy', tone: 'success' },
      },
      nodeScreenTexts: {
        chrome: 'Playing ▶',
      },
      connectionStates: {
        c1: 'active',
        c2: 'active',
        c3: 'active',
      },
      packets: [
        {
          id: 'cs-sum-1',
          connectionId: 'c1',
          direction: 'forward',
          signal: 'request',
          label: 'GET',
          durationSec: 1.4,
          repeat: true,
        },
        {
          id: 'cs-sum-2',
          connectionId: 'c3',
          direction: 'forward',
          signal: 'async',
          label: 'Query',
          durationSec: 1.4,
          delaySec: 0.4,
          repeat: true,
        },
        {
          id: 'cs-sum-3',
          connectionId: 'c1',
          direction: 'reverse',
          signal: 'response',
          label: '200 OK',
          durationSec: 1.4,
          delaySec: 0.85,
          repeat: true,
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'd2-q1',
      question: {
        tenglish: 'Chrome browser ee architecture lo em avtundi?',
        en: 'In Client-Server architecture, what role does Chrome play?',
      },
      options: {
        tenglish: ['Client', 'Database', 'Load Balancer', 'Firewall'],
        en: ['Client', 'Database', 'Load Balancer', 'Firewall'],
      },
      correctIndex: 0,
      explanation: {
        tenglish: 'Chrome requests pampistundi kabatti adi Client.',
        en: 'Chrome initiates requests and renders UI, making it the Client.',
      },
    },
    {
      id: 'd2-q2',
      question: {
        tenglish: 'Server main responsibility enti?',
        en: 'What is the primary job of a Server?',
      },
      options: {
        tenglish: [
          'Request process chesi response pampadam',
          'User keyboard repair cheyyadam',
          'Battery charge cheyyadam',
          'WiFi cables cut cheyyadam',
        ],
        en: [
          'Process requests and send responses',
          'Charge user batteries',
          'Draw OS icons',
          'Replace DNS',
        ],
      },
      correctIndex: 0,
      explanation: {
        tenglish: 'Server requests receive cheskoni logic & DB data tho response istundi.',
        en: 'Servers execute business logic, query databases, and return responses.',
      },
    },
    {
      id: 'd2-q3',
      question: {
        tenglish: 'Server down ayithe client ki em kanipistundi?',
        en: 'What happens if the server crashes while a client sends a request?',
      },
      options: {
        tenglish: [
          'Connection timeout / 503 Error',
          'Video 4K lo play avtundi',
          'Database automatic ga client lo install avtundi',
          'Nothing happens',
        ],
        en: [
          'Connection timeout or 5xx error',
          '4K playback starts faster',
          'Database downloads to browser',
          'Server auto-repairs client',
        ],
      },
      correctIndex: 0,
      explanation: {
        tenglish: 'Server respond avvakapothe timeout or 503 error vastundi.',
        en: 'Without a live server responding, the client hits a timeout or 503 error.',
      },
    },
  ],
}
