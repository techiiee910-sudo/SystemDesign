import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { Layers } from 'lucide-react'
import { AnimationStage } from './components/AnimationStage'
import { BelowFoldContent } from './components/BelowFoldContent'
import { CourseSidebar } from './components/CourseSidebar'
import { ExplanationPanel } from './components/ExplanationPanel'
import { LessonCard } from './components/LessonCard'
import { LessonPlayer } from './components/LessonPlayer'
import { Navbar } from './components/Navbar'
import { ProductTour } from './components/ProductTour'
import { CHAPTER_GROUPS } from './data/chapters'
import { ALL_LESSONS, getLessonById } from './data/lessons'
import { useLabStore } from './store/useLabStore'
import { playTone } from './utils/soundFx'

const PlaygroundCanvas = lazy(() =>
  import('./components/PlaygroundCanvas').then((m) => ({ default: m.PlaygroundCanvas }))
)
const ExercisesSection = lazy(() =>
  import('./components/ExercisesSection').then((m) => ({ default: m.ExercisesSection }))
)
const FlashcardsSection = lazy(() =>
  import('./components/FlashcardsSection').then((m) => ({ default: m.FlashcardsSection }))
)
const ReferenceLibrary = lazy(() =>
  import('./components/ReferenceLibrary').then((m) => ({ default: m.ReferenceLibrary }))
)
const ProgressTracker = lazy(() =>
  import('./components/ProgressTracker').then((m) => ({ default: m.ProgressTracker }))
)
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
)
const AboutSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.AboutSection }))
)
const PricingSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.PricingSection }))
)
const InterviewPrepSection = lazy(() =>
  import('./components/InterviewPrepSection').then((m) => ({ default: m.InterviewPrepSection }))
)

const SectionFallback: React.FC = () => (
  <div className="flex flex-1 items-center justify-center p-10">
    <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2.5 font-mono-code text-xs text-[var(--text-secondary)]">
      <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)] animate-pulse" />
      <span>Loading workspace...</span>
    </div>
  </div>
)

