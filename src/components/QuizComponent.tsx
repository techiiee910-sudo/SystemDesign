import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Award, CheckCircle2, HelpCircle, Share2, Sparkles, XCircle } from 'lucide-react'
import type { LanguageCode, QuizQuestion } from '../types/lesson'
import { useLabStore } from '../store/useLabStore'
import { playTone } from '../utils/soundFx'

interface QuizComponentProps {
  lessonId: string
  questions: QuizQuestion[]
  language: LanguageCode
  onNextLesson?: () => void
  nextLessonTopic?: string
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  lessonId,
  questions,
  language,
  onNextLesson,
  nextLessonTopic,
}) => {
  const { recordQuizScore, progress, soundEnabled } = useLabStore()
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [copiedBadge, setCopiedBadge] = useState(false)

  const savedScore = progress[lessonId]?.quizScore
  const allAnswered = questions.every((q) => typeof answers[q.id] === 'number')

  const score = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  )

  const handleSubmit = () => {
    setSubmitted(true)
    recordQuizScore(lessonId, score, questions.length)
    playTone(score >= Math.ceil(questions.length / 2) ? 'success' : 'alert', soundEnabled)
  }

  const handleRetry = () => {
    setAnswers({})
    setSubmitted(false)
  }

  return (
    <div className="mt-4 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-secondary)] p-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[var(--accent-primary)]" />
          <h4 className="font-display text-[15px] font-bold text-[var(--text-main)]">
            Knowledge Check ({questions.length} Questions)
          </h4>
        </div>
        {typeof savedScore === 'number' && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--signal-success-bg)] px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[var(--signal-success)]">
            <Award className="h-3.5 w-3.5" />
            Best: {savedScore}/{questions.length}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id]
          return (
            <div
              key={q.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 space-y-2.5"
            >
              <div className="text-[13.5px] font-semibold text-[var(--text-main)] leading-snug">
                <span className="font-mono-code text-[var(--accent-secondary)] mr-1.5">
                  Q{qIdx + 1}.
                </span>
                {q.question[language]}
              </div>

              <div className="space-y-2">
                {q.options[language].map((opt, optIdx) => {
                  const isPicked = picked === optIdx
                  const isCorrect = optIdx === q.correctIndex

                  let btnClass =
                    'border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-main)]/85 hover:border-[var(--accent-primary)]'
                  if (submitted) {
                    if (isCorrect) {
                      btnClass =
                        'border-[#65B995]/60 bg-[var(--signal-success-bg)] text-[var(--text-main)]'
                    } else if (isPicked && !isCorrect) {
                      btnClass =
                        'border-[#E16C66]/60 bg-[var(--signal-error-bg)] text-[var(--text-main)]'
                    }
                  } else if (isPicked) {
                    btnClass =
                      'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-main)]'
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-[13px] transition cursor-pointer disabled:cursor-default ${btnClass}`}
                    >
                      <span>{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--signal-success)]" />
                      )}
                      {submitted && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0 text-[var(--signal-error)]" />
                      )}
                    </button>
                  )
                })}
              </div>

              {submitted && (
                <div className="rounded-lg bg-[var(--bg-secondary)] px-3 py-2 text-xs leading-relaxed text-[var(--text-main)]/85">
                  {q.explanation[language]}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex flex-col gap-2.5 pt-1">
        {!submitted ? (
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleSubmit}
            className="w-full rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-[13px] font-semibold text-[#191817] transition hover:bg-[var(--accent-primary-hover)] disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Submit Answers
          </button>
        ) : (
          <>
            {score === questions.length && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#65B995]/55 bg-[var(--signal-success-bg)] px-3 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-[var(--signal-success)]" />
                  <div>
                    <div className="font-display text-xs font-bold text-[var(--text-main)]">
                      Perfect {score}/{questions.length}! Lesson Mastered
                    </div>
                    <div className="font-mono-code text-[10px] text-[var(--signal-success)]">
                      Milestone unlocked & saved
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(
                      `I just scored ${score}/${questions.length} on ${lessonId.toUpperCase()} in System Design Visualized!`
                    )
                    setCopiedBadge(true)
                    setTimeout(() => setCopiedBadge(false), 1800)
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-[#65B995]/45 bg-[var(--bg-card)] px-2 py-1 font-mono-code text-[10px] font-semibold text-[var(--signal-success)] cursor-pointer"
                >
                  <Share2 className="h-3 w-3" />
                  <span>{copiedBadge ? 'Copied ✓' : 'Share'}</span>
                </button>
              </motion.div>
            )}

            <div className="flex w-full items-center justify-between gap-3">
              <div className="font-mono-code text-[13px] font-bold text-[var(--text-main)]">
                Score: {score} / {questions.length}{' '}
                {score === questions.length ? '🎉 Mastered!' : '— Keep going!'}
              </div>
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-lg border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                Retry
              </button>
            </div>
            {onNextLesson && nextLessonTopic && (
              <button
                type="button"
                onClick={onNextLesson}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] transition cursor-pointer"
              >
                <span>Next Lesson: {nextLessonTopic}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
