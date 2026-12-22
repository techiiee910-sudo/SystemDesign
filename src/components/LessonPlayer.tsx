import React, { useEffect } from 'react'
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
  const steps = lesson.steps
  const total = steps.length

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
    <div className="px-3 pb-3 pt-1">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 shadow-md flex flex-wrap items-center justify-between gap-3">
        {/* LEFT: Rounded orange icon + Lesson X of 30 · Y min + Title */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#63532B] bg-[#2C2617]">
            <FileText className="h-4.5 w-4.5 text-[var(--accent-light)]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
              <span>Lesson {lesson.day} of 30</span>
              <span>•</span>
              <Clock className="h-3.5 w-3.5" />
              <span>{lesson.estimatedMinutes} min</span>
            </div>
            <div className="truncate font-display text-sm font-bold text-[var(--text-main)]">
              {lesson.topic}
            </div>
          </div>
        </div>

        {/* CENTER: 7 Step Pills Matching Reference Screenshot */}
        <div className="flex flex-1 flex-wrap items-center justify-center gap-1.5 min-w-[260px]">
          {steps.map((s, idx) => {
            const isActive = idx === currentStepIndex
            const shortLabel = SHORT_PHASE_LABELS[s.phase] ?? s.phase
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onStepChange(idx)}
                className={`h-10 rounded-xl font-medium text-[13px] transition cursor-pointer flex items-center justify-center ${
                  isActive
                    ? 'bg-[#E7C86E] px-3.5 text-[#191817] font-semibold shadow-sm gap-2'
                    : 'min-w-[46px] flex-1 max-w-[66px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)]'
                }`}
                title={`Step ${s.stepNumber}: ${s.phase}`}
              >
                {isActive ? (
                  <>
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#191817]/18 text-xs font-bold text-[#191817]">
                      {s.stepNumber}
                    </span>
                    <span className="whitespace-nowrap">{shortLabel}</span>
                  </>
                ) : (
                  <span>{s.stepNumber}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* RIGHT: < Previous & Next > Buttons */}
        <div className="flex items-center gap-2 ml-auto sm:ml-0">
          <button
            type="button"
            disabled={currentStepIndex === 0}
            onClick={() => onStepChange(currentStepIndex - 1)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-[13px] font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            title="Previous step (Left Arrow)"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={currentStepIndex >= total - 1}
            onClick={() => onStepChange(currentStepIndex + 1)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#E7C86E] px-5 text-[13px] font-semibold text-[#191817] transition hover:bg-[#F2D682] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
            title="Next step (Right Arrow)"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
