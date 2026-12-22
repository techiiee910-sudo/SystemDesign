import { create } from 'zustand'
import type { LanguageCode, ProgressMap } from '../types/lesson'

const STORAGE_KEY_PROGRESS = 'sdv_learning_progress_v1'
const STORAGE_KEY_META = 'sdv_user_meta_v1'
const STORAGE_KEY_PREP_UNLOCKED = 'sdv_prep_unlocked_v1'

export type ActiveSection =
  | 'lab'
  | 'lessons'
  | 'prep'
  | 'playground'
  | 'exercises'
  | 'flashcards'
  | 'reference'
  | 'pricing'
  | 'about'

const VALID_SECTIONS: ActiveSection[] = [
  'lab',
  'lessons',
  'prep',
  'playground',
  'exercises',
  'flashcards',
  'reference',
  'pricing',
  'about',
]

function isValidLessonId(id: string | null): id is string {
  return !!id && /^day-(0[1-9]|[12]\d|30)$/.test(id)
}

function readUrlState(): {
  section?: ActiveSection
  lessonId?: string
  stepIndex?: number
} {
  if (typeof window === 'undefined') return {}
  const params = new URLSearchParams(window.location.search)
  const rawSection = params.get('section') as ActiveSection | null
  const rawLesson = params.get('lesson')
  const rawStep = params.get('step')
  const hasPg = params.has('pg')

  const section =
    rawSection && VALID_SECTIONS.includes(rawSection)
      ? rawSection
      : hasPg
      ? 'playground'
      : undefined
  const lessonId = isValidLessonId(rawLesson) ? rawLesson : undefined
  const parsedStep = rawStep ? Number.parseInt(rawStep, 10) : NaN
  const stepIndex =
    Number.isFinite(parsedStep) && parsedStep >= 1 && parsedStep <= 7
      ? parsedStep - 1
      : undefined

  return { section, lessonId, stepIndex }
}

function syncUrlState(
  section: ActiveSection,
  lessonId: string,
  stepIndex: number,
  replace = false
) {
  if (typeof window === 'undefined') return
  const url = new URL(window.location.href)
  const params = url.searchParams

  params.set('section', section)
  if (section === 'lab') {
    params.set('lesson', lessonId)
    params.set('step', String(stepIndex + 1))
  } else {
    params.delete('lesson')
    params.delete('step')
  }
  if (section !== 'playground') {
    params.delete('pg')
  }

  const nextUrl = `${url.pathname}?${params.toString()}${url.hash}`
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (nextUrl === currentUrl) return

  if (replace) {
    window.history.replaceState(null, '', nextUrl)
  } else {
    window.history.pushState(null, '', nextUrl)
  }
}

export interface UserMeta {
  theme: 'dark' | 'light'
  language: LanguageCode
  currentLessonId: string
  streakDays: number
  lastActiveDate: string
  userName: string | null
  userEmail: string | null
  autoAdvance?: boolean
  soundEnabled?: boolean
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10)
}

function loadProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROGRESS)
    if (!raw) return {}
    return JSON.parse(raw) as ProgressMap
  } catch {
    return {}
  }
}

function loadMeta(): UserMeta {
  const today = getTodayIso()
  try {
    const raw = localStorage.getItem(STORAGE_KEY_META)
    if (!raw) {
      return {
        theme: 'light',
        language: 'tenglish',
        currentLessonId: 'day-01',
        streakDays: 1,
        lastActiveDate: today,
        userName: null,
        userEmail: null,
        autoAdvance: false,
        soundEnabled: true,
      }
    }
    const parsed = JSON.parse(raw) as Partial<UserMeta>
    let streak = parsed.streakDays ?? 1
    if (parsed.lastActiveDate && parsed.lastActiveDate !== today) {
      const prev = new Date(parsed.lastActiveDate)
      const curr = new Date(today)
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24))
      if (diffDays === 1) {
        streak += 1
      } else if (diffDays > 1) {
        streak = 1
      }
    }
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      language: parsed.language === 'en' ? 'en' : 'tenglish',
      currentLessonId: parsed.currentLessonId ?? 'day-01',
      streakDays: streak,
      lastActiveDate: today,
      userName: parsed.userName ?? null,
      userEmail: parsed.userEmail ?? null,
      autoAdvance: parsed.autoAdvance ?? false,
      soundEnabled: parsed.soundEnabled ?? true,
    }
  } catch {
    return {
      theme: 'light',
      language: 'tenglish',
      currentLessonId: 'day-01',
      streakDays: 1,
      lastActiveDate: today,
      userName: null,
      userEmail: null,
      autoAdvance: false,
      soundEnabled: true,
    }
  }
}

