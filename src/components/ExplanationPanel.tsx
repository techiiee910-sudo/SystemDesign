import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BookMarked,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Target,
} from 'lucide-react'
import { getInterviewCheatSheet } from '../data/studyExtras'
import type { LanguageCode, LessonData, LessonStep } from '../types/lesson'
import { QuizComponent } from './QuizComponent'

interface ExplanationPanelProps {
  lesson: LessonData
  step: LessonStep
  currentStepIndex?: number
  totalSteps: number
  language: LanguageCode
  onStepChange?: (index: number) => void
  onNextLesson?: () => void
  nextLessonTopic?: string
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  lesson,
  step,
  currentStepIndex = step.stepNumber - 1,
  totalSteps,
  language,
  onStepChange,
  onNextLesson,
  nextLessonTopic,
}) => {
  const isSummaryQuiz = step.phase === 'SUMMARY + QUIZ'
  const [outcomesOpenMobile, setOutcomesOpenMobile] = useState(false)
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false)
  const cheatSheet = getInterviewCheatSheet(lesson)

  const rawOutcomes: string[] = [
    ...step.whatToUnderstand[language],
    ...(lesson.steps[2]?.whatToUnderstand[language] ?? []),
    ...(lesson.steps[3]?.whatToUnderstand[language] ?? []),
    ...(lesson.steps[5]?.whatToUnderstand[language] ?? []),
    `Real-world trade-offs in ${lesson.example}`,
  ]
  const outcomes = Array.from(new Set(rawOutcomes)).slice(0, 5)
  while (outcomes.length < 5) {
    outcomes.push(`How ${lesson.topic} behaves under scale & failure`)
  }
  const learnedCount = Math.min(Math.max(step.stepNumber, 1), 5)

  return (
    <div className="flex w-full lg:w-[340px] xl:w-[380px] 2xl:w-[410px] shrink-0 flex-col gap-3 px-2.5 py-2 sm:px-3 lg:py-2.5 lg:pr-3 lg:pl-0 lg:h-full lg:overflow-y-auto">
      {/* CARD 1 – STEP EXPLANATION */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${lesson.id}-${step.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5 sm:p-4 space-y-3 shadow-sm"
        >
          {/* Top Row: Step X of 7 + Phase-Tinted Concept Badge */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold text-[var(--text-secondary)]">
              Step {step.stepNumber} of {totalSteps}
            </span>
            {(() => {
              const p = step.phase
              const badgeCls =
                p === 'FAILURE SCENARIO'
                  ? 'border-[#E16C66]/45 bg-[var(--signal-error-bg)] text-[var(--signal-error)]'
                  : p === 'SUMMARY + QUIZ'
                  ? 'border-[#65B995]/45 bg-[var(--signal-success-bg)] text-[var(--signal-success)]'
                  : p === 'INTERNAL WORKING' || p === 'DEEPER WORKING'
                  ? 'border-[#AD8DF0]/45 bg-[var(--signal-async-bg)] text-[var(--signal-async)]'
                  : p === 'BASIC ARCHITECTURE'
                  ? 'border-[#4EC0B6]/45 bg-[var(--signal-response-bg)] text-[var(--signal-response)]'
                  : 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]'
              const dotCls =
                p === 'FAILURE SCENARIO'
                  ? 'bg-[var(--signal-error)]'
                  : p === 'SUMMARY + QUIZ'
                  ? 'bg-[var(--signal-success)]'
                  : p === 'INTERNAL WORKING' || p === 'DEEPER WORKING'
                  ? 'bg-[var(--signal-async)]'
                  : p === 'BASIC ARCHITECTURE'
                  ? 'bg-[var(--signal-response)]'
                  : 'bg-[var(--accent-light)]'
              return (
                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badgeCls}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${dotCls}`} />
                  <span>{p === 'HOOK' ? 'Concept' : p}</span>
                </span>
              )
            })()}
          </div>

          {/* Heading */}
          <h3 className="font-display text-[17px] sm:text-[18px] font-extrabold tracking-tight text-[var(--text-main)] leading-snug pb-2 border-b border-[var(--border-subtle)]/75">
            {step.title[language]}
          </h3>

          {/* Full Step Explanation Paragraphs */}
          <div className="space-y-2.5">
            {step.explanation[language].map((para, idx) => (
              <p key={idx} className="text-[13.5px] leading-[1.68] text-[var(--text-main)]/92">
                {para}
              </p>
            ))}
          </div>

          {/* Highlighted Insight Box (Calm Teal contrast against yellow actions) */}
          <div className="rounded-lg border border-[#4EC0B6]/40 border-l-[3px] border-l-[var(--signal-response)] bg-[var(--signal-response-bg)] p-3 flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-response)]" />
            <p className="text-[13px] leading-relaxed text-[var(--text-main)]/95">
              <strong className="font-bold text-[var(--signal-response)] uppercase font-mono-code text-[11px] tracking-wider mr-1">Key Insight:</strong>
              {step.insight.text[language]}
            </p>
          </div>

          {/* Key Terms (when defined for this step) */}
          {step.terminology && step.terminology.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--signal-async)]">
                <BookMarked className="h-3 w-3 text-[var(--signal-async)]" />
                <span>Key Terminology</span>
              </div>
              {step.terminology.map((t) => (
                <div
                  key={t.term}
                  className="rounded-lg border border-[var(--border-subtle)] border-l-[3px] border-l-[var(--signal-async)] bg-[var(--bg-card)] px-3 py-2 text-xs leading-relaxed"
                >
                  <span className="font-mono-code font-bold text-[var(--signal-async)]">
                    {t.term}:{' '}
                  </span>
                  <span className="text-[var(--text-main)]/85">{t.definition[language]}</span>
                </div>
              ))}
            </div>
          )}

          {/* Interview Cheat Sheet & Back-of-the-Envelope Numbers (Auto-open on Step 7, collapsible on earlier steps) */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden">
            <button
              type="button"
              onClick={() => setCheatSheetOpen((v) => !v)}
              className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--signal-response)]">
                <Briefcase className="h-3.5 w-3.5" />
                <span>Interview Quick Sheet</span>
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[var(--text-muted)] transition-transform ${
                  isSummaryQuiz || cheatSheetOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {(isSummaryQuiz || cheatSheetOpen) && (
              <div className="border-t border-[var(--border-subtle)] px-3 py-2.5 space-y-2 text-xs">
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[var(--signal-success)]">
                    When to use:{' '}
                  </span>
                  <span className="text-[var(--text-main)]/90">{cheatSheet.whenToUse[language]}</span>
                </div>
                <div>
                  <span className="font-mono-code text-[10px] font-bold uppercase text-[var(--signal-error)]">
                    When NOT to use:{' '}
                  </span>
                  <span className="text-[var(--text-secondary)]">{cheatSheet.whenNotToUse[language]}</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {cheatSheet.numbers.map((num) => (
                    <span
                      key={num}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--accent-light)]"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Step 7 Interactive Quiz */}
          {isSummaryQuiz && (
            <QuizComponent
              key={lesson.id}
              lessonId={lesson.id}
              questions={lesson.quiz}
              language={language}
              onNextLesson={onNextLesson}
              nextLessonTopic={nextLessonTopic}
            />
          )}

          {/* Mobile Quick Footer Prev / Next inside Explanation Card */}
          {onStepChange && (
            <div className="flex lg:hidden items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <button
                type="button"
                disabled={currentStepIndex <= 0}
                onClick={() => onStepChange(currentStepIndex - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev Step</span>
              </button>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                {currentStepIndex + 1} / {totalSteps}
              </span>
              <button
                type="button"
                disabled={currentStepIndex >= totalSteps - 1}
                onClick={() => onStepChange(currentStepIndex + 1)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#E7C86E] px-3.5 py-1.5 text-xs font-semibold text-[#191817] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Next Step</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* CARD 2 – YOU'LL LEARN (Collapsible on mobile to avoid scroll clutter, always expanded on desktop) */}
      <div className="rounded-xl border border-[var(--border-subtle)] border-t-2 border-t-[var(--signal-success)]/65 bg-[var(--bg-panel)] p-3.5 sm:p-4 shadow-xs">
        <button
          type="button"
          onClick={() => setOutcomesOpenMobile((v) => !v)}
          className="flex w-full items-center justify-between gap-2 text-left lg:pointer-events-none cursor-pointer lg:cursor-default"
        >
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[var(--signal-success)]" />
            <h4 className="font-display text-[14px] font-extrabold text-[var(--text-main)]">
              You'll learn
            </h4>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono-code text-xs font-semibold text-[var(--signal-success)]">
              {learnedCount}/5
            </span>
            <ChevronDown
              className={`h-4 w-4 lg:hidden text-[var(--text-muted)] transition-transform ${
                outcomesOpenMobile ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>

        <ul className={`${outcomesOpenMobile ? 'block' : 'hidden'} lg:block space-y-2 mt-2.5`}>
          {outcomes.map((item, idx) => {
            const done = idx < learnedCount
            return (
              <li key={idx} className="flex items-start gap-2 text-[13px]">
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    done
                      ? 'border-[var(--signal-success)] bg-[var(--signal-success)] text-[#191817]'
                      : 'border-[var(--border-strong)] bg-transparent'
                  }`}
                >
                  {done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
                <span
                  className={
                    done
                      ? 'text-[var(--text-main)] font-medium leading-snug'
                      : 'text-[var(--text-secondary)] leading-snug'
                  }
                >
                  {item}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
