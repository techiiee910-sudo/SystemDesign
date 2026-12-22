export type LanguageCode = 'tenglish' | 'en'

export type SignalType = 'request' | 'response' | 'success' | 'error' | 'async'

export type NodeType =
  | 'browser'
  | 'client'
  | 'phone'
  | 'tv'
  | 'network'
  | 'dns'
  | 'gateway'
  | 'loadbalancer'
  | 'server'
  | 'database'
  | 'cache'
  | 'cdn'
  | 'queue'
  | 'worker'
  | 'monitor'

export type NodeVisualState =
  | 'idle'
  | 'active'
  | 'processing'
  | 'success'
  | 'error'
  | 'async'
  | 'dimmed'
  | 'hidden'

export type ConnectionVisualState =
  | 'idle'
  | 'active'
  | 'error'
  | 'dashed'
  | 'dimmed'
  | 'hidden'

export type StepPhase =
  | 'HOOK'
  | 'REAL-WORLD PROBLEM'
  | 'BASIC ARCHITECTURE'
  | 'INTERNAL WORKING'
  | 'DEEPER WORKING'
  | 'FAILURE SCENARIO'
  | 'SUMMARY + QUIZ'

export interface LocalizedString {
  tenglish: string
  en: string
}

export interface LocalizedList {
  tenglish: string[]
  en: string[]
}

export interface TermDefinition {
  term: string
  definition: LocalizedString
}

export interface DiagramNode {
  id: string
  label: string
  sublabel?: string
  type: NodeType
  /** Stage coordinates on a 900x480 isometric canvas */
  x: number
  y: number
}

export interface DiagramConnection {
  id: string
  from: string
  to: string
  label?: string
  curveOffset?: number
}

export interface PacketAnimation {
  id: string
  connectionId: string
  direction: 'forward' | 'reverse'
  signal: SignalType
  label: string
  durationSec?: number
  delaySec?: number
  repeat?: boolean
  bounceBack?: boolean
  bounceLabel?: string
  stopNearTarget?: boolean
}

export interface NodeBadge {
  text: string
  tone?: SignalType | 'neutral'
}

export interface StepVisualSnapshot {
  visualCaption: LocalizedString
  activeNodeIds: string[]
  nodeStates?: Record<string, NodeVisualState>
  nodeBadges?: Record<string, NodeBadge>
  nodeScreenTexts?: Record<string, string>
  typedScreenTexts?: Record<string, string>
  connectionStates?: Record<string, ConnectionVisualState>
  connectionSignals?: Record<string, SignalType>
  packets?: PacketAnimation[]
  cameraZoom?: number
  cameraFocus?: { x: number; y: number }
}

export interface StepInteractiveToggle {
  offLabel: LocalizedString
  onLabel: LocalizedString
  defaultToggled?: boolean
  toggledState: StepVisualSnapshot
}

export interface LessonStep extends StepVisualSnapshot {
  id: string
  stepNumber: number
  phase: StepPhase
  conceptBadge: string
  title: LocalizedString
  explanation: LocalizedList
  insight: {
    title: LocalizedString
    text: LocalizedString
  }
  whatToUnderstand: LocalizedList
  terminology?: TermDefinition[]
  storageGauge?: {
    nodeId: string
    label: string
    percent: number
    status: 'ok' | 'full'
  }
  interactiveToggle?: StepInteractiveToggle
}

export interface QuizQuestion {
  id: string
  question: LocalizedString
  options: LocalizedList
  correctIndex: number
  explanation: LocalizedString
}

export type ChapterId =
  | 'fundamentals'
  | 'communication'
  | 'databases'
  | 'performance'
  | 'distributed'
  | 'real-world'

export interface ChapterGroup {
  id: ChapterId
  number: string
  title: string
  description: string
}

export interface LessonData {
  id: string
  day: number
  dayLabel: string
  chapterId: ChapterId
  topic: string
  example: string
  hook: LocalizedString
  description: LocalizedString
  estimatedMinutes: number
  tags: string[]
  isFullDeepDive?: boolean
  nodes: DiagramNode[]
  connections: DiagramConnection[]
  steps: LessonStep[]
  quiz: QuizQuestion[]
}

export interface LessonProgress {
  completedStepIds: string[]
  lastStepIndex: number
  quizScore?: number
  quizTotal?: number
  completed?: boolean
  updatedAt?: string
}

export type ProgressMap = Record<string, LessonProgress>

export interface ReferenceItem {
  id: string
  name: string
  category: string
  summary: LocalizedString
  whereUsed: string[]
  advantages: string[]
  limitations: string[]
  relatedLessonIds: string[]
}

export interface ExerciseChallenge {
  id: string
  title: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  scenario: LocalizedString
  requirements: string[]
  availableComponents: {
    id: string
    label: string
    type: NodeType
    description: string
  }[]
  requiredComponentIds: string[]
  recommendedConnections: [string, string][]
  explanation: LocalizedString
  relatedLessonId: string
}
