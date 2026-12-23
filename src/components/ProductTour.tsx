import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Compass, X } from 'lucide-react'
import type { LanguageCode, LocalizedString } from '../types/lesson'

interface TourStepDef {
  id: string
  target: string
  title: LocalizedString
  description: LocalizedString
}

const TOUR_STEPS: TourStepDef[] = [
  {
    id: 'lessons',
    target: 'lessons-nav',
    title: {
      tenglish: '30-Day Course & Chapters',
      en: '30-Day Course Navigator',
    },
    description: {
      tenglish:
        '6 chapters lo unna 30 animated system design lessons ikkada nundi eppudaina open cheyyochu.',
      en: 'Browse all 30 animated lessons organized into 6 chapters. Tap any topic to jump right in.',
    },
  },
  {
    id: 'tools',
    target: 'workspace-tools',
    title: {
      tenglish: '5 Interactive Learning Tools',
      en: '5 Interactive Learning Modes',
    },
    description: {
      tenglish:
        'Animated Tutorials tho paatu live Playground, Challenges, Reference cards, mariyu Flashcards ikkada switch cheyyandi.',
      en: 'Switch seamlessly between Tutorials, Architecture Playground, Challenges, Reference Library, and Flashcards.',
    },
  },
  {
    id: 'steps',
    target: 'step-controls',
    title: {
      tenglish: 'Step-by-Step Time Travel (1–7)',
      en: 'Step-by-Step Flow Controls',
    },
    description: {
      tenglish:
        'Steps 1 nundi 7 madhya move avutu Hook, Architecture, Deep Dive, Failure Scenario, mariyu Quiz ni chudandi.',
      en: 'Step through all 7 architectural phases—from Hook and Core Flow to Failure Scenarios and Quiz.',
    },
  },
  {
    id: 'stage',
    target: 'stage-canvas',
    title: {
      tenglish: 'Live Isometric Visualizer',
      en: 'Interactive Isometric Stage',
    },
    description: {
      tenglish:
        'Packets real-time lo ela travel avtunnayo chudandi. Ye node meeda tap chesina dani latency & role details kanipistayi!',
      en: 'Watch animated packets move across servers, caches, and databases. Tap any hardware node to inspect it.',
    },
  },
  {
    id: 'playback',
    target: 'stage-playback',
    title: {
      tenglish: 'Play, Replay, Speed & Zoom',
      en: 'Playback & Zoom Dock',
    },
    description: {
      tenglish:
        'Animation ni pause, replay, 0.5x–2x speed change cheyyachu mariyu diagram ni zoom chesi chudochu.',
      en: 'Pause, replay from frame zero, adjust animation speed (0.5x–2x), or zoom in/out anytime.',
    },
  },
  {
    id: 'language',
    target: 'language-toggle',
    title: {
      tenglish: 'English / Tenglish Switch',
      en: 'Instant Bilingual Switch',
    },
    description: {
      tenglish:
        'Okka tap tho motham explanations, insights, mariyu quizzes ni Tenglish mariyu English madhya marchandi.',
      en: 'Switch every explanation, insight card, and quiz instantly between Tenglish and English.',
    },
  },
  {
    id: 'prep',
    target: 'interview-prep',
    title: {
      tenglish: 'Interview Prep Hub (Locked)',
      en: 'Interview Prep Cheat Sheets',
    },
    description: {
      tenglish:
        'Interviews kosam 30 cheat sheets, trade-offs, mariyu must-know latency numbers ikkada unlock cheyyochu.',
      en: 'Unlock 30 interview cheat sheets, pitfalls, and back-of-the-envelope numbers when prepping for interviews.',
    },
  },
  {
    id: 'profile',
    target: 'profile-btn',
    title: {
      tenglish: 'Your Learner Profile',
      en: 'Learner Profile & Streak',
    },
    description: {
      tenglish:
        'Mee local profile save chesi completed lessons, quiz accuracy, mariyu daily streak track cheskondi.',
      en: 'Save your learner name locally and keep track of your completed lessons, quiz scores, and streak.',
    },
  },
]

interface ProductTourProps {
  open: boolean
  language: LanguageCode
  onClose: () => void
}

function findVisibleTarget(targetName: string): HTMLElement | null {
  if (typeof document === 'undefined') return null
  const nodes = document.querySelectorAll<HTMLElement>(`[data-tour="${targetName}"]`)
  for (const el of nodes) {
    const rect = el.getBoundingClientRect()
    if (rect.width > 4 && rect.height > 4) {
      return el
    }
  }
  return null
}

