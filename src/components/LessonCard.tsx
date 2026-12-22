import React from 'react'
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react'
import type { LanguageCode, LessonData } from '../types/lesson'

interface LessonCardProps {
  lesson: LessonData
  language: LanguageCode
  isCompleted: boolean
  isCurrent: boolean
  completedSteps: number
  onSelect: (lessonId: string) => void
}

export const LessonCard: React.FC<LessonCardProps> = ({
  lesson,
  language,
  isCompleted,
  isCurrent,
  completedSteps,
  onSelect,
}) => {
  const pct = Math.round((completedSteps / lesson.steps.length) * 100)

  return (
    <button
      type="button"
      onClick={() => onSelect(lesson.id)}
      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 cursor-pointer ${
        isCurrent
          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] orange-glow-soft'
          : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-border)]'
      }`}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-code text-[11px] font-bold text-[var(--accent-secondary)]">
            {lesson.dayLabel}
          </span>
          <div className="flex items-center gap-1.5">
            {isCompleted && <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />}
            <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)]">
              <Clock className="h-3 w-3" />
              {lesson.estimatedMinutes}m
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-display text-[15px] font-extrabold text-[var(--text-main)] group-hover:text-[var(--accent-secondary)] transition leading-snug">
            {lesson.topic}
          </h3>
          <div className="mt-1 inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono-code text-[10.5px] font-semibold text-[var(--accent-light)]">
            Example: {lesson.example}
          </div>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-[var(--text-main)]/80">
          “{lesson.hook[language]}”
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <div className="flex-1">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-main)]">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${isCompleted ? 100 : pct}%`,
                backgroundColor: isCompleted ? 'var(--signal-success)' : 'var(--accent-primary)',
              }}
            />
          </div>
        </div>
        <span className="inline-flex items-center gap-1 font-mono-code text-[11px] font-semibold text-[var(--accent-secondary)]">
          Open
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </button>
  )
}
