import React from 'react'
import { Award, CheckCircle2, Flame, Play, RotateCcw } from 'lucide-react'
import { ALL_LESSONS, getLessonById } from '../data/lessons'
import { useLabStore } from '../store/useLabStore'

interface ProgressTrackerProps {
  onResume: () => void
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ onResume }) => {
  const { currentLessonId, progress, streakDays, resetProgress } = useLabStore()

  const completedLessons = ALL_LESSONS.filter((l) => progress[l.id]?.completed).length
  const totalPct = Math.round((completedLessons / ALL_LESSONS.length) * 100)

  const totalStepsCompleted = Object.values(progress).reduce(
    (sum, p) => sum + (p.completedStepIds?.length ?? 0),
    0
  )

  const quizEntries = Object.values(progress).filter((p) => typeof p.quizScore === 'number')
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((s, p) => s + (p.quizScore ?? 0) / (p.quizTotal || 3), 0) /
            quizEntries.length) *
            100
        )
      : 0

  const currentLesson = getLessonById(currentLessonId)
  const currentStepIdx = progress[currentLessonId]?.lastStepIndex ?? 0

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 flex-1">
          <div className="space-y-1">
            <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
              Course Completion
            </div>
            <div className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-main)]">
              <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />
              <span>
                {completedLessons}/30 ({totalPct}%)
              </span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
              Steps Explored
            </div>
            <div className="font-display text-lg font-bold text-[var(--text-main)]">
              {totalStepsCompleted} <span className="text-xs font-normal text-[var(--text-secondary)]">/ 210</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
              Quiz Accuracy
            </div>
            <div className="flex items-center gap-1.5 font-display text-lg font-bold text-[var(--text-main)]">
              <Award className="h-4 w-4 text-[var(--accent-secondary)]" />
              <span>{quizEntries.length > 0 ? `${avgQuizPct}%` : '—'}</span>
            </div>
          </div>

          <div className="space-y-1">
            <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)]">
              Daily Streak
            </div>
            <div className="flex items-center gap-1.5 font-display text-lg font-bold text-[var(--accent-secondary)]">
              <Flame className="h-4 w-4 text-[var(--accent-primary)]" />
              <span>{streakDays} Day{streakDays === 1 ? '' : 's'}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] transition cursor-pointer"
          >
            <Play className="h-3.5 w-3.5" />
            <span>
              Resume {currentLesson.dayLabel} (Step {currentStepIdx + 1})
            </span>
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--signal-error)] hover:text-[var(--signal-error)] transition cursor-pointer"
            title="Reset saved learning progress"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
