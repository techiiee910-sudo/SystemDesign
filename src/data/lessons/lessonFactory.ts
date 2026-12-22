import type {
  ChapterId,
  DiagramConnection,
  DiagramNode,
  LessonData,
  LessonStep,
  LocalizedString,
  NodeVisualState,
  PacketAnimation,
  QuizQuestion,
} from '../../types/lesson'

export interface TopicBlueprint {
  day: number
  chapterId: ChapterId
  topic: string
  example: string
  hook: LocalizedString
  description: LocalizedString
  tags: string[]
  estimatedMinutes?: number
  nodes: DiagramNode[]
  connections: DiagramConnection[]
  /** Step 1: Hook */
  hookText: LocalizedString
  hookPackets: PacketAnimation[]
  hookNodeStates?: Record<string, NodeVisualState>
  /** Step 2: Problem */
  problemTitle: LocalizedString
  problemText: LocalizedString
  problemNodeIds: string[]
  problemPackets: PacketAnimation[]
  problemErrorNodes: string[]
  /** Step 3: Basic Architecture */
  archTitle: LocalizedString
  archText: LocalizedString
  archInsight: LocalizedString
  /** Step 4: Internal Working */
  internalTitle: LocalizedString
  internalText: LocalizedString
  internalPackets: PacketAnimation[]
  internalBadges?: Record<string, { text: string; tone: 'request' | 'response' | 'success' | 'error' | 'async' }>
  /** Step 5: Deeper Working */
  deeperTitle: LocalizedString
  deeperText: LocalizedString
  deeperPackets: PacketAnimation[]
  deeperBadges?: Record<string, { text: string; tone: 'request' | 'response' | 'success' | 'error' | 'async' }>
  /** Step 6: Failure Scenario */
  failureTitle: LocalizedString
  failureText: LocalizedString
  failureErrorNode: string
  failureRecoveryNode: string
  failurePackets: PacketAnimation[]
  /** Step 7: Summary + Quiz */
  summaryText: LocalizedString
  summaryPackets: PacketAnimation[]
  quiz: QuizQuestion[]
}

