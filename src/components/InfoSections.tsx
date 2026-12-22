import React, { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'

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
        <span className="section-kicker">Transparent Pricing</span>
        <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl">
          Built Openly for <span className="heading-highlight">Learners Worldwide</span>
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

export const AboutSection: React.FC<{ onGoLab: () => void }> = ({ onGoLab }) => {
  return (
    <section className="w-full min-h-[calc(100dvh-106px)] px-4 py-8 sm:px-8 lg:px-12 xl:px-16 flex flex-col justify-center">
      <div className="w-full space-y-7">
        {/* Top 12-Column Mission Hero + Creator Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Mission Story */}
          <div className="lg:col-span-7 space-y-5">
            <span className="section-kicker">
              <HeartHandshake className="h-3.5 w-3.5" />
              <span>Our Educational Mission</span>
            </span>

            <h2 className="font-display text-2xl font-extrabold text-[var(--text-main)] sm:text-3xl lg:text-4xl leading-[1.18] tracking-tight">
              Making Real-World Architecture{' '}
              <span className="heading-highlight">Visible, Intuitive &amp; Accessible</span>
            </h2>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-main)]/85 max-w-2xl">
              Most system design resources read like dry textbooks packed with jargon.{' '}
              <strong className="font-bold text-[var(--text-main)]">System Design Visualized</strong>{' '}
              was built as an interactive computer science learning laboratory — turning invisible packet flows, database locks, caching hits, and distributed failures into animated stories paired with crystal-clear{' '}
              <strong className="font-semibold text-[var(--signal-response)]">English &amp; Tenglish</strong>{' '}
              explanations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onGoLab}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-xs sm:text-[13px] font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] shadow-xs transition cursor-pointer"
              >
                <span>Return to Visual Lab</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 font-mono-code text-[11px] font-semibold text-[var(--text-secondary)]">
                100% Browser · Free Forever
              </span>
            </div>
          </div>

          {/* Right Creator & Lab Showcase Card */}
          <div className="lg:col-span-5 rounded-2xl border border-[var(--accent-border)] border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-card)] p-5 sm:p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#63532B] bg-[#231F18] shadow-xs">
                  <img
                    src="https://ik.imagekit.io/w3msiyg469/System_Design_Visualized_Logo_LightYellow.jpg"
                    alt="System Design Visualized logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-extrabold text-[var(--text-main)] truncate">
                    System Design <span className="text-[var(--accent-light)]">Visualized</span>
                  </div>
                  <div className="font-mono-code text-[10.5px] text-[var(--text-muted)]">
                    Interactive Architecture Lab
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                <div className="font-display text-lg font-extrabold text-[var(--accent-light)]">30</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">Visual Lessons</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                <div className="font-display text-lg font-extrabold text-[var(--signal-response)]">6</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">Core Chapters</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                <div className="font-display text-lg font-extrabold text-[var(--signal-success)]">90</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">Quiz Questions</div>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3.5 py-2.5">
                <div className="font-display text-lg font-extrabold text-[var(--signal-async)]">EN / TE</div>
                <div className="text-[11px] font-medium text-[var(--text-secondary)]">Bilingual Lab</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-display text-xs font-extrabold text-[#191817]">
                  NG
                </div>
                <div>
                  <div className="font-mono-code text-[9.5px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                    Created By
                  </div>
                  <div className="font-display text-sm font-extrabold text-[var(--text-main)]">
                    Neeli Ganesh
                  </div>
                </div>
              </div>

              <a
                href="https://codegeniusinnovations.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#4EC0B6]/40 bg-[var(--signal-response-bg)] px-2.5 py-1 font-mono-code text-[10.5px] font-semibold text-[var(--signal-response)] hover:opacity-90 transition"
              >
                <span>CodeGenius</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 3 Differentiated Core Pillars */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 pt-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-card)] p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-light)]">
                <Compass className="h-4 w-4" />
              </span>
              <span className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                01 · Visual First
              </span>
            </div>
            <h3 className="font-display text-base font-extrabold text-[var(--text-main)]">
              Visual First
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Every single concept is anchored to animated data packets and failure simulations so you see requests, hits, and timeouts in motion.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] border-t-[3px] border-t-[var(--signal-response)] bg-[var(--bg-card)] p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--signal-response-bg)] text-[var(--signal-response)]">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--signal-response)]">
                02 · Bilingual
              </span>
            </div>
            <h3 className="font-display text-base font-extrabold text-[var(--text-main)]">
              Bilingual Clarity
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Beginner-friendly Tenglish + clean English explanations with real technical terms intact for effortless interview recall.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] border-t-[3px] border-t-[var(--signal-success)] bg-[var(--bg-card)] p-5 space-y-2.5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--signal-success-bg)] text-[var(--signal-success)]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <span className="font-mono-code text-[10.5px] font-bold uppercase tracking-wider text-[var(--signal-success)]">
                03 · Hands-On
              </span>
            </div>
            <h3 className="font-display text-base font-extrabold text-[var(--text-main)]">
              Learn by Doing
            </h3>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Test yourself with 90 quiz questions, architecture challenges, flashcards, and a live sandbox playground.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
