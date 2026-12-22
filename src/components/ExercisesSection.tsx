import React, { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Hammer, ShieldAlert } from 'lucide-react'
import { DESIGN_EXERCISES } from '../data/exercises'
import { useLabStore } from '../store/useLabStore'

export const ExercisesSection: React.FC = () => {
  const { language, selectLesson } = useLabStore()
  const [activeId, setActiveId] = useState(DESIGN_EXERCISES[0].id)
  const [selectedByChallenge, setSelectedByChallenge] = useState<Record<string, string[]>>({})
  const [submittedByChallenge, setSubmittedByChallenge] = useState<Record<string, boolean>>({})

  const active = DESIGN_EXERCISES.find((e) => e.id === activeId) ?? DESIGN_EXERCISES[0]
  const selectedIds = selectedByChallenge[active.id] ?? []
  const isSubmitted = !!submittedByChallenge[active.id]

  const toggleComponent = (compId: string) => {
    if (isSubmitted) return
    setSelectedByChallenge((prev) => {
      const curr = prev[active.id] ?? []
      const next = curr.includes(compId)
        ? curr.filter((x) => x !== compId)
        : [...curr, compId]
      return { ...prev, [active.id]: next }
    })
  }

  const missingRequired = active.requiredComponentIds.filter(
    (req) => !selectedIds.includes(req)
  )
  const passed = isSubmitted && missingRequired.length === 0

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-6">
      <div>
        <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
          HANDS-ON CHALLENGES
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          System Design Exercises
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Pick a real-world prompt, assemble the right architecture components, and validate your blueprint.
        </p>
      </div>

      {/* Challenge Selector Tabs */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DESIGN_EXERCISES.map((ex) => {
          const isAct = ex.id === active.id
          return (
            <button
              key={ex.id}
              type="button"
              onClick={() => setActiveId(ex.id)}
              className={`rounded-2xl border p-4 text-left transition cursor-pointer ${
                isAct
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-border)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-mono-code text-[10px] font-bold uppercase text-[var(--accent-secondary)]">
                  {ex.difficulty}
                </span>
                {submittedByChallenge[ex.id] && (
                  <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />
                )}
              </div>
              <div className="font-display text-sm font-bold text-[var(--text-main)]">
                {ex.title}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Challenge Workbench */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[var(--accent-secondary)]">
            <Hammer className="h-3.5 w-3.5" />
            SCENARIO BRIEF
          </div>
          <h3 className="font-display text-xl font-bold text-[var(--text-main)]">
            {active.title}
          </h3>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {active.scenario[language]}
          </p>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-2">
            <div className="font-mono-code text-[11px] font-bold uppercase text-[var(--text-main)]">
              Key Requirements
            </div>
            <ul className="space-y-1.5">
              {active.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="font-mono-code text-[11px] font-bold uppercase text-[var(--accent-secondary)]">
            Select Architecture Components ({selectedIds.length} chosen)
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {active.availableComponents.map((comp) => {
              const isPicked = selectedIds.includes(comp.id)
              const isRequired = active.requiredComponentIds.includes(comp.id)

              let style =
                'border-[var(--border-subtle)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)]'
              if (isSubmitted) {
                if (isPicked && isRequired) {
                  style = 'border-[#65B995]/60 bg-[var(--signal-success-bg)]'
                } else if (!isPicked && isRequired) {
                  style = 'border-[#E16C66]/60 bg-[var(--signal-error-bg)]'
                } else if (isPicked) {
                  style = 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                }
              } else if (isPicked) {
                style = 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
              }

              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => toggleComponent(comp.id)}
                  className={`rounded-xl border p-3 text-left transition cursor-pointer ${style}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-bold text-[var(--text-main)]">
                      {comp.label}
                    </span>
                    <span className="font-mono-code text-[10px] text-[var(--accent-secondary)]">
                      {isPicked ? 'SELECTED' : comp.type}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {comp.description}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {!isSubmitted ? (
              <button
                type="button"
                disabled={selectedIds.length === 0}
                onClick={() =>
                  setSubmittedByChallenge((prev) => ({ ...prev, [active.id]: true }))
                }
                className="rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] disabled:opacity-45 cursor-pointer"
              >
                Validate Architecture
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSubmittedByChallenge((prev) => ({ ...prev, [active.id]: false }))
                  setSelectedByChallenge((prev) => ({ ...prev, [active.id]: [] }))
                }}
                className="rounded-xl border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                Reset Attempt
              </button>
            )}

            <button
              type="button"
              onClick={() => selectLesson(active.relatedLessonId)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold text-[var(--accent-secondary)] hover:border-[var(--accent-primary)] cursor-pointer"
            >
              Open Related Lesson
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {isSubmitted && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                passed
                  ? 'border-[#65B995]/50 bg-[var(--signal-success-bg)]'
                  : 'border-[#E16C66]/50 bg-[var(--signal-error-bg)]'
              }`}
            >
              <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--text-main)]">
                {passed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />
                    <span>Strong Architecture! All essential building blocks included.</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="h-4 w-4 text-[var(--signal-error)]" />
                    <span>
                      Missing {missingRequired.length} key component(s):{' '}
                      {missingRequired.join(', ')}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-main)]/90">
                {active.explanation[language]}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