export const ProductTour: React.FC<ProductTourProps> = ({ open, language, onClose }) => {
  const prefersReduced = useReducedMotion() ?? false
  const [stepIdx, setStepIdx] = useState(0)
  const [rect, setRect] = useState<DOMRect | null>(null)
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1024,
    h: typeof window !== 'undefined' ? window.innerHeight : 768,
  }))

  const activeSteps = useMemo(() => {
    if (!open) return []
    const visible = TOUR_STEPS.filter((s) => findVisibleTarget(s.target) !== null)
    return visible.length > 0 ? visible : TOUR_STEPS
  }, [open])

  const currentStep = activeSteps[Math.min(stepIdx, Math.max(0, activeSteps.length - 1))]

  const measureTarget = useCallback(() => {
    if (!open || !currentStep) return
    setViewport({ w: window.innerWidth, h: window.innerHeight })
    const el = findVisibleTarget(currentStep.target)
    if (el) {
      setRect(el.getBoundingClientRect())
    } else {
      setRect(null)
    }
  }, [open, currentStep])

  useEffect(() => {
    if (!open) {
      setStepIdx(0)
      setRect(null)
      return
    }
    if (!currentStep) return
    const el = findVisibleTarget(currentStep.target)
    if (el) {
      const r = el.getBoundingClientRect()
      const offscreen = r.top < 12 || r.bottom > window.innerHeight - 12
      if (offscreen) {
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center', inline: 'nearest' })
      }
    }
    measureTarget()
    const t1 = window.setTimeout(measureTarget, 120)
    const t2 = window.setTimeout(measureTarget, 320)
    window.addEventListener('resize', measureTarget)
    window.addEventListener('scroll', measureTarget, true)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.removeEventListener('resize', measureTarget)
      window.removeEventListener('scroll', measureTarget, true)
    }
  }, [open, currentStep, measureTarget, prefersReduced])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (stepIdx < activeSteps.length - 1) setStepIdx((i) => i + 1)
        else onClose()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        if (stepIdx > 0) setStepIdx((i) => i - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, stepIdx, activeSteps.length, onClose])

  if (!open || !currentStep) return null

  const pad = 6
  const maxHighlightH = Math.min(rect?.height ?? 0, viewport.h * 0.56)
  const spotLeft = rect ? Math.max(4, rect.left - pad) : viewport.w / 2 - 140
  const spotTop = rect ? Math.max(4, rect.top - pad) : viewport.h / 2 - 40
  const spotWidth = rect ? Math.min(viewport.w - spotLeft - 4, rect.width + pad * 2) : 280
  const spotHeight = rect ? Math.min(viewport.h - spotTop - 4, maxHighlightH + pad * 2) : 80

  const cardWidth = Math.min(340, viewport.w - 24)
  const estCardHeight = 205
  const spaceBelow = viewport.h - (spotTop + spotHeight)
  const spaceAbove = spotTop
  const placeBelow = spaceBelow >= estCardHeight + 14 || spaceBelow >= spaceAbove

  const rawTop = placeBelow
    ? spotTop + spotHeight + 14
    : spotTop - estCardHeight - 14
  const cardTop = Math.max(12, Math.min(viewport.h - estCardHeight - 12, rawTop))

  const centerTargetX = spotLeft + spotWidth / 2
  const rawLeft = centerTargetX - cardWidth / 2
  const cardLeft = Math.max(12, Math.min(viewport.w - cardWidth - 12, rawLeft))

  const isLast = stepIdx >= activeSteps.length - 1

  return (
    <div
      className="fixed inset-0 z-[80]"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive walkthrough tour"
    >
      {/* Click-blocking backdrop when no spotlight box, or transparent click shield */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        style={{ backgroundColor: rect ? 'transparent' : 'rgba(14, 12, 10, 0.74)' }}
      />

      {/* Glowing Spotlight Cutout around the highlighted control */}
      {rect && (
        <motion.div
          initial={false}
          animate={{
            left: spotLeft,
            top: spotTop,
            width: spotWidth,
            height: spotHeight,
          }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: 'spring', stiffness: 360, damping: 32 }
          }
          className="fixed pointer-events-none rounded-xl ring-2 ring-[#E7C86E]"
          style={{
            boxShadow:
              '0 0 0 9999px rgba(14, 12, 10, 0.74), 0 0 28px rgba(231, 200, 110, 0.55)',
          }}
        />
      )}

      {/* Floating Explanation Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={prefersReduced ? false : { opacity: 0, y: placeBelow ? 8 : -8, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          style={{
            left: cardLeft,
            top: cardTop,
            width: cardWidth,
          }}
          onClick={(e) => e.stopPropagation()}
          className="fixed z-[85] rounded-2xl border border-[var(--accent-border)] border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--bg-card)] p-4 shadow-2xl space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
              <Compass className="h-3 w-3" />
              <span>
                Intro · {stepIdx + 1} / {activeSteps.length}
              </span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-[var(--text-muted)] hover:bg-[var(--bg-panel)] hover:text-[var(--text-main)] cursor-pointer transition"
            >
              <span>Skip</span>
              <X className="h-3 w-3" />
            </button>
          </div>

          <div className="space-y-1">
            <h3 className="font-display text-[15px] font-extrabold text-[var(--text-main)] leading-snug">
              {currentStep.title[language]}
            </h3>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {currentStep.description[language]}
            </p>
          </div>

          {/* Progress Dots + Navigation */}
          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-1">
              {activeSteps.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  aria-label={`Tour step ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === stepIdx
                      ? 'w-4 bg-[var(--accent-primary)]'
                      : 'w-1.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {stepIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => i - 1)}
                  className="inline-flex h-8 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-2.5 text-xs font-semibold text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer transition"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  if (isLast) onClose()
                  else setStepIdx((i) => i + 1)
                }}
                className="inline-flex h-8 items-center gap-1 rounded-xl bg-[#E7C86E] px-3.5 text-xs font-bold text-[#191817] hover:bg-[#F2D682] shadow-xs cursor-pointer transition"
              >
                <span>{isLast ? 'Got it!' : 'Next'}</span>
                {isLast ? <Check className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
