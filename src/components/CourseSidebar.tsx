import React, { useState } from 'react'
import {
  Activity,
  BookOpen,
  Braces,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cpu,
  Database,
  Globe,
  Layers,
  Network,
  Play,
  X,
  Zap,
} from 'lucide-react'
import { CHAPTER_GROUPS } from '../data/chapters'
import { ALL_LESSONS } from '../data/lessons'
import { useLabStore, type ActiveSection } from '../store/useLabStore'
import type { ChapterId } from '../types/lesson'

interface CourseSidebarProps {
  mobileOpen?: boolean
  onCloseMobile?: () => void
}

const CHAPTER_ICONS: Record<ChapterId, React.ComponentType<{ className?: string }>> = {
  fundamentals: Cpu,
  communication: Network,
  databases: Database,
  performance: Activity,
  distributed: Globe,
  'real-world': Layers,
}

const CHAPTER_COLORS: Record<ChapterId, string> = {
  fundamentals: 'text-[var(--accent-light)]',
  communication: 'text-[var(--signal-response)]',
  databases: 'text-[var(--signal-async)]',
  performance: 'text-[var(--signal-success)]',
  distributed: 'text-[var(--signal-error)]',
  'real-world': 'text-[#4EA6D6] dark:text-[#6EC5F2]',
}

export const CourseSidebar: React.FC<CourseSidebarProps> = ({
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { currentLessonId, currentStepIndex, selectLesson, progress, activeSection, setActiveSection } =
    useLabStore()
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})

  const completedCount = ALL_LESSONS.filter((l) => progress[l.id]?.completed).length
  const totalPct = Math.round((completedCount / ALL_LESSONS.length) * 100)

  const toggleGroup = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const sidebarBody = (
    <aside className="flex h-full w-full flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-nav)]">
      {/* Header: Course / 30 Lessons */}
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3.5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[var(--accent-light)]" />
          <span className="font-display text-sm font-bold text-[var(--text-main)]">
            Course
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
            30 Lessons
          </span>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden rounded p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-card)] cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile Workspace Switcher inside Drawer */}
      <div className="lg:hidden border-b border-[var(--border-subtle)] px-3 py-2.5 flex flex-wrap gap-1.5">
        {(
          [
            { id: 'lab', label: 'Tutorials', icon: BookOpen },
            { id: 'playground', label: 'Playground', icon: Play },
            { id: 'exercises', label: 'Exercises', icon: Braces },
            { id: 'reference', label: 'Reference', icon: Layers },
            { id: 'flashcards', label: 'Flashcards', icon: Zap },
          ] as { id: ActiveSection; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map(({ id, label, icon: Icon }) => {
          const active = activeSection === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveSection(id)
                onCloseMobile?.()
              }}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition cursor-pointer ${
                active
                  ? 'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-main)] font-semibold'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* Collapsible Chapters (All 6 expanded by default to fill the full sidebar cleanly) */}
      <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-2">
        {CHAPTER_GROUPS.map((group) => {
          const groupLessons = ALL_LESSONS.filter((l) => l.chapterId === group.id)
          const containsActive = groupLessons.some((l) => l.id === currentLessonId)
          const isClosed = !!collapsed[group.id] && !containsActive
          const groupDone = groupLessons.filter((l) => progress[l.id]?.completed).length
          const Icon = CHAPTER_ICONS[group.id] ?? Layers

          return (
            <div key={group.id} className="select-none">
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-2 text-left hover:bg-[var(--bg-panel)] transition cursor-pointer"
              >
                <div className="flex items-start gap-2 min-w-0">
                  {isClosed ? (
                    <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                  ) : (
                    <ChevronDown className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-light)]" />
                  )}
                  <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${CHAPTER_COLORS[group.id] ?? 'text-[var(--accent-light)]'}`} />
                  <span className="text-[12.5px] font-semibold leading-snug text-[var(--text-main)]">
                    {group.number}. {group.title}
                  </span>
                </div>
                <span className="shrink-0 font-mono-code text-[11px] text-[var(--text-muted)]">
                  {groupDone}/{groupLessons.length}
                </span>
              </button>

              {!isClosed && (
                <div className="ml-3 mt-1 mb-2 border-l border-[var(--border-subtle)] pl-2 space-y-0.5">
                  {groupLessons.map((lesson) => {
                    const isSelected = lesson.id === currentLessonId
                    const isDone = !!progress[lesson.id]?.completed
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          selectLesson(lesson.id)
                          onCloseMobile?.()
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 lg:py-1.5 text-left text-[13px] lg:text-[12.5px] transition cursor-pointer ${
                          isSelected
                            ? 'border border-[var(--accent-border)] border-l-2 border-l-[var(--accent-primary)] bg-[#F3E9CF] font-semibold text-[#211D1B] dark:bg-[#332C1A] dark:text-[#F5F0EA]'
                            : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-panel)] hover:text-[var(--text-main)]'
                        }`}
                      >
                        <span className="shrink-0">
                          {isDone ? (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--signal-success)]" />
                          ) : isSelected ? (
                            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[var(--accent-light)]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-light)]" />
                            </span>
                          ) : (
                            <span className="block h-3.5 w-3.5 rounded-full border border-[var(--border-strong)]" />
                          )}
                        </span>
                        <span className="flex-1 leading-snug">{lesson.topic}</span>
                        <span
                          className={`shrink-0 font-mono-code text-[11px] ${
                            isSelected ? 'text-[var(--accent-light)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {isSelected ? `${currentStepIndex + 1}/7` : String(lesson.day).padStart(2, '0')}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom Progress Card (Matching Reference "Progress [====] 0 / 30") */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-nav)] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-medium text-[var(--text-secondary)]">Progress</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
              style={{ width: `${totalPct}%` }}
            />
          </div>
          <span className="font-mono-code text-[13px] font-semibold text-[var(--text-secondary)] shrink-0">
            {completedCount} / {ALL_LESSONS.length}
          </span>
        </div>
      </div>
    </aside>
  )

  return (
    <>
      {/* Compact 232px-248px Desktop Sidebar so Center Visualization gets maximum width */}
      <div className="hidden lg:flex w-[232px] xl:w-[248px] shrink-0 h-full">{sidebarBody}</div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 h-full w-[86vw] max-w-[320px] shadow-2xl">{sidebarBody}</div>
        </div>
      )}
    </>
  )
}
