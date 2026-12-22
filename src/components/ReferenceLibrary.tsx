import React, { useMemo, useState } from 'react'
import { ArrowUpRight, BookOpen, Check, Search, XCircle } from 'lucide-react'
import { REFERENCE_LIBRARY } from '../data/reference'
import { useLabStore } from '../store/useLabStore'

export const ReferenceLibrary: React.FC = () => {
  const { language, selectLesson, highlightedRefId, clearHighlightedRef } = useLabStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const highlightedItem = highlightedRefId
    ? REFERENCE_LIBRARY.find((r) => r.id === highlightedRefId)
    : undefined

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(REFERENCE_LIBRARY.map((r) => r.category)))],
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return REFERENCE_LIBRARY.filter((item) => {
      const catOk = category === 'All' || item.category === category
      const textOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary[language].toLowerCase().includes(q) ||
        item.whereUsed.some((w) => w.toLowerCase().includes(q))
      return catOk && textOk
    })
  }, [query, category, language])

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
            TECHNICAL REFERENCE LIBRARY
          </div>
          <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
            Core System Design Building Blocks
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Search concise definitions, real-world usage, advantages, and trade-offs across all 13 core technologies.
          </p>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter Redis, Kafka, Sharding..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] py-2 pl-9 pr-3 text-xs text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
          />
        </div>
      </div>

      {/* Highlighted Jump-From-Diagram Banner */}
      {highlightedItem && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--accent-primary)] bg-[var(--accent-soft)] px-4 py-3 text-xs">
          <div>
            <span className="font-mono-code font-bold text-[var(--accent-light)]">
              SELECTED COMPONENT:{' '}
            </span>
            <span className="font-semibold text-[var(--text-main)]">{highlightedItem.name}</span>
          </div>
          <button
            type="button"
            onClick={clearHighlightedRef}
            className="font-mono-code text-[11px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-main)] cursor-pointer"
          >
            Show All ✕
          </button>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              clearHighlightedRef()
              setCategory(cat)
            }}
            className={`rounded-lg px-3 py-1.5 font-mono-code text-xs font-semibold transition cursor-pointer ${
              category === cat
                ? 'bg-[var(--accent-primary)] text-[#191817]'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(highlightedItem && !query ? [highlightedItem, ...filtered.filter((i) => i.id !== highlightedItem.id)] : filtered).map((item) => (
          <article
            key={item.id}
            className={`flex flex-col justify-between rounded-2xl border bg-[var(--bg-card)] p-5 space-y-4 transition ${
              item.id === highlightedRefId
                ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/30'
                : 'border-[var(--border-subtle)]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                  {item.name}
                </h3>
                <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--accent-secondary)]">
                  {item.category}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                {item.summary[language]}
              </p>

              <div>
                <div className="font-mono-code text-[10px] font-bold uppercase text-[var(--text-muted)] mb-1">
                  Where It Is Used
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.whereUsed.map((u) => (
                    <span
                      key={u}
                      className="rounded-md bg-[var(--bg-secondary)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {u}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1">
                <div className="rounded-xl bg-[var(--signal-success-bg)]/60 p-2.5 space-y-1">
                  <div className="font-mono-code text-[10px] font-bold text-[var(--signal-success)]">
                    Advantages
                  </div>
                  {item.advantages.map((adv) => (
                    <div key={adv} className="flex items-start gap-1 text-[11px] text-[var(--text-main)]/90">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-[var(--signal-success)]" />
                      <span>{adv}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-[var(--signal-error-bg)]/50 p-2.5 space-y-1">
                  <div className="font-mono-code text-[10px] font-bold text-[var(--signal-error)]">
                    Limitations
                  </div>
                  {item.limitations.map((lim) => (
                    <div key={lim} className="flex items-start gap-1 text-[11px] text-[var(--text-main)]/90">
                      <XCircle className="mt-0.5 h-3 w-3 shrink-0 text-[var(--signal-error)]" />
                      <span>{lim}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)]">
                <BookOpen className="h-3 w-3" />
                Related Lessons:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {item.relatedLessonIds.map((lid) => (
                  <button
                    key={lid}
                    type="button"
                    onClick={() => selectLesson(lid)}
                    className="inline-flex items-center gap-0.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--accent-secondary)] hover:bg-[var(--accent-primary)] hover:text-[#191817] transition cursor-pointer"
                  >
                    {lid.toUpperCase()}
                    <ArrowUpRight className="h-2.5 w-2.5" />
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