export function buildLessonFromBlueprint(bp: TopicBlueprint): LessonData {
  const dayStr = String(bp.day).padStart(2, '0')
  const id = `day-${dayStr}`

  const allNodeIds = bp.nodes.map((n) => n.id)
  const allConnIds = bp.connections.map((c) => c.id)

  const makeStateMap = (
    overrides: Record<string, NodeVisualState> = {},
    fallback: NodeVisualState = 'active'
  ): Record<string, NodeVisualState> => {
    const out: Record<string, NodeVisualState> = {}
    for (const nid of allNodeIds) {
      out[nid] = overrides[nid] ?? fallback
    }
    return out
  }

  const makeConnMap = (
    activeIds: string[],
    errorIds: string[] = [],
    fallback: 'idle' | 'dimmed' | 'hidden' = 'dimmed'
  ) => {
    const out: Record<string, 'active' | 'error' | 'idle' | 'dimmed' | 'hidden'> = {}
    for (const cid of allConnIds) {
      if (errorIds.includes(cid)) out[cid] = 'error'
      else if (activeIds.includes(cid)) out[cid] = 'active'
      else out[cid] = fallback
    }
    return out
  }

  const getPacketEndpoints = (packets: PacketAnimation[]) => {
    const set = new Set<string>()
    for (const p of packets) {
      const conn = bp.connections.find((c) => c.id === p.connectionId)
      if (conn) {
        set.add(conn.from)
        set.add(conn.to)
      }
    }
    return Array.from(set)
  }

  const hookActiveNodes = getPacketEndpoints(bp.hookPackets)
  const internalActiveNodes = getPacketEndpoints(bp.internalPackets)
  const deeperSuccessNodes = new Set<string>()
  const deeperAsyncNodes = new Set<string>()
  for (const p of bp.deeperPackets) {
    const conn = bp.connections.find((c) => c.id === p.connectionId)
    if (!conn) continue
    if (p.signal === 'async') {
      deeperAsyncNodes.add(conn.to)
    } else if (p.signal === 'success' || p.signal === 'response') {
      deeperSuccessNodes.add(conn.from)
      deeperSuccessNodes.add(conn.to)
    }
  }

  const steps: LessonStep[] = [
    {
      id: `${id}-step-1`,
      stepNumber: 1,
      phase: 'HOOK',
      conceptBadge: '01 · HOOK',
      title: {
        tenglish: `${bp.topic}: Real-World Spark`,
        en: `${bp.topic}: The Real-World Question`,
      },
      explanation: {
        tenglish: [bp.hook.tenglish, bp.hookText.tenglish],
        en: [bp.hook.en, bp.hookText.en],
      },
      insight: {
        title: { tenglish: `Real-World Example: ${bp.example}`, en: `Real-World Case: ${bp.example}` },
        text: bp.description,
      },
      whatToUnderstand: {
        tenglish: [
          `Ikkada manam "${bp.example}" example tho ${bp.topic} ni ardam cheskuntam.`,
          'User action valla backend lo em jarugutundo step-by-step chudandi.',
        ],
        en: [
          `We explore ${bp.topic} through a concrete scenario: ${bp.example}.`,
          'Watch how traffic moves across components in real time.',
        ],
      },
      visualCaption: bp.hook,
      activeNodeIds: hookActiveNodes.length ? hookActiveNodes : allNodeIds.slice(0, 2),
      nodeStates: makeStateMap(
        {
          ...Object.fromEntries(hookActiveNodes.map((nid) => [nid, 'active' as NodeVisualState])),
          ...(bp.hookNodeStates ?? {}),
        },
        'dimmed'
      ),
      connectionStates: makeConnMap(bp.hookPackets.map((p) => p.connectionId), [], 'dimmed'),
      packets: bp.hookPackets,
    },
    {
      id: `${id}-step-2`,
      stepNumber: 2,
      phase: 'REAL-WORLD PROBLEM',
      conceptBadge: '02 · PROBLEM',
      title: bp.problemTitle,
      explanation: {
        tenglish: [
          bp.problemText.tenglish,
          'Ee problem solve cheyyakapothe latency perugutundi mariyu users app vadilestaru.',
        ],
        en: [
          bp.problemText.en,
          'Without solving this bottleneck, latency spikes and the user experience breaks down.',
        ],
      },
      insight: {
        title: { tenglish: 'Enduku idi urgent?', en: 'Why This Matters at Scale' },
        text: {
          tenglish: 'Scale perige koddi chinnaga kanipinche issue pedda outage ga marutundi.',
          en: 'At internet scale, small inefficiencies multiply into major outages.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Problem ekkada start avtundo red highlight tho canvas lo chudandi.',
          'Next step lo ee bottleneck ni clean architecture tho ela solve chestamo chuddam.',
        ],
        en: [
          'Notice the red bottleneck nodes highlighted on the stage.',
          'Next, we introduce the clean architecture that resolves this constraint.',
        ],
      },
      visualCaption: bp.problemTitle,
      activeNodeIds: bp.problemNodeIds,
      nodeStates: makeStateMap(
        {
          ...Object.fromEntries(bp.problemNodeIds.map((n) => [n, 'active' as NodeVisualState])),
          ...Object.fromEntries(bp.problemErrorNodes.map((n) => [n, 'error' as NodeVisualState])),
        },
        'dimmed'
      ),
      nodeBadges: Object.fromEntries(
        bp.problemErrorNodes.map((n) => [n, { text: 'Bottleneck!', tone: 'error' as const }])
      ),
      connectionStates: makeConnMap(
        [],
        bp.problemPackets.map((p) => p.connectionId),
        'dimmed'
      ),
      packets: bp.problemPackets,
    },
    {
      id: `${id}-step-3`,
      stepNumber: 3,
      phase: 'BASIC ARCHITECTURE',
      conceptBadge: '03 · ARCHITECTURE',
      title: bp.archTitle,
      explanation: {
        tenglish: [bp.archText.tenglish],
        en: [bp.archText.en],
      },
      insight: {
        title: { tenglish: 'Key Architectural Principle', en: 'Key Architectural Principle' },
        text: bp.archInsight,
      },
      whatToUnderstand: {
        tenglish: [
          `${bp.nodes.length} main components eppudu kalisi pani chestayo observe cheyyandi.`,
          'Prathi arrow data flow mariyu responsibility ni chupistundi.',
        ],
        en: [
          `Observe how these ${bp.nodes.length} components divide responsibilities cleanly.`,
          'Each link represents a dedicated communication boundary.',
        ],
      },
      visualCaption: bp.archTitle,
      activeNodeIds: allNodeIds,
      nodeStates: makeStateMap({}, 'active'),
      connectionStates: makeConnMap(allConnIds),
      packets: bp.connections[0]
        ? [
            {
              id: `${id}-arch-pulse`,
              connectionId: bp.connections[0].id,
              direction: 'forward',
              signal: 'request',
              label: bp.connections[0].label ?? 'Flow',
              durationSec: 1.9,
              repeat: true,
            },
          ]
        : [],
    },
    {
      id: `${id}-step-4`,
      stepNumber: 4,
      phase: 'INTERNAL WORKING',
      conceptBadge: '04 · INTERNAL FLOW',
      title: bp.internalTitle,
      explanation: {
        tenglish: [bp.internalText.tenglish],
        en: [bp.internalText.en],
      },
      insight: {
        title: { tenglish: 'Step-by-Step Signal Trace', en: 'Signal Trace' },
        text: {
          tenglish: 'Orange packets request flow ni, Teal packets return response ni chupistayi.',
          en: 'Orange packets represent requests traveling inward; teal packets carry responses back.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'First operation end-to-end ela execute avtundo gamaninchandi.',
        ],
        en: ['Follow the primary execution path from trigger to result.'],
      },
      visualCaption: bp.internalTitle,
      activeNodeIds: internalActiveNodes.length ? internalActiveNodes : allNodeIds,
      nodeStates: makeStateMap(
        Object.fromEntries(internalActiveNodes.map((nid) => [nid, 'processing' as NodeVisualState])),
        'idle'
      ),
      nodeBadges: bp.internalBadges,
      connectionStates: makeConnMap(bp.internalPackets.map((p) => p.connectionId), [], 'idle'),
      packets: bp.internalPackets,
    },
    {
      id: `${id}-step-5`,
      stepNumber: 5,
      phase: 'DEEPER WORKING',
      conceptBadge: '05 · DEEPER MECHANISM',
      title: bp.deeperTitle,
      explanation: {
        tenglish: [bp.deeperText.tenglish],
        en: [bp.deeperText.en],
      },
      insight: {
        title: { tenglish: 'Production Optimization', en: 'Production Optimization' },
        text: {
          tenglish: 'Real systems speed kosam smart shortcuts (caching, async, indexing, routing) use chestayi.',
          en: 'Production architectures layer smart optimizations like caching, async tasks, or smart routing.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          'Purple signals background/async processing ni, green signals fast success paths ni chupistayi.',
        ],
        en: ['Notice how background tasks or fast paths optimize the core pipeline.'],
      },
      visualCaption: bp.deeperTitle,
      activeNodeIds: allNodeIds,
      nodeStates: makeStateMap(
        {
          ...Object.fromEntries(Array.from(deeperSuccessNodes).map((n) => [n, 'success' as NodeVisualState])),
          ...Object.fromEntries(Array.from(deeperAsyncNodes).map((n) => [n, 'async' as NodeVisualState])),
        },
        'active'
      ),
      nodeBadges: bp.deeperBadges,
      connectionStates: makeConnMap(bp.deeperPackets.map((p) => p.connectionId), [], 'idle'),
      packets: bp.deeperPackets,
    },
    {
      id: `${id}-step-6`,
      stepNumber: 6,
      phase: 'FAILURE SCENARIO',
      conceptBadge: '06 · FAILURE CASE',
      title: bp.failureTitle,
      explanation: {
        tenglish: [bp.failureText.tenglish],
        en: [bp.failureText.en],
      },
      insight: {
        title: { tenglish: 'Resilience & Recovery', en: 'Resilience & Recovery' },
        text: {
          tenglish: 'Failure ni mundhe expect chesi fallback pettadam valla app crash avvakunda survive avtundi.',
          en: 'Anticipating failures with fallbacks, retries, or isolation prevents cascading outages.',
        },
      },
      whatToUnderstand: {
        tenglish: [
          `${bp.failureErrorNode} fail ayinappudu system ela react avtundo red & green states lo chudandi.`,
        ],
        en: [
          `Watch how the system isolates the failing node and recovers via healthy paths.`,
        ],
      },
      visualCaption: bp.failureTitle,
      activeNodeIds: allNodeIds,
      nodeStates: makeStateMap({
        [bp.failureErrorNode]: 'error',
        [bp.failureRecoveryNode]: 'success',
      }, 'active'),
      nodeBadges: {
        [bp.failureErrorNode]: { text: 'FAULT ✕', tone: 'error' },
        [bp.failureRecoveryNode]: { text: 'Fallback ✓', tone: 'success' },
      },
      connectionStates: makeConnMap(
        bp.failurePackets.filter((p) => p.signal !== 'error').map((p) => p.connectionId),
        bp.failurePackets.filter((p) => p.signal === 'error').map((p) => p.connectionId),
        'idle'
      ),
      packets: bp.failurePackets,
    },
    {
      id: `${id}-step-7`,
      stepNumber: 7,
      phase: 'SUMMARY + QUIZ',
      conceptBadge: '07 · SUMMARY & QUIZ',
      title: {
        tenglish: `${bp.topic} — Full Picture + 3-Question Quiz`,
        en: `${bp.topic} — Full Architecture & Quiz`,
      },
      explanation: {
        tenglish: [
          bp.summaryText.tenglish,
          'Kindha unna 3 questions solve chesi ee concept ni lock cheskondi!',
        ],
        en: [
          bp.summaryText.en,
          'Answer the 3 interactive quiz questions below to verify your understanding!',
        ],
      },
      insight: {
        title: { tenglish: 'Concept Mastery Checklist', en: 'Concept Mastery Checklist' },
        text: bp.archInsight,
      },
      whatToUnderstand: {
        tenglish: [
          `Real-world example (${bp.example}) gurthu unchukunte interview lo easy ga explain cheyyochu.`,
        ],
        en: [
          `Anchor this pattern to "${bp.example}" when designing systems in interviews or production.`,
        ],
      },
      visualCaption: {
        tenglish: `${bp.topic} complete flow active — ippudu quiz try cheyyandi!`,
        en: `Complete ${bp.topic} flow running smoothly — take the quiz below!`,
      },
      activeNodeIds: allNodeIds,
      nodeStates: makeStateMap({}, 'success'),
      connectionStates: makeConnMap(allConnIds),
      packets: bp.summaryPackets,
    },
  ]

  return {
    id,
    day: bp.day,
    dayLabel: `DAY ${dayStr}`,
    chapterId: bp.chapterId,
    topic: bp.topic,
    example: bp.example,
    hook: bp.hook,
    description: bp.description,
    estimatedMinutes: bp.estimatedMinutes ?? 10,
    tags: bp.tags,
    isFullDeepDive: false,
    nodes: bp.nodes,
    connections: bp.connections,
    steps,
    quiz: bp.quiz,
  }
}