function persistProgress(progress: ProgressMap) {
  try {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress))
  } catch {
    // ignore storage quota failures
  }
}

function persistMeta(meta: UserMeta) {
  try {
    localStorage.setItem(STORAGE_KEY_META, JSON.stringify(meta))
  } catch {
    // ignore storage quota failures
  }
}

interface LabStore {
  theme: 'dark' | 'light'
  language: LanguageCode
  activeSection: ActiveSection
  currentLessonId: string
  currentStepIndex: number
  isPlaying: boolean
  playbackSpeed: 0.5 | 1 | 1.5 | 2
  replayNonce: number
  autoAdvance: boolean
  soundEnabled: boolean
  prepUnlocked: boolean
  searchOpen: boolean
  mobileLessonsOpen: boolean
  highlightedRefId: string | null
  streakDays: number
  userName: string | null
  userEmail: string | null
  progress: ProgressMap

  setTheme: (theme: 'dark' | 'light') => void
  toggleTheme: () => void
  setLanguage: (lang: LanguageCode) => void
  setActiveSection: (section: ActiveSection) => void
  applyUrlState: () => void
  openReferenceItem: (refId: string) => void
  clearHighlightedRef: () => void
  selectLesson: (lessonId: string, stepIndex?: number) => void
  setStepIndex: (index: number, totalSteps: number, lessonId: string, stepId: string) => void
  setIsPlaying: (playing: boolean) => void
  togglePlaying: () => void
  setPlaybackSpeed: (speed: 0.5 | 1 | 1.5 | 2) => void
  toggleAutoAdvance: () => void
  toggleSoundEnabled: () => void
  unlockPrep: () => void
  triggerReplay: () => void
  setSearchOpen: (open: boolean) => void
  setMobileLessonsOpen: (open: boolean) => void
  markStepComplete: (lessonId: string, stepId: string, totalSteps: number) => void
  recordQuizScore: (lessonId: string, score: number, total: number) => void
  signInDemoGoogle: (name: string, email: string) => void
  signOut: () => void
  resetProgress: () => void
}

const initialMeta = loadMeta()
const initialProgress = loadProgress()
const initialUrl = readUrlState()
const initialLessonId = initialUrl.lessonId ?? initialMeta.currentLessonId
const initialSection: ActiveSection = initialUrl.section ?? (initialUrl.lessonId ? 'lab' : 'lab')
const initialStepIndex =
  initialUrl.stepIndex ?? initialProgress[initialLessonId]?.lastStepIndex ?? 0

function applyThemeToDocument(theme: 'dark' | 'light') {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', theme === 'dark')
  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', theme === 'dark' ? '#191817' : '#FAF6F0')
  }
}

applyThemeToDocument(initialMeta.theme)

function extractMeta(state: LabStore): UserMeta {
  return {
    theme: state.theme,
    language: state.language,
    currentLessonId: state.currentLessonId,
    streakDays: state.streakDays,
    lastActiveDate: getTodayIso(),
    userName: state.userName,
    userEmail: state.userEmail,
    autoAdvance: state.autoAdvance,
    soundEnabled: state.soundEnabled,
  }
}

