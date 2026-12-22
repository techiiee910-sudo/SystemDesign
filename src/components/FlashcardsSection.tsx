import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  RotateCcw,
  Send,
  Shuffle,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react'
import { ALL_LESSONS } from '../data/lessons'
import { REFERENCE_LIBRARY } from '../data/reference'
import { useLabStore } from '../store/useLabStore'
import type { LocalizedString } from '../types/lesson'

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'to', 'of', 'in', 'for', 'on', 'and', 'or', 'by', 'with',
  'from', 'that', 'this', 'it', 'as', 'at', 'be', 'can', 'use', 'used', 'using', 'into',
  'ki', 'lo', 'ni', 'oka', 'ante', 'ayithe', 'mariyu', 'kosam', 'valla', 'nunchi', 'ga',
  'tho', 'chese', 'avtundi', 'vadataru', 'chestundi', 'untundi', 'ila', 'ela', 'emi', 'em',
])

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function getKeyTokens(norm: string): string[] {
  return norm
    .split(' ')
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w))
}

function verifyTypedAnswer(typedRaw: string, answer: LocalizedString): boolean {
  const typed = normalizeAnswer(typedRaw)
  if (!typed) return false

  const candidates = [normalizeAnswer(answer.en), normalizeAnswer(answer.tenglish)].filter(Boolean)
  const typedTokens = getKeyTokens(typed)

  for (const expected of candidates) {
    if (typed === expected) return true
    if (typed.length >= 3 && (expected.includes(typed) || typed.includes(expected))) {
      return true
    }

    const expTokens = getKeyTokens(expected)
    if (expTokens.length === 0 || typedTokens.length === 0) continue

    const matchedCount = typedTokens.filter((tt) =>
      expTokens.some((et) => {
        if (et === tt) return true
        if (tt.length >= 4 && et.length >= 4) {
          const stemLen = Math.min(4, tt.length, et.length)
          return et.startsWith(tt.slice(0, stemLen)) || tt.startsWith(et.slice(0, stemLen))
        }
        return false
      })
    ).length

    if (expTokens.length <= 3 && matchedCount >= 1) return true
    if (matchedCount >= Math.max(1, Math.ceil(expTokens.length * 0.45))) return true
  }

  return false
}

interface StudyFlashcard {
  id: string
  kind: 'Quiz Question' | 'Key Term'
  lessonId: string
  lessonTag: string
  prompt: LocalizedString
  answer: LocalizedString
  detail: LocalizedString
  isWeakPriority: boolean
}

type DeckFilter = 'all' | 'weak' | 'terms'

