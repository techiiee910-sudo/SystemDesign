import React, { useMemo, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Braces,
  CheckCircle2,
  Cpu,
  KeyRound,
  Lock,
  Search,
  Sparkles,
  Unlock,
  XCircle,
  Zap,
} from 'lucide-react'
import { CHAPTER_GROUPS } from '../data/chapters'
import { ALL_LESSONS } from '../data/lessons'
import { getInterviewCheatSheet } from '../data/studyExtras'
import { useLabStore, type ActiveSection } from '../store/useLabStore'

interface InterviewPrepSectionProps {
  onOpenLesson: (lessonId: string) => void
  onNavigateSection: (section: ActiveSection) => void
}

const ENVELOPE_NUMBERS = [
  { label: 'L1 / RAM Read', value: '0.5ns – 1ms', tone: 'text-[var(--signal-success)]' },
  { label: 'SSD Random Read', value: '~0.1 – 1ms', tone: 'text-[var(--signal-response)]' },
  { label: 'Cross-Region RTT', value: '80 – 150ms', tone: 'text-[var(--accent-light)]' },
  { label: 'Seconds / Day', value: '86,400 (~10⁵)', tone: 'text-[var(--signal-async)]' },
  { label: '99.99% Uptime SLA', value: '52 min / yr', tone: 'text-[var(--signal-error)]' },
]

