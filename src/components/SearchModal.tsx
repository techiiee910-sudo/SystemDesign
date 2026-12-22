import React, { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BookOpen, Compass, Search, Tag, X } from 'lucide-react'
import { ALL_LESSONS } from '../data/lessons'
import { REFERENCE_LIBRARY } from '../data/reference'
import { useLabStore, type ActiveSection } from '../store/useLabStore'

interface SearchModalProps {
  open: boolean
  onClose: () => void
  onNavigateSection: (section: ActiveSection) => void
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onNavigateSection,
}) => {
  const { selectLesson, language } = useLabStore()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) onClose()
      } else if (e.key === 'Escape' && open) {
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const lessons = ALL_LESSONS.filter(
      (l) =>
        !q ||
        l.topic.toLowerCase().includes(q) ||
        l.dayLabel.toLowerCase().includes(q) ||
        l.example.toLowerCase().includes(q) ||
        l.tags.some((t) => t.toLowerCase().includes(q)) ||
        l.description[language].toLowerCase().includes(q)
    ).slice(0, 8)

    const refs = REFERENCE_LIBRARY.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.summary[language].toLowerCase().includes(q)
    ).slice(0, 6)

    const conceptTags = Array.from(
      new Set(ALL_LESSONS.flatMap((l) => l.tags))
    )
      .filter((tag) => !q || tag.toLowerCase().includes(q))
      .slice(0, 8)

    return { lessons, refs, conceptTags }
  }, [query, language])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 p-3 pt-10 sm:p-4 sm:pt-16 backdrop-blur-xs">
      <div className="w-full max-w-2xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--accent-primary)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 30 lessons, concepts (Redis, Sharding, CAP), or reference topics..."
            className="flex-1 bg-transparent text-sm text-[var(--text-main)] placeholder:text-[var(--text-muted)] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
          {/* Lessons */}
          <div>
            <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <BookOpen className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>Lessons ({results.lessons.length})</span>
            </div>
            <div className="space-y-1">
              {results.lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => {
                    selectLesson(lesson.id)
                    onClose()
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-[var(--bg-secondary)] transition cursor-pointer"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-[11px] font-bold text-[var(--accent-secondary)]">
                        {lesson.dayLabel}
                      </span>
                      <span className="text-xs font-semibold text-[var(--text-main)]">
                        {lesson.topic}
                      </span>
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {lesson.example}
                    </div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </button>
              ))}
            </div>
          </div>

          {/* Reference Topics */}
          {results.refs.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Compass className="h-3.5 w-3.5 text-[var(--signal-response)]" />
                <span>Reference Library ({results.refs.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {results.refs.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigateSection('reference')
                      onClose()
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 p-2.5 text-left hover:border-[var(--accent-primary)] transition cursor-pointer"
                  >
                    <div className="text-xs font-bold text-[var(--text-main)]">{item.name}</div>
                    <div className="font-mono-code text-[10px] text-[var(--accent-secondary)]">
                      {item.category}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Technical Concepts */}
          {results.conceptTags.length > 0 && (
            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Tag className="h-3.5 w-3.5 text-[var(--signal-success)]" />
                <span>Technical Concepts</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {results.conceptTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-1 font-mono-code text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.lessons.length === 0 && results.refs.length === 0 && (
            <div className="py-8 text-center text-xs text-[var(--text-secondary)]">
              No matching lessons or concepts found for “{query}”.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