export const FlashcardsSection: React.FC = () => {
  const { language, progress, selectLesson } = useLabStore()
  const [filter, setFilter] = useState<DeckFilter>('all')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [shuffleNonce, setShuffleNonce] = useState(0)
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>({})
  const [typedAnswer, setTypedAnswer] = useState('')
  const [verifyStatus, setVerifyStatus] = useState<'correct' | 'wrong' | null>(null)

  const fullDeck = useMemo<StudyFlashcard[]>(() => {
    const list: StudyFlashcard[] = []

    for (const lesson of ALL_LESSONS) {
      const p = progress[lesson.id]
      const isWeak =
        !p?.completed ||
        (typeof p.quizScore === 'number' && p.quizScore < (p.quizTotal || 3))

      for (const q of lesson.quiz) {
        list.push({
          id: `quiz-${lesson.id}-${q.id}`,
          kind: 'Quiz Question',
          lessonId: lesson.id,
          lessonTag: `${lesson.dayLabel} · ${lesson.topic}`,
          prompt: q.question,
          answer: {
            tenglish: q.options.tenglish[q.correctIndex],
            en: q.options.en[q.correctIndex],
          },
          detail: q.explanation,
          isWeakPriority: isWeak,
        })
      }

      for (const step of lesson.steps) {
        for (const term of step.terminology ?? []) {
          list.push({
            id: `term-${lesson.id}-${step.id}-${term.term}`,
            kind: 'Key Term',
            lessonId: lesson.id,
            lessonTag: `${lesson.dayLabel} · ${lesson.topic}`,
            prompt: {
              tenglish: `What is "${term.term}"?`,
              en: `Define "${term.term}"`,
            },
            answer: term.definition,
            detail: step.insight.text,
            isWeakPriority: isWeak,
          })
        }
      }
    }

    for (const ref of REFERENCE_LIBRARY) {
      list.push({
        id: `ref-${ref.id}`,
        kind: 'Key Term',
        lessonId: ref.relatedLessonIds[0] ?? 'day-01',
        lessonTag: `${ref.category} · Reference`,
        prompt: {
          tenglish: `${ref.name} ekkada & enduku vadataru?`,
          en: `When and why do engineers use ${ref.name}?`,
        },
        answer: ref.summary,
        detail: {
          tenglish: `Used in: ${ref.whereUsed.join(', ')}`,
          en: `Used in: ${ref.whereUsed.join(', ')}`,
        },
        isWeakPriority: true,
      })
    }

    return list
  }, [progress])

  const activeDeck = useMemo(() => {
    const filtered = fullDeck.filter((c) => {
      if (filter === 'weak') return c.isWeakPriority && !masteredIds[c.id]
      if (filter === 'terms') return c.kind === 'Key Term'
      return true
    })
    const base = filtered.length > 0 ? filtered : fullDeck
    if (shuffleNonce === 0) return base
    const copy = [...base]
    // Deterministic Fisher-Yates seeded by shuffleNonce for snappy re-shuffling
    let seed = shuffleNonce * 9301 + 49297
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280
      const j = seed % (i + 1)
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }, [fullDeck, filter, masteredIds, shuffleNonce])

  const safeIdx = Math.min(cardIndex, Math.max(0, activeDeck.length - 1))
  const card = activeDeck[safeIdx]
  const masteredCount = Object.values(masteredIds).filter(Boolean).length

  const goCard = useCallback(
    (nextIdx: number) => {
      setFlipped(false)
      setTypedAnswer('')
      setVerifyStatus(null)
      setCardIndex((nextIdx + activeDeck.length) % Math.max(1, activeDeck.length))
    },
    [activeDeck.length]
  )

  const handleVerifyAnswer = (e: React.FormEvent) => {
    e.preventDefault()
    if (!card || !typedAnswer.trim()) return
    const isCorrect = verifyTypedAnswer(typedAnswer, card.answer)
    setVerifyStatus(isCorrect ? 'correct' : 'wrong')
    setFlipped(true)
    if (isCorrect) {
      setMasteredIds((prev) => ({ ...prev, [card.id]: true }))
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return
      if (e.code === 'Space') {
        e.preventDefault()
        setFlipped((f) => !f)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goCard(safeIdx + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goCard(safeIdx - 1)
      } else if ((e.key === 'g' || e.key === 'G') && card) {
        e.preventDefault()
        setMasteredIds((prev) => ({ ...prev, [card.id]: true }))
        goCard(safeIdx + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [safeIdx, card, goCard])

  const deckPct = activeDeck.length > 0 ? Math.round(((safeIdx + 1) / activeDeck.length) * 100) : 0

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 py-6 sm:px-6 lg:px-8 sm:py-9 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-light)]">
            <Zap className="h-3.5 w-3.5" />
            QUICK INTERVIEW REVISION
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
            2-Minute System Design Flashcards
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
            Revise {fullDeck.length} interview questions & key terms across all 30 lessons in English or Tenglish.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#65B995]/45 bg-[var(--signal-success-bg)] px-3 py-1.5 font-mono-code text-xs font-bold text-[var(--signal-success)]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {masteredCount} Mastered This Session
          </span>
          <button
            type="button"
            onClick={() => {
              setShuffleNonce((n) => n + 1)
              setCardIndex(0)
              setFlipped(false)
              setTypedAnswer('')
              setVerifyStatus(null)
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] transition cursor-pointer"
          >
            <Shuffle className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            <span>Shuffle Deck</span>
          </button>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ['all', `All Cards (${fullDeck.length})`],
            ['weak', 'Weak / Unfinished Lessons'],
            ['terms', 'Key Terms & Architecture'],
          ] as [DeckFilter, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setFilter(id)
              setCardIndex(0)
              setFlipped(false)
              setTypedAnswer('')
              setVerifyStatus(null)
            }}
            className={`rounded-xl px-3.5 py-1.5 font-mono-code text-xs font-semibold transition cursor-pointer ${
              filter === id
                ? 'bg-[var(--accent-primary)] text-[#191817]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Interactive Flip Card */}
      {card && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 sm:p-7 space-y-5 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10.5px] font-bold ${
                  card.kind === 'Quiz Question'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-light)]'
                    : 'border-[#AD8DF0]/45 bg-[var(--signal-async-bg)] text-[var(--signal-async)]'
                }`}
              >
                {card.kind}
              </span>
              <span className="font-mono-code text-xs text-[var(--text-secondary)]">
                {card.lessonTag}
              </span>
            </div>

            <span className="font-mono-code text-xs font-semibold text-[var(--text-muted)]">
              Card {safeIdx + 1} of {activeDeck.length}
            </span>
          </div>

          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-main)] border border-[var(--border-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--signal-async)] transition-all duration-300"
              style={{ width: `${deckPct}%` }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${card.id}-${flipped}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="min-h-[235px] sm:min-h-[260px] flex flex-col justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-8 transition space-y-4"
            >
              {!flipped ? (
                <div className="space-y-4 text-center max-w-2xl mx-auto w-full">
                  <div className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    TYPE YOUR ANSWER FIRST OR REVEAL ANSWER
                  </div>
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-[var(--text-main)] leading-snug">
                    {card.prompt[language]}
                  </h3>

                  {/* Typed Answer Form (Case-Insensitive Verification) */}
                  <form
                    onSubmit={handleVerifyAnswer}
                    className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1"
                  >
                    <input
                      type="text"
                      value={typedAnswer}
                      onChange={(e) => setTypedAnswer(e.target.value)}
                      placeholder="Type your answer (CAPS or small letters accepted)..."
                      className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-main)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--signal-async)]"
                    />
                    <button
                      type="submit"
                      disabled={!typedAnswer.trim()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#6949B8] px-4 py-2.5 text-xs font-bold text-white dark:bg-[#AD8DF0] dark:text-[#191817] hover:opacity-90 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed transition shrink-0"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Verify Answer</span>
                    </button>
                  </form>

                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFlipped(true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-light)] hover:bg-[var(--accent-primary)] hover:text-[#191817] transition cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Reveal Answer
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5 max-w-2xl mx-auto w-full">
                  {verifyStatus && (
                    <div
                      className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                        verifyStatus === 'correct'
                          ? 'border-[#65B995]/55 bg-[var(--signal-success-bg)] text-[var(--text-main)]'
                          : 'border-[#E16C66]/55 bg-[var(--signal-error-bg)] text-[var(--text-main)]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {verifyStatus === 'correct' ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--signal-success)]" />
                        ) : (
                          <XCircle className="h-4 w-4 shrink-0 text-[var(--signal-error)]" />
                        )}
                        <div>
                          <span className="font-bold">
                            {verifyStatus === 'correct'
                              ? 'Correct! ✓'
                              : 'Not quite — compare with the answer below'}
                          </span>
                          <span className="ml-2 text-[var(--text-secondary)]">
                            You typed: <code className="font-mono-code">"{typedAnswer}"</code>
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFlipped(false)
                          setVerifyStatus(null)
                        }}
                        className="font-mono-code text-[11px] font-semibold text-[var(--accent-light)] hover:underline cursor-pointer"
                      >
                        Try Again
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--signal-success)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      ANSWER & INTERVIEW TAKEAWAY
                    </div>
                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="font-mono-code text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] cursor-pointer"
                    >
                      Back to Prompt
                    </button>
                  </div>

                  <p className="font-display text-base sm:text-xl font-bold text-[var(--text-main)] leading-snug">
                    {card.answer[language]}
                  </p>
                  <div className="rounded-xl border border-[#4EC0B6]/35 bg-[var(--signal-response-bg)] p-3 text-xs sm:text-sm leading-relaxed text-[var(--text-main)]/90">
                    {card.detail[language]}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goCard(safeIdx - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => goCard(safeIdx + 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMasteredIds((prev) => ({ ...prev, [card.id]: false }))
                  goCard(safeIdx + 1)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:border-[#E16C66]/60 hover:text-[var(--signal-error)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Review Again</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMasteredIds((prev) => ({ ...prev, [card.id]: true }))
                  goCard(safeIdx + 1)
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#65B995] px-4 py-2 text-xs font-bold text-[#191817] hover:opacity-90 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Got It ✓</span>
              </button>

              <button
                type="button"
                onClick={() => selectLesson(card.lessonId, 0)}
                className="inline-flex items-center gap-1 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-light)] hover:bg-[var(--accent-primary)] hover:text-[#191817] transition cursor-pointer"
              >
                <span>Open Lesson</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
