import React from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookMarked, Check, Sparkles, Target } from 'lucide-react'
import type { LanguageCode, LessonData, LessonStep } from '../types/lesson'
import { QuizComponent } from './QuizComponent'

interface ExplanationPanelProps {
  lesson: LessonData
  step: LessonStep
  totalSteps: number
  language: LanguageCode
  onNextLesson?: () => void
  nextLessonTopic?: string
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  lesson,
  step,
  totalSteps,
  language,
  onNextLesson,
  nextLessonTopic,
}) => {
  const isSummaryQuiz = step.phase === 'SUMMARY + QUIZ'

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
    <div className="flex w-full lg:w-[325px] xl:w-[355px] shrink-0 flex-col gap-3 p-3 lg:py-3 lg:pr-3 lg:pl-0 overflow-y-auto">
      {/* CARD 1 – STEP EXPLANATION */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${lesson.id}-${step.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 space-y-3 shadow-sm"
        >
          {/* Top Row: Step X of 7 + Concept badge */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-code text-xs font-semibold text-[var(--text-secondary)]">
              Step {step.stepNumber} of {totalSteps}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[#292315] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-light)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-light)]" />
              <span>{step.phase === 'HOOK' ? 'Concept' : step.phase}</span>
            </span>
          </div>

          {/* Heading */}
          <h3 className="font-display text-[17px] font-bold text-[var(--text-main)] leading-snug">
            {step.title[language]}
          </h3>

          {/* Full Step Explanation Paragraphs */}
          <div className="space-y-2">
            {step.explanation[language].map((para, idx) => (
              <p key={idx} className="text-[13.5px] leading-[1.6] text-[var(--text-main)]/90">
                {para}
              </p>
            ))}
          </div>

          {/* Highlighted Insight Box */}
          <div className="rounded-lg border border-[#63532B] bg-[#262115] p-3 flex items-start gap-2.5">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-light)]" />
            <p className="text-[13px] leading-relaxed text-[var(--text-main)]/90">
              <strong className="font-semibold text-[var(--text-main)]">Insight. </strong>
              {step.insight.text[language]}
            </p>
          </div>

          {/* Key Terms (when defined for this step) */}
          {step.terminology && step.terminology.length > 0 && (
            <div className="space-y-1.5 pt-0.5">
              <div className="flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <BookMarked className="h-3 w-3 text-[var(--accent-light)]" />
                <span>Key Term</span>
              </div>
              {step.terminology.map((t) => (
                <div
                  key={t.term}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs"
                >
                  <span className="font-mono-code font-bold text-[var(--accent-light)]">
                    {t.term}:{' '}
                  </span>
                  <span className="text-[var(--text-secondary)]">{t.definition[language]}</span>
                </div>
              ))}
            </div>
          )}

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
        </motion.div>
      </AnimatePresence>

      {/* CARD 2 – YOU'LL LEARN */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[var(--accent-light)]" />
            <h4 className="font-display text-[13.5px] font-bold text-[var(--text-main)]">
              You'll learn
            </h4>
          </div>
          <span className="font-mono-code text-xs font-semibold text-[var(--text-secondary)]">
            {learnedCount}/5
          </span>
        </div>

        <ul className="space-y-2">
          {outcomes.map((item, idx) => {
            const done = idx < learnedCount
            return (
              <li key={idx} className="flex items-start gap-2 text-[13px]">
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    done
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[#191817]'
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
