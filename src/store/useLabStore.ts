import { create } from 'zustand'
import type { LanguageCode, ProgressMap } from '../types/lesson'

const STORAGE_KEY_PROGRESS = 'sdv_learning_progress_v1'
const STORAGE_KEY_META = 'sdv_user_meta_v1'

export type ActiveSection =
  | 'lab'
  | 'lessons'
  | 'playground'
  | 'exercises'
  | 'flashcards'
  | 'guides'
  | 'reference'
  | 'pricing'
  | 'faq'
  | 'about'

export interface UserMeta {
  theme: 'dark' | 'light'
  language: LanguageCode
  currentLessonId: string
  streakDays: number
  lastActiveDate: string
  userName: string | null
  userEmail: string | null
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
        theme: 'dark',
        language: 'tenglish',
        currentLessonId: 'day-01',
        streakDays: 1,
        lastActiveDate: today,
        userName: null,
        userEmail: null,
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
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      language: parsed.language === 'en' ? 'en' : 'tenglish',
      currentLessonId: parsed.currentLessonId ?? 'day-01',
      streakDays: streak,
      lastActiveDate: today,
      userName: parsed.userName ?? null,
      userEmail: parsed.userEmail ?? null,
    }
  } catch {
    return {
      theme: 'dark',
      language: 'tenglish',
      currentLessonId: 'day-01',
      streakDays: 1,
      lastActiveDate: today,
      userName: null,
      userEmail: null,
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
  openReferenceItem: (refId: string) => void
  clearHighlightedRef: () => void
  selectLesson: (lessonId: string, stepIndex?: number) => void
  setStepIndex: (index: number, totalSteps: number, lessonId: string, stepId: string) => void
  setIsPlaying: (playing: boolean) => void
  togglePlaying: () => void
  setPlaybackSpeed: (speed: 0.5 | 1 | 1.5 | 2) => void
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

if (typeof document !== 'undefined') {
  document.documentElement.classList.toggle('dark', initialMeta.theme === 'dark')
}

function extractMeta(state: LabStore): UserMeta {
  return {
    theme: state.theme,
    language: state.language,
    currentLessonId: state.currentLessonId,
    streakDays: state.streakDays,
    lastActiveDate: getTodayIso(),
    userName: state.userName,
    userEmail: state.userEmail,
  }
}

export const useLabStore = create<LabStore>((set, get) => ({
  theme: initialMeta.theme,
  language: initialMeta.language,
  activeSection: 'lab',
  currentLessonId: initialMeta.currentLessonId,
  currentStepIndex: initialProgress[initialMeta.currentLessonId]?.lastStepIndex ?? 0,
  isPlaying: true,
  playbackSpeed: 1,
  replayNonce: 0,
  searchOpen: false,
  mobileLessonsOpen: false,
  highlightedRefId: null,
  streakDays: initialMeta.streakDays,
  userName: initialMeta.userName,
  userEmail: initialMeta.userEmail,
  progress: initialProgress,

  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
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
    set({ activeSection, highlightedRefId: activeSection === 'reference' ? get().highlightedRefId : null })
  },

  openReferenceItem: (refId) => {
    set({ activeSection: 'reference', highlightedRefId: refId })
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
  },

  setIsPlaying: (isPlaying) => set({ isPlaying }),
  togglePlaying: () => set((s) => ({ isPlaying: !s.isPlaying })),
  setPlaybackSpeed: (playbackSpeed) => set({ playbackSpeed }),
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
