import React, { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'
import { CORE_GUIDES, FAQ_ITEMS } from '../data/faqAndGuides'
import { useLabStore } from '../store/useLabStore'

export const CoreGuidesSection: React.FC = () => {
  const { language, selectLesson } = useLabStore()

  return (
    <section id="core-guides" className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-6">
      <div>
        <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
          MENTAL MODELS & GUIDES
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          Core Engineering Guides
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {CORE_GUIDES.map((g) => (
          <div
            key={g.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 space-y-4"
          >
            <div className="space-y-3">
              <span className="inline-block rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--accent-secondary)]">
                {g.badge}
              </span>
              <h3 className="font-display text-lg font-bold text-[var(--text-main)]">{g.title}</h3>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {g.summary[language]}
              </p>
              <ul className="space-y-1.5 pt-1">
                {g.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[var(--text-main)]/90">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-success)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => selectLesson(g.targetLessonId)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <span>Practice in {g.targetLessonId.toUpperCase()}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}

export const PricingSection: React.FC<{ onStartFree: () => void }> = ({ onStartFree }) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const plans = [
    {
      id: 'community',
      name: 'Community Lab',
      price: '₹0',
      period: 'Free Forever',
      badge: 'CURRENTLY ACTIVE',
      features: [
        'All 30 interactive visual lessons',
        'English & Tenglish bilingual explanations',
        'Interactive Architecture Playground',
        '4 System Design Challenges & Reference Library',
        'LocalStorage progress & streak tracking',
      ],
      cta: 'Start Learning Free',
    },
    {
      id: 'pro',
      name: 'Interview Pro',
      price: '₹499',
      period: 'per month (Optional)',
      badge: 'COMING SOON',
      features: [
        'Cloud sync across devices',
        'Timed mock system design interviews',
        'Downloadable architecture cheatsheets (PDF)',
        'Custom scenario export',
      ],
      cta: 'Join Early Access',
    },
  ]

  return (
    <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6 space-y-6">
      <div className="text-center space-y-2">
        <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
          TRANSPARENT PRICING
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          Built Openly for Learners Worldwide
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          The entire 30-day interactive engineering lab is completely free today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col justify-between rounded-2xl border p-6 space-y-5 ${
              p.id === 'community'
                ? 'border-[var(--accent-primary)] bg-[var(--bg-card)] orange-glow-soft'
                : 'border-[var(--border-subtle)] bg-[var(--bg-card)]'
            }`}
          >
            <div className="space-y-3">
              <span className="inline-block rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--accent-secondary)]">
                {p.badge}
              </span>
              <h3 className="font-display text-xl font-bold text-[var(--text-main)]">{p.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-extrabold text-[var(--text-main)]">
                  {p.price}
                </span>
                <span className="text-xs text-[var(--text-secondary)]">{p.period}</span>
              </div>
              <ul className="space-y-2 pt-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-[var(--text-main)]/90">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--signal-success)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                if (p.id === 'community') onStartFree()
                else setSelectedPlan('Thanks! Early access interest noted locally.')
              }}
              className={`w-full rounded-xl py-2.5 text-xs font-semibold transition cursor-pointer ${
                p.id === 'community'
                  ? 'bg-[var(--accent-primary)] text-[#191817] hover:bg-[var(--accent-primary-hover)]'
                  : 'border border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-main)] hover:border-[var(--accent-primary)]'
              }`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>

      {selectedPlan && (
        <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 text-center text-xs font-medium text-[var(--accent-secondary)]">
          {selectedPlan}
        </div>
      )}
    </section>
  )
}

export const FaqSection: React.FC = () => {
  const { language } = useLabStore()
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id)

  return (
    <section className="mx-auto max-w-[960px] px-4 py-12 sm:px-6 space-y-6">
      <div className="space-y-2">
        <div className="font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)]">
          FREQUENTLY ASKED QUESTIONS
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          Everything About the Lab
        </h2>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              >
                <span className="font-display text-sm font-bold text-[var(--text-main)]">
                  {item.question[language]}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--accent-primary)] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.answer[language]}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export const AboutSection: React.FC<{ onGoLab: () => void }> = ({ onGoLab }) => {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-10 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono-code text-[11px] font-semibold text-[var(--accent-secondary)]">
          <HeartHandshake className="h-3.5 w-3.5" />
          OUR EDUCATIONAL MISSION
        </div>
        <h2 className="font-display text-2xl font-bold text-[var(--text-main)] sm:text-3xl">
          Making Real-World Architecture Visible, Intuitive & Accessible
        </h2>
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          Most system design resources read like dry textbooks packed with jargon. System Design Visualized was built as an interactive computer science learning laboratory — turning invisible packet flows, database locks, caching hits, and distributed failures into animated stories paired with crystal-clear English and Tenglish explanations.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-1">
            <Compass className="h-4 w-4 text-[var(--accent-primary)]" />
            <div className="font-display text-sm font-bold text-[var(--text-main)]">Visual First</div>
            <p className="text-xs text-[var(--text-secondary)]">
              Every single concept is anchored to animated data packets and failure simulations.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-1">
            <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />
            <div className="font-display text-sm font-bold text-[var(--text-main)]">Bilingual Clarity</div>
            <p className="text-xs text-[var(--text-secondary)]">
              Beginner-friendly Tenglish + clean English explanations with real technical terms intact.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 space-y-1">
            <CheckCircle2 className="h-4 w-4 text-[var(--signal-success)]" />
            <div className="font-display text-sm font-bold text-[var(--text-main)]">Learn by Doing</div>
            <p className="text-xs text-[var(--text-secondary)]">
              Test yourself with 90 quiz questions, architecture challenges, and a live sandbox playground.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onGoLab}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] cursor-pointer"
          >
            Return to Interactive Lab
            <ArrowRight className="h-4 w-4" />
          </button>

          <span className="font-mono-code text-xs text-[var(--text-secondary)]">
            Created by <strong className="text-[var(--accent-light)]">Neeli Ganesh</strong>
          </span>
        </div>
      </div>
    </section>
  )
}
