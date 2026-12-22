import React, { useEffect } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
} from 'lucide-react'
import type { LessonData } from '../types/lesson'

interface LessonPlayerProps {
  lesson: LessonData
  currentStepIndex: number
  onStepChange: (index: number) => void
  onTogglePlay: () => void
  onReplay: () => void
}

const SHORT_PHASE_LABELS: Record<string, string> = {
  HOOK: 'Concept Hook',
  'REAL-WORLD PROBLEM': 'The Problem',
  'BASIC ARCHITECTURE': 'Architecture',
  'INTERNAL WORKING': 'Request Flow',
  'DEEPER WORKING': 'Deep Dive',
  'FAILURE SCENARIO': 'Failure Case',
  'SUMMARY + QUIZ': 'Summary & Quiz',
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({
  lesson,
  currentStepIndex,
  onStepChange,
  onTogglePlay,
  onReplay,
}) => {
  const prefersReduced = useReducedMotion() ?? false
  const steps = lesson.steps
  const total = steps.length
  const springTransition = prefersReduced
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 430, damping: 33, mass: 0.85 }

  // Keyboard shortcuts: Right Arrow, Left Arrow, Space, R
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (currentStepIndex < total - 1) onStepChange(currentStepIndex + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (currentStepIndex > 0) onStepChange(currentStepIndex - 1)
      } else if (e.code === 'Space') {
        e.preventDefault()
        onTogglePlay()
      } else if (e.key === 'r' || e.key === 'R') {
        if (!e.metaKey && !e.ctrlKey) {
          e.preventDefault()
          onReplay()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentStepIndex, total, onStepChange, onTogglePlay, onReplay])

  return (
    <div className="px-2.5 sm:px-3 pb-2.5 sm:pb-3 pt-1">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2.5 sm:px-3.5 shadow-md flex flex-col md:flex-row md:flex-wrap md:items-center md:justify-between gap-2.5 md:gap-3">
        {/* TOP ROW ON MOBILE / LEFT ON DESKTOP: Lesson badge + Title + Mobile Prev/Next */}
        <div className="flex items-center justify-between gap-2.5 min-w-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] dark:border-[#63532B] dark:bg-[#2C2617]">
              <FileText className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-[var(--accent-light)]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)]">
                <span>Lesson {lesson.day} of 30</span>
                <span>•</span>
                <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>{lesson.estimatedMinutes} min</span>
              </div>
              <div className="truncate font-display text-[13px] sm:text-sm font-bold text-[var(--text-main)]">
                {lesson.topic}
              </div>
            </div>
          </div>

          {/* Mobile Prev / Next buttons right in top row */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <button
              type="button"
              disabled={currentStepIndex === 0}
              onClick={() => onStepChange(currentStepIndex - 1)}
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-2.5 text-xs font-semibold text-[var(--text-main)] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Previous step"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              disabled={currentStepIndex >= total - 1}
              onClick={() => onStepChange(currentStepIndex + 1)}
              className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#E7C86E] px-3 text-xs font-semibold text-[#191817] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
              aria-label="Next step"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* MOBILE SYMMETRICAL 7-COLUMN STEP BAR WITH SLIDING HIGHLIGHT */}
        <LayoutGroup id={`steps-mobile-${lesson.id}`}>
          <div className="grid grid-cols-7 gap-1 md:hidden">
            {steps.map((s, idx) => {
              const isActive = idx === currentStepIndex
              return (
                <motion.button
                  key={s.id}
                  type="button"
                  whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                  onClick={() => onStepChange(idx)}
                  className={`relative h-9 rounded-lg font-mono-code text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center ${
                    isActive
                      ? 'text-[#191817]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
                  }`}
                  title={`Step ${s.stepNumber}: ${SHORT_PHASE_LABELS[s.phase] ?? s.phase}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-step-pill"
                      transition={springTransition}
                      className="absolute inset-0 rounded-lg bg-[#E7C86E] shadow-sm ring-1 ring-[#F6E39C]/55"
                    />
                  )}
                  <span className="relative z-10">{s.stepNumber}</span>
                </motion.button>
              )
            })}
          </div>
        </LayoutGroup>

        {/* DESKTOP CENTER: Smooth Layout-Animated 7 Step Pills */}
        <LayoutGroup id={`steps-desktop-${lesson.id}`}>
          <div className="hidden md:flex flex-1 flex-wrap items-center justify-center gap-1.5 min-w-[260px]">
            {steps.map((s, idx) => {
              const isActive = idx === currentStepIndex
              const shortLabel = SHORT_PHASE_LABELS[s.phase] ?? s.phase
              return (
                <motion.button
                  key={s.id}
                  layout
                  transition={springTransition}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  type="button"
                  onClick={() => onStepChange(idx)}
                  className={`relative h-10 rounded-xl font-medium text-[13px] cursor-pointer flex items-center justify-center overflow-hidden ${
                    isActive
                      ? 'px-3.5 text-[#191817] font-semibold gap-2'
                      : 'min-w-[46px] flex-1 max-w-[66px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)]'
                  }`}
                  title={`Step ${s.stepNumber}: ${s.phase}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="desktop-step-pill"
                      transition={springTransition}
                      className="absolute inset-0 rounded-xl bg-[#E7C86E] shadow-sm"
                    />
                  )}
                  <AnimatePresence mode="popLayout" initial={false}>
                    {isActive ? (
                      <motion.span
                        key="active"
                        initial={prefersReduced ? false : { opacity: 0, x: 6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, x: -6 }}
                        transition={{ duration: prefersReduced ? 0 : 0.16 }}
                        className="relative z-10 flex items-center gap-2"
                      >
                        <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#191817]/18 text-xs font-bold text-[#191817]">
                          {s.stepNumber}
                        </span>
                        <span className="whitespace-nowrap">{shortLabel}</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={prefersReduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0 }}
                        transition={{ duration: prefersReduced ? 0 : 0.12 }}
                        className="relative z-10"
                      >
                        {s.stepNumber}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              )
            })}
          </div>
        </LayoutGroup>

        {/* DESKTOP RIGHT: < Previous & Next > Buttons */}
        <div className="hidden md:flex items-center gap-2 ml-auto sm:ml-0">
          <motion.button
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            type="button"
            disabled={currentStepIndex === 0}
            onClick={() => onStepChange(currentStepIndex - 1)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 text-[13px] font-semibold text-[var(--text-main)] transition-colors hover:border-[var(--accent-primary)] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            title="Previous step (Left Arrow)"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </motion.button>

          <motion.button
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            type="button"
            disabled={currentStepIndex >= total - 1}
            onClick={() => onStepChange(currentStepIndex + 1)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#E7C86E] px-5 text-[13px] font-semibold text-[#191817] transition-colors hover:bg-[#F2D682] disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            title="Next step (Right Arrow)"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