export const InterviewPrepSection: React.FC<InterviewPrepSectionProps> = ({
  onOpenLesson,
  onNavigateSection,
}) => {
  const { language, prepUnlocked, unlockPrep } = useLabStore()
  const [chapterFilter, setChapterFilter] = useState<string>('all')
  const [query, setQuery] = useState<string>('')
  const [codeInput, setCodeInput] = useState<string>('')
  const [codeError, setCodeError] = useState<string>('')

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (codeInput.trim().toUpperCase() === 'GANI') {
      ;(document.activeElement as HTMLElement | null)?.blur()
      setCodeError('')
      setCodeInput('')
      unlockPrep()
      window.scrollTo({ top: 0 })
    } else {
      setCodeError('Incorrect access code. Please enter the valid code to unlock.')
    }
  }

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_LESSONS.filter((lesson) => {
      if (chapterFilter !== 'all' && lesson.chapterId !== chapterFilter) return false
      if (!q) return true
      return (
        lesson.topic.toLowerCase().includes(q) ||
        lesson.example.toLowerCase().includes(q) ||
        lesson.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [chapterFilter, query])

  if (!prepUnlocked) {
    return (
      <section className="w-full min-h-[calc(100dvh-106px)] px-4 py-10 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl border border-[var(--accent-border)] border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-card)] p-6 sm:p-8 shadow-xl space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)]">
              <Lock className="h-5 w-5 text-[var(--accent-light)]" />
            </div>
            <div>
              <div className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                Protected Section
              </div>
              <h2 className="font-display text-xl font-extrabold text-[var(--text-main)]">
                Interview Prep <span className="heading-highlight">Locked</span>
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
            Enter the access code to unlock all 30 Interview Cheat Sheets, Trade-Offs, Pitfalls, and Must-Know Numbers.
          </p>

          <form onSubmit={handleUnlockSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="prep-access-code"
                className="block font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5"
              >
                Enter Access Code
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                <input
                  id="prep-access-code"
                  type="text"
                  autoComplete="off"
                  autoCapitalize="characters"
                  value={codeInput}
                  onChange={(e) => {
                    setCodeInput(e.target.value.toUpperCase())
                    if (codeError) setCodeError('')
                  }}
                  placeholder="Enter code..."
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-main)] pl-9 pr-3 py-2.5 font-mono-code text-base sm:text-sm font-bold tracking-widest text-[var(--text-main)] uppercase outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              {codeError && (
                <p className="mt-1.5 text-xs font-medium text-[var(--signal-error)]">
                  {codeError}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] transition cursor-pointer"
              >
                <Unlock className="h-3.5 w-3.5" />
                <span>Unlock Interview Prep</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection('lab')}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] transition cursor-pointer"
              >
                Back
              </button>
            </div>
          </form>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full max-w-full overflow-x-hidden min-h-[calc(100dvh-106px)] px-4 py-6 sm:px-6 lg:px-10 space-y-6">
      {/* Top Header + Quick Practice Links */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="space-y-2">
          <span className="section-kicker">
            <Sparkles className="h-3 w-3" />
            <span>System Design Interview Hub</span>
          </span>
          <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl tracking-tight">
            Interview <span className="heading-highlight">Cheat Sheets &amp; Trade-Offs</span>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl">
            Every lesson distilled into <strong className="text-[var(--text-main)]">When to Use</strong>,{' '}
            <strong className="text-[var(--text-main)]">Pitfalls to Avoid</strong>, and back-of-the-envelope numbers in{' '}
            {language === 'tenglish' ? 'Tenglish' : 'English'}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection('exercises')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] transition cursor-pointer"
          >
            <Braces className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            <span>Challenges</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('flashcards')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#6949B8]/40 bg-[#6949B8]/10 px-3.5 py-2 text-xs font-semibold text-[#53359E] dark:text-[#DFD0FC] hover:border-[#AD8DF0] transition cursor-pointer"
          >
            <Zap className="h-3.5 w-3.5" />
            <span>Flashcards</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigateSection('lab')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] transition cursor-pointer"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Visual Lab</span>
          </button>
        </div>
      </div>

      {/* Back-of-the-Envelope Latency & Capacity Strip */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5 sm:p-4">
        <div className="mb-2.5 flex items-center gap-1.5 font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
          <Cpu className="h-3.5 w-3.5" />
          <span>Must-Know Interview Numbers</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {ENVELOPE_NUMBERS.map((n) => (
            <div
              key={n.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2"
            >
              <div className="font-mono-code text-[10px] uppercase text-[var(--text-muted)] truncate">
                {n.label}
              </div>
              <div className={`font-display text-sm sm:text-[15px] font-extrabold mt-0.5 ${n.tone}`}>
                {n.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Pills + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0 md:flex-wrap">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`shrink-0 rounded-lg px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer transition ${
              chapterFilter === 'all'
                ? 'bg-[var(--accent-primary)] text-[#191817]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
            }`}
          >
            All 30 Topics
          </button>
          {CHAPTER_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setChapterFilter(g.id)}
              className={`shrink-0 rounded-lg px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer transition ${
                chapterFilter === g.id
                  ? 'bg-[var(--accent-primary)] text-[#191817]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              {g.number}. {g.title.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics (Redis, CAP, Netflix...)"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-8.5 pr-3 py-2 text-base sm:text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
          />
        </div>
      </div>

      {/* Cheat Sheet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredLessons.map((lesson) => {
          const sheet = getInterviewCheatSheet(lesson)
          return (
            <div
              key={lesson.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-card)] p-4 sm:p-5 space-y-4 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-code text-[10.5px] font-bold text-[var(--accent-light)]">
                        {lesson.dayLabel}
                      </span>
                      <span className="font-mono-code text-[10.5px] text-[var(--text-muted)] truncate">
                        {lesson.example}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-extrabold text-[var(--text-main)] leading-snug">
                      {lesson.topic}
                    </h3>
                  </div>
                </div>

                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="rounded-lg border border-[var(--signal-success)]/30 bg-[var(--signal-success-bg)]/50 p-2.5 flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-success)]" />
                    <div>
                      <span className="font-mono-code text-[10px] font-bold uppercase text-[var(--signal-success)] mr-1">
                        When to use:
                      </span>
                      <span className="text-[var(--text-main)]/90">{sheet.whenToUse[language]}</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[var(--signal-error)]/30 bg-[var(--signal-error-bg)]/45 p-2.5 flex items-start gap-2">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-error)]" />
                    <div>
                      <span className="font-mono-code text-[10px] font-bold uppercase text-[var(--signal-error)] mr-1">
                        Avoid when:
                      </span>
                      <span className="text-[var(--text-main)]/85">{sheet.whenNotToUse[language]}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {sheet.numbers.map((num) => (
                    <span
                      key={num}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2 py-0.5 font-mono-code text-[10.5px] font-semibold text-[var(--accent-light)]"
                    >
                      {num}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenLesson(lesson.id)}
                className="inline-flex w-full items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-light)] transition cursor-pointer"
              >
                <span>Visualize Architecture</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