export const useLabStore = create<LabStore>((set, get) => ({
  theme: initialMeta.theme,
  language: initialMeta.language,
  activeSection: initialSection,
  currentLessonId: initialLessonId,
  currentStepIndex: initialStepIndex,
  isPlaying: true,
  playbackSpeed: 1,
  replayNonce: 0,
  autoAdvance: initialMeta.autoAdvance ?? false,
  soundEnabled: initialMeta.soundEnabled ?? true,
  prepUnlocked: (() => {
    try {
      return typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY_PREP_UNLOCKED) === '1'
    } catch {
      return false
    }
  })(),
  searchOpen: false,
  mobileLessonsOpen: false,
  highlightedRefId: null,
  streakDays: initialMeta.streakDays,
  userName: initialMeta.userName,
  userEmail: initialMeta.userEmail,
  progress: initialProgress,

  setTheme: (theme) => {
    applyThemeToDocument(theme)
    set({ theme })
    persistMeta(extractMeta(get()))
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark'
    get().setTheme(next)
  },

  setLanguage: (language) => {
    set({ language })
    persistMeta(extractMeta(get()))
  },

  setActiveSection: (activeSection) => {
    const state = get()
    set({
      activeSection,
      highlightedRefId: activeSection === 'reference' ? state.highlightedRefId : null,
    })
    syncUrlState(activeSection, state.currentLessonId, state.currentStepIndex)
  },

  applyUrlState: () => {
    const urlState = readUrlState()
    const current = get()
    const nextSection = urlState.section ?? 'lab'
    const nextLesson = urlState.lessonId ?? current.currentLessonId
    const nextStep =
      urlState.stepIndex ??
      current.progress[nextLesson]?.lastStepIndex ??
      0
    set({
      activeSection: nextSection,
      currentLessonId: nextLesson,
      currentStepIndex: nextStep,
      highlightedRefId: null,
    })
  },

  openReferenceItem: (refId) => {
    const state = get()
    set({ activeSection: 'reference', highlightedRefId: refId })
    syncUrlState('reference', state.currentLessonId, state.currentStepIndex)
  },

  clearHighlightedRef: () => set({ highlightedRefId: null }),

  selectLesson: (lessonId, stepIndex) => {
    const saved = get().progress[lessonId]
    const targetIndex =
      typeof stepIndex === 'number' ? stepIndex : (saved?.lastStepIndex ?? 0)
    set({
      currentLessonId: lessonId,
      currentStepIndex: targetIndex,
      isPlaying: true,
      mobileLessonsOpen: false,
      activeSection: 'lab',
      highlightedRefId: null,
    })
    persistMeta(extractMeta(get()))
    syncUrlState('lab', lessonId, targetIndex)
  },

  setStepIndex: (index, totalSteps, lessonId, stepId) => {
    const clamped = Math.max(0, Math.min(index, totalSteps - 1))
    const prevMap = get().progress
    const existing = prevMap[lessonId] ?? { completedStepIds: [], lastStepIndex: 0 }
    const completedSet = new Set(existing.completedStepIds)
    if (stepId) completedSet.add(stepId)
    const completedStepIds = Array.from(completedSet)
    const nextProgress: ProgressMap = {
      ...prevMap,
      [lessonId]: {
        ...existing,
        lastStepIndex: clamped,
        completedStepIds,
        completed:
          existing.completed || completedStepIds.length >= totalSteps,
        updatedAt: new Date().toISOString(),
      },
    }
    set({
      currentStepIndex: clamped,
      progress: nextProgress,
    })
    persistProgress(nextProgress)
    syncUrlState(get().activeSection, lessonId, clamped, true)
  },

  setIsPlaying: (isPlaying) => set({ isPlaying }),
  togglePlaying: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setPlaybackSpeed: (playbackSpeed) => set({ playbackSpeed }),
  toggleAutoAdvance: () => {
    set((s) => ({ autoAdvance: !s.autoAdvance }))
    persistMeta(extractMeta(get()))
  },
  toggleSoundEnabled: () => {
    set((s) => ({ soundEnabled: !s.soundEnabled }))
    persistMeta(extractMeta(get()))
  },
  unlockPrep: () => {
    try {
      localStorage.setItem(STORAGE_KEY_PREP_UNLOCKED, '1')
    } catch {
      // ignore storage errors
    }
    set({ prepUnlocked: true })
  },
  triggerReplay: () => set((s) => ({ replayNonce: s.replayNonce + 1, isPlaying: true })),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setMobileLessonsOpen: (mobileLessonsOpen) => set({ mobileLessonsOpen }),

  markStepComplete: (lessonId, stepId, totalSteps) => {
    const prevMap = get().progress
    const existing = prevMap[lessonId] ?? { completedStepIds: [], lastStepIndex: 0 }
    const completedSet = new Set(existing.completedStepIds)
    completedSet.add(stepId)
    const completedStepIds = Array.from(completedSet)
    const nextProgress: ProgressMap = {
      ...prevMap,
      [lessonId]: {
        ...existing,
        completedStepIds,
        completed: existing.completed || completedStepIds.length >= totalSteps,
        updatedAt: new Date().toISOString(),
      },
    }
    set({ progress: nextProgress })
    persistProgress(nextProgress)
  },

  recordQuizScore: (lessonId, score, total) => {
    const prevMap = get().progress
    const existing = prevMap[lessonId] ?? { completedStepIds: [], lastStepIndex: 6 }
    const nextProgress: ProgressMap = {
      ...prevMap,
      [lessonId]: {
        ...existing,
        quizScore: score,
        quizTotal: total,
        completed: true,
        updatedAt: new Date().toISOString(),
      },
    }
    set({ progress: nextProgress })
    persistProgress(nextProgress)
  },

  signInDemoGoogle: (name, email) => {
    set({ userName: name, userEmail: email })
    persistMeta(extractMeta(get()))
  },

  signOut: () => {
    set({ userName: null, userEmail: null })
    persistMeta(extractMeta(get()))
  },

  resetProgress: () => {
    set({ progress: {}, currentStepIndex: 0 })
    persistProgress({})
  },
}))
