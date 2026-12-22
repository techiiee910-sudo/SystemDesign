import type { LessonData } from '../../types/lesson'

export const DAY_01_LESSON: LessonData = {
  id: 'day-01',
  day: 1,
  dayLabel: 'DAY 01',
  chapterId: 'fundamentals',
  topic: 'What Is System Design?',
  example: 'Planning a smart city',
  hook: {
    tenglish: 'Oka small idea ni millions of users use chese application ga ela marchali?',
    en: 'How do you turn a small idea into an application used by millions of people?',
  },
  description: {
    tenglish:
      'System Design ante software components anni kalisi speed, reliability, mariyu scale tho ela pani chestayo plan cheyyadam.',
    en: 'System Design is the art of planning how software components work together reliably, fast, and at massive scale.',
  },
  estimatedMinutes: 12,
  tags: ['Fundamentals', 'Architecture', 'Scalability', 'Smart City'],
  isFullDeepDive: true,
  nodes: [
    {
      id: 'user',
      label: 'User Device',
      sublabel: 'Mobile / Browser',
      type: 'browser',
      x: 110,
      y: 250,
    },
    {
      id: 'gateway',
      label: 'API Gateway',
      sublabel: 'City Entry Gate',
      type: 'gateway',
      x: 285,
      y: 250,
    },
    {
      id: 'server1',
      label: 'App Server A',
      sublabel: 'Core Logic',
      type: 'server',
      x: 475,
      y: 165,
    },
    {
      id: 'server2',
      label: 'App Server B',
      sublabel: 'Replica Node',
      type: 'server',
      x: 475,
      y: 335,
    },
    {
      id: 'cache',
      label: 'Redis Cache',
      sublabel: 'Fast Memory',
      type: 'cache',
      x: 660,
      y: 106,
    },
    {
      id: 'db',
      label: 'Primary DB',
      sublabel: 'Persistent Vault',
      type: 'database',
      x: 775,
      y: 264,
    },
    {
      id: 'queue',
      label: 'Task Queue',
      sublabel: 'Async Worker',
      type: 'queue',
      x: 660,
      y: 374,
    },
  ],
  connections: [
    { id: 'c-user-s1', from: 'user', to: 'server1', label: 'Direct App', curveOffset: -40 },
    { id: 'c-user-gw', from: 'user', to: 'gateway', label: 'HTTPS' },
    { id: 'c-gw-s1', from: 'gateway', to: 'server1', label: 'Route A', curveOffset: -18 },
    { id: 'c-gw-s2', from: 'gateway', to: 'server2', label: 'Route B', curveOffset: -14 },
    { id: 'c-s1-cache', from: 'server1', to: 'cache', label: 'Lookup', curveOffset: -14 },
    { id: 'c-s1-db', from: 'server1', to: 'db', label: 'Read/Write' },
    { id: 'c-s2-db', from: 'server2', to: 'db', label: 'Read/Write' },
    { id: 'c-s2-queue', from: 'server2', to: 'queue', label: 'Enqueue', curveOffset: 16 },
  ],
  steps: [
    {
      id: 'day-01-step-1',
      stepNumber: 1,
      phase: 'HOOK',
      conceptBadge: '01 · HOOK',
      title: {
        tenglish: 'Oka small idea nundi Smart City varaku',
        en: 'From a Tiny Idea to a Smart City',
      },
      explanation: {
        tenglish: [
          'Imagine cheskondi: mee daggara oka super app idea undi. First day 10 friends matrame use chestaru — single laptop lo code run chesina smooth ga nadustundi.',
          'Kani sudden ga mee app viral ayyi oka million users okesari open chesthe? Roads, water, power plan cheyyakunda oka city kattinattu system mottam jam avtundi!',
          'System Design ante exactly adhe: future lo lakhs of users vachina break avvakunda software city ni mundhe plan cheyyadam.',
        ],
        en: [
          'Imagine you build a great app. On day one, 10 friends use it — running everything on one small server works effortlessly.',
          'But what happens when it goes viral and 1,000,000 users open it at once? Without planning roads, power, and gates, the city gridlocks.',
          'System Design is engineering that software city ahead of time so it stays fast and reliable as millions arrive.',
        ],
      },
      insight: {
        title: {
          tenglish: 'Code rayadam veru, System Design veru',
          en: 'Coding vs System Design',
        },
        text: {
          tenglish:
            'Coding ante oka building kattadam. System Design ante roads, traffic signals, water supply, backup power anni kalipi city design cheyyadam.',
          en: 'Coding builds a single house. System Design plans the highways, traffic lights, power grid, and water supply for the whole city.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          '10 users ki pani chese code 10 lakh users ki direct ga scale avvadu.',
          'System Design performance, reliability, mariyu scalability meeda focus chestundi.',
        ],
        en: [
          'Code that works for 10 users rarely survives 1,000,000 users without architectural planning.',
          'System Design focuses on speed, fault tolerance, and smooth scaling.',
        ],
      },
      terminology: [
        {
          term: 'Scalability',
          definition: {
            tenglish: 'Users perigina kooda system slow avvakunda load handle chese capability.',
            en: 'The ability of a system to handle growing traffic without slowing down.',
          },
        },
      ],
      visualCaption: {
        tenglish: 'Single user request chinnaga start avtundi — mundu idi simple ga kanipistundi.',
        en: 'A single user sends a clean request to a lone server — simple at small scale.',
      },
      activeNodeIds: ['user', 'server1'],
      nodeStates: {
        user: 'active',
        gateway: 'hidden',
        server1: 'active',
        server2: 'hidden',
        cache: 'hidden',
        db: 'hidden',
        queue: 'hidden',
      },
      nodeBadges: {
        user: { text: '10 Users', tone: 'request' },
        server1: { text: 'Single Node', tone: 'success' },
      },
      typedScreenTexts: {
        user: 'my-app.in',
      },
      connectionStates: {
        'c-user-s1': 'active',
        'c-user-gw': 'hidden',
        'c-gw-s1': 'hidden',
        'c-gw-s2': 'hidden',
        'c-s1-cache': 'hidden',
        'c-s1-db': 'hidden',
        'c-s2-db': 'hidden',
        'c-s2-queue': 'hidden',
      },
      packets: [
        {
          id: 'p-hook-1',
          connectionId: 'c-user-s1',
          direction: 'forward',
          signal: 'request',
          label: 'GET /home',
          durationSec: 1.6,
          repeat: true,
        },
        {
          id: 'p-hook-2',
          connectionId: 'c-user-s1',
          direction: 'reverse',
          signal: 'response',
          label: '200 OK',
          durationSec: 1.6,
          delaySec: 0.8,
          repeat: true,
        },
      ],
    },
    {
      id: 'day-01-step-2',
      stepNumber: 2,
      phase: 'REAL-WORLD PROBLEM',
      conceptBadge: '02 · PROBLEM',
      title: {
        tenglish: 'Traffic spike vasthe okka server enduku saripodu?',
        en: 'Why One Server Collapses Under Traffic Spikes',
      },
      explanation: {
        tenglish: [
          'Mee app popular ayyaka, okesari thousands of requests okka server meeda padathayi. Server CPU 100% reach ayyi slow avtundi.',
          'Adhe time lo prathi request direct ga Database ni adigithe, Database disk kooda bottleneck avtundi. Users ki spinning loader matrame kanipistundi.',
          'Anduke manaki traffic control, fast memory, backup servers, mariyu background workers kavali.',
        ],
        en: [
          'When your app spikes in popularity, thousands of requests hit one server at once, maxing out CPU and memory.',
          'Worse, every request hammers the database directly, turning disk reads into a severe bottleneck.',
          'Without traffic routing, caching, and backups, users only see endless loading spinners.',
        ],
      },
      insight: {
        title: {
          tenglish: 'Single Point of Failure (SPOF)',
          en: 'Single Point of Failure (SPOF)',
        },
        text: {
          tenglish:
            'Motham system okka machine meeda depend ayithe, aa okka machine crash aithe business mottam down avtundi.',
          en: 'If your entire application depends on one machine, a single crash brings down the whole platform.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'One machine ki CPU, RAM, mariyu network limits untayi.',
          'Database direct reads ekkuva aithe response time seconds ki perugutundi.',
        ],
        en: [
          'Every single machine has hard limits on CPU, RAM, and network bandwidth.',
          'Hitting the database on every request creates severe latency bottlenecks.',
        ],
      },
      terminology: [
        {
          term: 'Bottleneck',
          definition: {
            tenglish: 'System mothanni slow chese weakest or slowest component.',
            en: 'The slowest component that limits the throughput of the entire system.',
          },
        },
      ],
      visualCaption: {
        tenglish: 'Okka App Server & Database meeda heavy request flood padadam valla overload avtunnayi.',
        en: 'Unchecked request flood overwhelms the lone server and database.',
      },
      activeNodeIds: ['user', 'server1', 'db'],
      nodeStates: {
        user: 'active',
        gateway: 'hidden',
        server1: 'error',
        server2: 'hidden',
        cache: 'hidden',
        db: 'error',
        queue: 'hidden',
      },
      nodeBadges: {
        user: { text: '100K Users!', tone: 'error' },
        server1: { text: 'CPU 100%', tone: 'error' },
        db: { text: 'Disk Lock', tone: 'error' },
      },
      connectionStates: {
        'c-user-s1': 'error',
        'c-user-gw': 'hidden',
        'c-gw-s1': 'hidden',
        'c-gw-s2': 'hidden',
        'c-s1-cache': 'hidden',
        'c-s1-db': 'error',
        'c-s2-db': 'hidden',
        'c-s2-queue': 'hidden',
      },
      storageGauge: {
        nodeId: 'db',
        label: 'DB Queue',
        percent: 96,
        status: 'full',
      },
      packets: [
        {
          id: 'p-prob-1',
          connectionId: 'c-user-s1',
          direction: 'forward',
          signal: 'error',
          label: '10K req/s',
          durationSec: 1.1,
          repeat: true,
        },
        {
          id: 'p-prob-2',
          connectionId: 'c-s1-db',
          direction: 'forward',
          signal: 'error',
          label: 'Timeout',
          durationSec: 1.2,
          delaySec: 0.3,
          repeat: true,
          stopNearTarget: true,
        },
      ],
    },
    {
      id: 'day-01-step-3',
      stepNumber: 3,
      phase: 'BASIC ARCHITECTURE',
      conceptBadge: '03 · BLUEPRINT',
      title: {
        tenglish: 'Smart City Building Blocks ni parichayam cheddam',
        en: 'Introducing the Core Smart City Building Blocks',
      },
      explanation: {
        tenglish: [
          'Oka clean system lo prathi component ki oka clear role untundi — exactly oka smart city lo police gate, offices, express counters, mariyu records vault unnattu.',
          'API Gateway incoming requests ni check chesi right server ki pampistundi. App Servers logic run chestayi. Primary DB permanent data ni safe ga store chestundi.',
          'Two App Servers pettadam valla load share avtundi mariyu okati down ayina inkokati run avtundi.',
        ],
        en: [
          'In a well-designed system, every component has a focused job — like city gates, service offices, and central archives.',
          'The API Gateway checks incoming traffic and routes it. App Servers run business logic. The Primary DB safely stores permanent records.',
          'Having two App Servers splits the workload and eliminates a single point of failure.',
        ],
      },
      insight: {
        title: {
          tenglish: 'Separation of Concerns',
          en: 'Separation of Concerns',
        },
        text: {
          tenglish:
            'Prathi component okka pani matrame baga cheste, system maintain cheyyadam mariyu scale cheyyadam chala easy avtundi.',
          en: 'When each layer focuses on one clear responsibility, scaling and maintaining the system becomes predictable.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'API Gateway = Security check + Traffic router.',
          'App Servers = Business logic executors.',
          'Database = Permanent, reliable storage.',
        ],
        en: [
          'API Gateway = Entry security + traffic router.',
          'App Servers = Stateless business logic workers.',
          'Database = Durable long-term data storage.',
        ],
      },
      terminology: [
        {
          term: 'API Gateway',
          definition: {
            tenglish: 'Client requests anni munduga vache main entry door; auth mariyu routing ikkada jarugutayi.',
            en: 'The single entry point that verifies, throttles, and routes client requests to backend servers.',
          },
        },
      ],
      visualCaption: {
        tenglish: 'Client → API Gateway → Two App Servers → Primary Database structure ready.',
        en: 'Core architecture layout: Client, API Gateway, dual App Servers, and Primary Database.',
      },
      activeNodeIds: ['user', 'gateway', 'server1', 'server2', 'db'],
      nodeStates: {
        user: 'active',
        gateway: 'active',
        server1: 'active',
        server2: 'active',
        cache: 'dimmed',
        db: 'active',
        queue: 'dimmed',
      },
      nodeBadges: {
        gateway: { text: 'Entry Gate', tone: 'request' },
        server1: { text: '50% Load', tone: 'success' },
        server2: { text: '50% Load', tone: 'success' },
      },
      connectionStates: {
        'c-user-s1': 'hidden',
        'c-user-gw': 'active',
        'c-gw-s1': 'active',
        'c-gw-s2': 'active',
        'c-s1-cache': 'dimmed',
        'c-s1-db': 'active',
        'c-s2-db': 'active',
        'c-s2-queue': 'dimmed',
      },
      packets: [],
    },
    {
      id: 'day-01-step-4',
      stepNumber: 4,
      phase: 'INTERNAL WORKING',
      conceptBadge: '04 · REQUEST FLOW',
      title: {
        tenglish: 'Oka Real Request lopala ela travel chestundo chudandi',
        en: 'Tracing a Live Request Inside the Architecture',
      },
      explanation: {
        tenglish: [
          'User mee app lo profile click chesinappudu, orange request packet User Device nundi API Gateway ki veltundi.',
          'Gateway request valid aa ani check chesi App Server A ki route chestundi. App Server A Database nundi user data fetch chestundi.',
          'Data dorikaka, teal response packet tirigi App Server -> Gateway -> User screen meeda kanipistundi — idi motham milliseconds lo jarugutundi!',
        ],
        en: [
          'When a user opens their profile, an orange request packet travels from their device to the API Gateway.',
          'The Gateway validates the request and forwards it to App Server A, which queries the Primary Database.',
          'Once retrieved, the teal response packet flows back through the server and gateway to render on the user’s screen in milliseconds.',
        ],
      },
      insight: {
        title: {
          tenglish: 'Orange = Request, Teal = Response',
          en: 'Request vs Response Lifecycle',
        },
        text: {
          tenglish:
            'Prathi web interaction oka round-trip: User adugutadu (Request), System process chesi tirigi istundi (Response).',
          en: 'Every interaction is a round-trip: the client sends an intent (Request) and receives structured data back (Response).',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Requests edge (User) nundi core (Database) vaipu veltayi.',
          'Responses reverse path lo user ki return avtayi.',
        ],
        en: [
          'Requests travel inward from client to gateway, server, and database.',
          'Responses return outward along the same reliable path.',
        ],
      },
      visualCaption: {
        tenglish: 'Orange request DB varaku velli, teal response tirigi user device ki vastondi.',
        en: 'Orange request flows to the Primary DB and returns as a teal response.',
      },
      activeNodeIds: ['user', 'gateway', 'server1', 'db'],
      nodeStates: {
        user: 'active',
        gateway: 'active',
        server1: 'processing',
        server2: 'idle',
        cache: 'dimmed',
        db: 'success',
        queue: 'dimmed',
      },
      nodeBadges: {
        gateway: { text: 'Verified ✓', tone: 'success' },
        server1: { text: 'Processing', tone: 'request' },
        db: { text: '24ms Query', tone: 'response' },
      },
      connectionStates: {
        'c-user-s1': 'hidden',
        'c-user-gw': 'active',
        'c-gw-s1': 'active',
        'c-gw-s2': 'idle',
        'c-s1-cache': 'dimmed',
        'c-s1-db': 'active',
        'c-s2-db': 'idle',
        'c-s2-queue': 'dimmed',
      },
      packets: [
        {
          id: 'p-flow-1',
          connectionId: 'c-user-gw',
          direction: 'forward',
          signal: 'request',
          label: 'GET /profile',
          durationSec: 1.5,
          repeat: true,
        },
        {
          id: 'p-flow-2',
          connectionId: 'c-gw-s1',
          direction: 'forward',
          signal: 'request',
          label: 'Route',
          durationSec: 1.5,
          delaySec: 0.4,
          repeat: true,
        },
        {
          id: 'p-flow-3',
          connectionId: 'c-s1-db',
          direction: 'forward',
          signal: 'request',
          label: 'SELECT',
          durationSec: 1.5,
          delaySec: 0.8,
          repeat: true,
        },
        {
          id: 'p-flow-4',
          connectionId: 'c-s1-db',
          direction: 'reverse',
          signal: 'response',
          label: '200 OK',
          durationSec: 1.5,
          delaySec: 1.4,
          repeat: true,
        },
      ],
    },
    {
      id: 'day-01-step-5',
      stepNumber: 5,
      phase: 'DEEPER WORKING',
      conceptBadge: '05 · SPEED & ASYNC',
      title: {
        tenglish: 'Cache mariyu Message Queue tho speed 10x ela penchali?',
        en: 'Boosting Speed 10x with Cache & Background Queues',
      },
      explanation: {
        tenglish: [
          'Prathi sari Database varaku velladam slow. So frequently adige data ni Redis Cache (RAM) lo pedatham — idi 1 millisecond lo instant response istundi!',
          'Alage emails pampadam or notifications lantivi user wait cheyyalsina pani ledu. App Server B vatini purple Task Queue lo vesthe background lo slow ga finish avtayi.',
          'Kindha unna toggle button click chesi Cache & Queue lekapothe vs unte difference chudandi!',
        ],
        en: [
          'Hitting the disk database for popular data is slow. By storing hot data in Redis Cache (RAM), responses return in ~1ms!',
          'Meanwhile, heavy jobs like sending emails or analytics don’t need to block the user. App Server B drops them into a purple Task Queue for async processing.',
          'Use the toggle below to compare Direct DB mode vs Cache + Queue acceleration!',
        ],
      },
      insight: {
        title: {
          tenglish: 'Fast Path vs Background Path',
          en: 'Fast Path vs Background Path',
        },
        text: {
          tenglish:
            'User screen kosam Cache fast path use cheyyandi; heavy background work kosam Queue async path use cheyyandi.',
          en: 'Serve users instantly from the fast Cache path, and offload non-urgent work to an async Queue.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Redis Cache Database load ni 80–90% varaku taggistundi.',
          'Message Queue user experience ni instant ga unchutundi.',
        ],
        en: [
          'A cache absorbs 80–90% of repetitive database reads.',
          'Queues decouple slow background tasks from the user’s wait time.',
        ],
      },
      terminology: [
        {
          term: 'Cache Hit',
          definition: {
            tenglish: 'Kavalasina data Database ki vellakundaane fast Cache memory lo dorakadam.',
            en: 'When requested data is found directly in fast memory without querying the database.',
          },
        },
        {
          term: 'Async Queue',
          definition: {
            tenglish: 'Tasks ni line lo petti background workers tho tarvata process chese buffer.',
            en: 'A buffer that holds tasks so background workers can process them without blocking users.',
          },
        },
      ],
      visualCaption: {
        tenglish: 'Cache Hit (green/teal) instant reply istundi; Queue (purple) background job handle chestondi.',
        en: 'Cache serves instant reads while the Task Queue handles background jobs asynchronously.',
      },
      activeNodeIds: ['user', 'gateway', 'server1', 'server2', 'cache', 'queue'],
      nodeStates: {
        user: 'active',
        gateway: 'active',
        server1: 'processing',
        server2: 'processing',
        cache: 'success',
        db: 'idle',
        queue: 'async',
      },
      nodeBadges: {
        cache: { text: '1ms HIT ⚡', tone: 'success' },
        queue: { text: 'Async Job', tone: 'async' },
        db: { text: 'Protected', tone: 'response' },
      },
      connectionStates: {
        'c-user-s1': 'hidden',
        'c-user-gw': 'active',
        'c-gw-s1': 'active',
        'c-gw-s2': 'active',
        'c-s1-cache': 'active',
        'c-s1-db': 'dashed',
        'c-s2-db': 'dashed',
        'c-s2-queue': 'active',
      },
      packets: [
        {
          id: 'p-deep-1',
          connectionId: 'c-s1-cache',
          direction: 'forward',
          signal: 'request',
          label: 'GET key',
          durationSec: 1.2,
          repeat: true,
        },
        {
          id: 'p-deep-2',
          connectionId: 'c-s1-cache',
          direction: 'reverse',
          signal: 'success',
          label: 'HIT 1ms',
          durationSec: 1.2,
          delaySec: 0.6,
          repeat: true,
        },
        {
          id: 'p-deep-3',
          connectionId: 'c-s2-queue',
          direction: 'forward',
          signal: 'async',
          label: 'Send Email',
          durationSec: 1.8,
          repeat: true,
        },
      ],
      interactiveToggle: {
        offLabel: {
          tenglish: 'Without Cache & Queue',
          en: 'Without Cache & Queue',
        },
        onLabel: {
          tenglish: 'With Cache & Queue (Active)',
          en: 'With Cache & Queue (Active)',
        },
        defaultToggled: true,
        toggledState: {
          visualCaption: {
            tenglish: 'Cache & Queue lekunda anni requests direct ga DB meeda padutunnayi (Slow: 420ms).',
            en: 'Without Cache & Queue, every read and background job hits the DB directly (420ms latency).',
          },
          activeNodeIds: ['user', 'gateway', 'server1', 'server2', 'db'],
          nodeStates: {
            user: 'active',
            gateway: 'active',
            server1: 'processing',
            server2: 'processing',
            cache: 'dimmed',
            db: 'error',
            queue: 'dimmed',
          },
          nodeBadges: {
            cache: { text: 'Bypassed', tone: 'neutral' },
            queue: { text: 'Disabled', tone: 'neutral' },
            db: { text: '420ms Heavy', tone: 'error' },
          },
          connectionStates: {
            'c-user-s1': 'hidden',
            'c-user-gw': 'active',
            'c-gw-s1': 'active',
            'c-gw-s2': 'active',
            'c-s1-cache': 'hidden',
            'c-s1-db': 'error',
            'c-s2-db': 'error',
            'c-s2-queue': 'hidden',
          },
          packets: [
            {
              id: 'p-nocache-1',
              connectionId: 'c-s1-db',
              direction: 'forward',
              signal: 'error',
              label: 'Slow Query',
              durationSec: 1.5,
              repeat: true,
            },
            {
              id: 'p-nocache-2',
              connectionId: 'c-s2-db',
              direction: 'forward',
              signal: 'error',
              label: 'Email Sync',
              durationSec: 1.6,
              delaySec: 0.4,
              repeat: true,
            },
          ],
        },
      },
    },
    {
      id: 'day-01-step-6',
      stepNumber: 6,
      phase: 'FAILURE SCENARIO',
      conceptBadge: '06 · FAILURE RECOVERY',
      title: {
        tenglish: 'App Server A crash ayithe app down avtunda?',
        en: 'What Happens When App Server A Crashes?',
      },
      explanation: {
        tenglish: [
          'Real world lo servers eppudaina crash avvochu — hardware issue, memory leak, or power cut valla. Ikkada App Server A red color lo fail ayyindi chudandi.',
          'Kani manam redundancy (2nd server) design chesam kabatti, API Gateway ventane fail ayina server ki traffic pampadam aaputundi.',
          'Motham traffic automatic ga App Server B vaipu reroute avtundi. Users ki asalu problem teliyakunda app continue avtundi!',
        ],
        en: [
          'In production, servers fail unexpectedly due to hardware faults or memory leaks. Here, App Server A goes down in red.',
          'Because we built redundancy into our architecture, the API Gateway immediately detects the failed health check.',
          'All incoming traffic shifts seamlessly to App Server B, keeping the application online without user downtime!',
        ],
      },
      insight: {
        title: {
          tenglish: 'Design for Failure',
          en: 'Design for Failure',
        },
        text: {
          tenglish:
            'Good engineers "servers eppudu fail avvavu" ani anukoru; "okati fail ayina system survive avvali" ani design chestaru.',
          en: 'Great system architects assume parts will fail — and design automatic failover so users never notice.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Redundancy (extra nodes) uptime ni kapadutundi.',
          'Gateway health checks fail ayina node ni automatic ga skip chestayi.',
        ],
        en: [
          'Redundant servers eliminate single points of failure.',
          'Health checks let gateways reroute traffic around crashed nodes.',
        ],
      },
      visualCaption: {
        tenglish: 'Server A down ayina Gateway traffic ni App Server B ki safe ga divert chestondi.',
        en: 'Server A is down, so the Gateway automatically reroutes all traffic to healthy Server B.',
      },
      activeNodeIds: ['user', 'gateway', 'server2', 'db'],
      nodeStates: {
        user: 'active',
        gateway: 'active',
        server1: 'error',
        server2: 'success',
        cache: 'idle',
        db: 'active',
        queue: 'idle',
      },
      nodeBadges: {
        server1: { text: 'DOWN ✕', tone: 'error' },
        server2: { text: 'Failover Active', tone: 'success' },
        gateway: { text: 'Rerouting', tone: 'request' },
      },
      connectionStates: {
        'c-user-s1': 'hidden',
        'c-user-gw': 'active',
        'c-gw-s1': 'error',
        'c-gw-s2': 'active',
        'c-s1-cache': 'dimmed',
        'c-s1-db': 'dimmed',
        'c-s2-db': 'active',
        'c-s2-queue': 'idle',
      },
      packets: [
        {
          id: 'p-fail-1',
          connectionId: 'c-gw-s1',
          direction: 'forward',
          signal: 'error',
          label: 'No Ping',
          durationSec: 1.5,
          repeat: true,
          bounceBack: true,
          bounceLabel: '503 Down',
        },
        {
          id: 'p-fail-2',
          connectionId: 'c-gw-s2',
          direction: 'forward',
          signal: 'request',
          label: 'Rerouted ✓',
          durationSec: 1.5,
          repeat: true,
        },
        {
          id: 'p-fail-3',
          connectionId: 'c-s2-db',
          direction: 'reverse',
          signal: 'success',
          label: 'Served!',
          durationSec: 1.6,
          delaySec: 0.5,
          repeat: true,
        },
      ],
    },
    {
      id: 'day-01-step-7',
      stepNumber: 7,
      phase: 'SUMMARY + QUIZ',
      conceptBadge: '07 · COMPLETE SYSTEM',
      title: {
        tenglish: 'Complete Smart City Architecture + Knowledge Check',
        en: 'Complete Smart City Architecture & Quiz',
      },
      explanation: {
        tenglish: [
          'Super! Ippudu meeru complete System Design foundation chustunnaru: API Gateway, redundant App Servers, fast Redis Cache, reliable Primary DB, mariyu async Task Queue anni kalisi work chestunnayi.',
          'Next 29 days lo manam prathi component lopala ela work chestundo deep ga visualize chestam.',
          'Kindha unna 3 quick questions answer chesi Day 01 ni complete cheyyandi!',
        ],
        en: [
          'Look at the complete system working in harmony: API Gateway, redundant App Servers, fast Redis Cache, durable Primary DB, and async Task Queue.',
          'Over the next 29 days, you will master every single piece of this architecture visually.',
          'Complete the 3 interactive quiz questions below to lock in Day 01!',
        ],
      },
      insight: {
        title: {
          tenglish: 'Three Golden Pillars',
          en: 'The Three Pillars of System Design',
        },
        text: {
          tenglish:
            'Scalability (perigina traffic handle cheyyadam), Reliability (failures tattukovadam), mariyu Maintainability (simple & clean architecture).',
          en: 'Every real-world architecture balances Scalability (handling growth), Reliability (surviving failures), and Maintainability.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'System Design tradeoffs gurinchi alochinchadam nerchukovali.',
          'Components ni right places lo connect cheste millions of users ki smooth experience ivvochu.',
        ],
        en: [
          'System Design is about making smart architectural trade-offs.',
          'Combining gateways, caches, replicas, and queues powers modern internet-scale apps.',
        ],
      },
      visualCaption: {
        tenglish: 'All 7 components green & healthy — Smart City software architecture smooth ga run avtundi!',
        en: 'Full Smart City architecture running smoothly across requests, cache hits, DB, and async tasks.',
      },
      activeNodeIds: ['user', 'gateway', 'server1', 'server2', 'cache', 'db', 'queue'],
      nodeStates: {
        user: 'active',
        gateway: 'success',
        server1: 'active',
        server2: 'active',
        cache: 'success',
        db: 'success',
        queue: 'async',
      },
      nodeBadges: {
        gateway: { text: 'Healthy', tone: 'success' },
        cache: { text: '92% Hit', tone: 'success' },
        queue: { text: 'Async OK', tone: 'async' },
      },
      connectionStates: {
        'c-user-s1': 'hidden',
        'c-user-gw': 'active',
        'c-gw-s1': 'active',
        'c-gw-s2': 'active',
        'c-s1-cache': 'active',
        'c-s1-db': 'active',
        'c-s2-db': 'active',
        'c-s2-queue': 'active',
      },
      packets: [
        {
          id: 'p-sum-1',
          connectionId: 'c-user-gw',
          direction: 'forward',
          signal: 'request',
          label: 'Req',
          durationSec: 1.5,
          repeat: true,
        },
        {
          id: 'p-sum-2',
          connectionId: 'c-s1-cache',
          direction: 'reverse',
          signal: 'response',
          label: '1ms Hit',
          durationSec: 1.5,
          delaySec: 0.4,
          repeat: true,
        },
        {
          id: 'p-sum-3',
          connectionId: 'c-s2-queue',
          direction: 'forward',
          signal: 'async',
          label: 'Background',
          durationSec: 1.8,
          delaySec: 0.7,
          repeat: true,
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'd1-q1',
      question: {
        tenglish: 'Thousands of users okesari same hot data ni request chesinappudu Database load tagginchadaniki em vadataru?',
        en: 'Which component helps reduce database load when thousands of users repeatedly request the same hot data?',
      },
      options: {
        tenglish: [
          'Redis Cache (Fast RAM Memory)',
          'Ekkuva HTML colors add cheyyadam',
          'Database ni delete cheyyadam',
          'Only one server unchadam',
        ],
        en: [
          'Redis Cache (Fast RAM Memory)',
          'Adding more CSS animations',
          'Removing the API Gateway',
          'Keeping only a single server',
        ],
      },
      correctIndex: 0,
      explanation: {
        tenglish:
          'Correct! Redis Cache RAM lo hot data ni store chesi milliseconds lo response istundi, so Database meeda load chala taggutundi.',
        en: 'Correct! A fast in-memory Cache serves repeated reads in milliseconds, shielding the database from heavy traffic.',
      },
    },
    {
      id: 'd1-q2',
      question: {
        tenglish: 'App Server A crash ayina app down avvakunda traffic divert cheyyataniki em help chestundi?',
        en: 'What prevents the entire application from going down if App Server A crashes?',
      },
      options: {
        tenglish: [
          'Redundancy + API Gateway Health Checks (App Server B ki reroute cheyyadam)',
          'User laptop restart cheyyadam',
          'Database table rename cheyyadam',
          'Single Point of Failure unchadam',
        ],
        en: [
          'Redundant App Servers + Gateway rerouting to healthy nodes',
          'Asking users to refresh manually',
          'Deleting old logs',
          'Keeping a single server without backups',
        ],
      },
      correctIndex: 0,
      explanation: {
        tenglish:
          'Awesome! Redundant servers mariyu automatic gateway rerouting valla okka server poyina service continue avtundi.',
        en: 'Exactly! Redundant servers combined with gateway health checks automatically route traffic to healthy nodes.',
      },
    },
    {
      id: 'd1-q3',
      question: {
        tenglish: 'Order confirm ayyaka user ni wait cheyinchakunda email receipt pampadaniki best component edi?',
        en: 'Which component lets you send a confirmation email in the background without making the user wait?',
      },
      options: {
        tenglish: [
          'Async Task / Message Queue',
          'DNS Server',
          'Browser Cookies',
          'Static CSS File',
        ],
        en: [
          'Async Task / Message Queue',
          'DNS Resolver',
          'Browser LocalStorage',
          'Static CSS File',
        ],
      },
      correctIndex: 0,
      explanation: {
        tenglish:
          'Spot on! Message Queue slow background jobs ni queue chesi user ki instant response ivvadaniki help chestundi.',
        en: 'Spot on! A Message Queue offloads slow background work so the user gets an immediate response.',
      },
    },
  ],
}