export const App: React.FC = () => {
  const {
    language,
    activeSection,
    setActiveSection,
    currentLessonId,
    currentStepIndex,
    isPlaying,
    playbackSpeed,
    replayNonce,
    autoAdvance,
    soundEnabled,
    searchOpen,
    setSearchOpen,
    mobileLessonsOpen,
    setMobileLessonsOpen,
    progress,
    applyUrlState,
    selectLesson,
    setStepIndex,
    togglePlaying,
    setPlaybackSpeed,
    triggerReplay,
  } = useLabStore()

  const [chapterFilter, setChapterFilter] = useState<string>('all')
  const [tourOpen, setTourOpen] = useState<boolean>(false)

  // Auto-open the spotlight walkthrough tour once for first-time visitors in Visual Lab
  useEffect(() => {
    if (activeSection !== 'lab') return
    try {
      if (localStorage.getItem('sdv_tour_seen_v1') === '1') return
    } catch {
      return
    }
    const timer = window.setTimeout(() => {
      setTourOpen(true)
    }, 650)
    return () => window.clearTimeout(timer)
  }, [activeSection])

  const handleCloseTour = useCallback(() => {
    try {
      localStorage.setItem('sdv_tour_seen_v1', '1')
    } catch {
      // ignore storage errors
    }
    setTourOpen(false)
  }, [])

  const handleStartTour = useCallback(() => {
    if (activeSection !== 'lab') {
      setActiveSection('lab')
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
    window.setTimeout(() => setTourOpen(true), 120)
  }, [activeSection, setActiveSection])

  // Lock page-level pinch-to-zoom on mobile/tablet everywhere EXCEPT inside [data-stage-zoom="true"]
  useEffect(() => {
    const isInsideZoomableStage = (target: EventTarget | null): boolean =>
      target instanceof Element && !!target.closest('[data-stage-zoom="true"]')

    const onGesture = (e: Event) => {
      if (window.innerWidth < 1024 && !isInsideZoomableStage(e.target)) {
        e.preventDefault()
      }
    }
    const onTouchMove = (e: TouchEvent) => {
      if (window.innerWidth < 1024 && e.touches.length > 1 && !isInsideZoomableStage(e.target)) {
        e.preventDefault()
      }
    }
    const onTouchEndResetX = () => {
      if (window.innerWidth < 1024 && window.scrollX !== 0) {
        window.scrollTo({ left: 0 })
      }
    }
    document.addEventListener('gesturestart', onGesture, { passive: false })
    document.addEventListener('gesturechange', onGesture, { passive: false })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('focusout', onTouchEndResetX)
    return () => {
      document.removeEventListener('gesturestart', onGesture)
      document.removeEventListener('gesturechange', onGesture)
      document.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('focusout', onTouchEndResetX)
    }
  }, [])

  const lesson = getLessonById(currentLessonId)
  const step = lesson.steps[currentStepIndex] ?? lesson.steps[0]
  const chapter = CHAPTER_GROUPS.find((c) => c.id === lesson.chapterId) ?? CHAPTER_GROUPS[0]
  const nextLesson = ALL_LESSONS.find((l) => l.day === lesson.day + 1)

  const handleStepChange = useCallback(
    (idx: number) => {
      const targetStep = lesson.steps[idx]
      if (!targetStep) return
      playTone('step', soundEnabled)
      setStepIndex(idx, lesson.steps.length, lesson.id, targetStep.id)
    },
    [lesson, setStepIndex, soundEnabled]
  )

  // Browser Back / Forward URL synchronization + Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onPopState = () => applyUrlState()
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen(!useLabStore.getState().searchOpen)
      }
    }
    window.addEventListener('popstate', onPopState)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('popstate', onPopState)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [applyUrlState, setSearchOpen])

  // Optional Auto-Advance through steps when enabled and playing
  useEffect(() => {
    if (activeSection !== 'lab' || !isPlaying || !autoAdvance) return
    if (currentStepIndex >= lesson.steps.length - 1) return

    const delayMs = Math.round(5500 / playbackSpeed)
    const timer = window.setTimeout(() => {
      handleStepChange(currentStepIndex + 1)
    }, delayMs)
    return () => window.clearTimeout(timer)
  }, [
    activeSection,
    isPlaying,
    autoAdvance,
    playbackSpeed,
    currentStepIndex,
    lesson.steps.length,
    handleStepChange,
  ])

  const filteredCurriculum =
    chapterFilter === 'all'
      ? ALL_LESSONS
      : ALL_LESSONS.filter((l) => l.chapterId === chapterFilter)

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
      {activeSection === 'lab' ? (
        <>
          {/* FULL-SCREEN 100dvh HERO WORKBENCH (Navbar + Interactive Stage + Explanation + Step Player) */}
          <div className="flex flex-col lg:h-dvh lg:min-h-[600px] lg:overflow-hidden">
            <Navbar onOpenSearch={() => setSearchOpen(true)} onStartTour={handleStartTour} />

            <section className="flex flex-1 flex-col lg:flex-row min-h-0 lg:overflow-hidden">
              {/* LEFT SIDEBAR: Fixed Desktop Course Navigation + Mobile Drawer */}
              <CourseSidebar
                mobileOpen={mobileLessonsOpen}
                onCloseMobile={() => setMobileLessonsOpen(false)}
              />

              {/* WORKBENCH GRID:
                  Mobile (< lg): LessonPlayer (compact step bar) -> Stage -> ExplanationPanel
                  Desktop (lg+): [Stage | ExplanationPanel] row 1, [LessonPlayer] full-width row 2 */}
              <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_380px] 2xl:grid-cols-[minmax(0,1fr)_410px] lg:grid-rows-[minmax(0,1fr)_auto] min-w-0 min-h-0">
                {/* LESSON PLAYER: Right under Toolbar on Mobile, Full-Width Bottom on Desktop */}
                <div className="order-1 lg:col-span-2 lg:row-start-2 min-w-0">
                  <LessonPlayer
                    lesson={lesson}
                    currentStepIndex={currentStepIndex}
                    onStepChange={handleStepChange}
                    onTogglePlay={togglePlaying}
                    onReplay={triggerReplay}
                  />
                </div>

                {/* CENTER COLUMN: Visualization */}
                <div className="order-2 lg:col-start-1 lg:row-start-1 flex flex-col min-w-0 min-h-0">
                  <AnimationStage
                    lesson={lesson}
                    chapterTitle={chapter.title}
                    step={step}
                    language={language}
                    isPlaying={isPlaying}
                    playbackSpeed={playbackSpeed}
                    replayNonce={replayNonce}
                    onTogglePlay={togglePlaying}
                    onReplay={triggerReplay}
                    onSpeedChange={setPlaybackSpeed}
                  />
                </div>

                {/* RIGHT COLUMN: Two Vertically Stacked Explanation Cards */}
                <div className="order-3 lg:col-start-2 lg:row-start-1 flex flex-col min-w-0 min-h-0 lg:overflow-hidden">
                  <ExplanationPanel
                    lesson={lesson}
                    step={step}
                    currentStepIndex={currentStepIndex}
                    totalSteps={lesson.steps.length}
                    language={language}
                    onStepChange={handleStepChange}
                    onNextLesson={nextLesson ? () => selectLesson(nextLesson.id, 0) : undefined}
                    nextLessonTopic={nextLesson ? `${nextLesson.dayLabel} · ${nextLesson.topic}` : undefined}
                  />
                </div>
              </div>
            </section>
          </div>

          {/* BELOW-HERO EDUCATIONAL CONTENT & CURRICULUM DIRECTORY */}
          <BelowFoldContent
            onOpenLessonInWorkbench={(lessonId) => {
              selectLesson(lessonId, 0)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            onSwitchSection={(sec) => {
              setActiveSection(sec)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          />
        </>
      ) : (
        <Navbar onOpenSearch={() => setSearchOpen(true)} onStartTour={handleStartTour} />
      )}

      {/* 30 LESSONS CATALOG VIEW */}
      {activeSection === 'lessons' && (
        <main id="lessons-catalog" className="flex-1 mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 space-y-5">
          <Suspense fallback={<SectionFallback />}>
            <ProgressTracker onResume={() => setActiveSection('lab')} />
          </Suspense>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-semibold uppercase tracking-wider text-[var(--accent-light)]">
                <Layers className="h-3.5 w-3.5" />
                COMPLETE 30-DAY CURRICULUM
              </div>
              <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
                All 30 System Design Lessons
              </h2>
            </div>

            <div className="flex w-full sm:w-auto items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap">
              <button
                type="button"
                onClick={() => setChapterFilter('all')}
                className={`shrink-0 rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer ${
                  chapterFilter === 'all'
                    ? 'bg-[var(--accent-primary)] text-[#191817]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                }`}
              >
                All 30
              </button>
              {CHAPTER_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setChapterFilter(g.id)}
                  className={`shrink-0 rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer ${
                    chapterFilter === g.id
                      ? 'bg-[var(--accent-primary)] text-[#191817]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]'
                  }`}
                >
                  {g.number}. {g.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCurriculum.map((item) => (
              <LessonCard
                key={item.id}
                lesson={item}
                language={language}
                isCompleted={!!progress[item.id]?.completed}
                isCurrent={item.id === currentLessonId}
                completedSteps={progress[item.id]?.completedStepIds?.length ?? 0}
                onSelect={(id) => selectLesson(id, 0)}
              />
            ))}
          </div>
        </main>
      )}

      {activeSection === 'playground' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <PlaygroundCanvas />
          </Suspense>
        </main>
      )}

      {activeSection === 'exercises' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <ExercisesSection />
          </Suspense>
        </main>
      )}

      {activeSection === 'reference' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <ReferenceLibrary />
          </Suspense>
        </main>
      )}

      {activeSection === 'flashcards' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <FlashcardsSection />
          </Suspense>
        </main>
      )}

      {activeSection === 'prep' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <InterviewPrepSection
              onOpenLesson={(lessonId) => selectLesson(lessonId, 0)}
              onNavigateSection={(sec) => setActiveSection(sec)}
            />
          </Suspense>
        </main>
      )}

      {activeSection === 'pricing' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <PricingSection onStartFree={() => setActiveSection('lab')} />
          </Suspense>
        </main>
      )}

      {activeSection === 'about' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <AboutSection onGoLab={() => setActiveSection('lab')} />
          </Suspense>
        </main>
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            onNavigateSection={(sec) => setActiveSection(sec)}
          />
        </Suspense>
      )}

      <ProductTour
        open={tourOpen}
        language={language}
        onClose={handleCloseTour}
      />
    </div>
  )
}

export default App
