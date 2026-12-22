import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { ChevronRight, Layers, PanelLeftOpen } from 'lucide-react'
import { AnimationStage } from './components/AnimationStage'
import { BelowFoldContent } from './components/BelowFoldContent'
import { CourseSidebar } from './components/CourseSidebar'
import { ExplanationPanel } from './components/ExplanationPanel'
import { LessonCard } from './components/LessonCard'
import { LessonPlayer } from './components/LessonPlayer'
import { Navbar } from './components/Navbar'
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
const CoreGuidesSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.CoreGuidesSection }))
)
const FaqSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.FaqSection }))
)
const AboutSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.AboutSection }))
)
const PricingSection = lazy(() =>
  import('./components/InfoSections').then((m) => ({ default: m.PricingSection }))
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
    document.addEventListener('gesturestart', onGesture, { passive: false })
    document.addEventListener('gesturechange', onGesture, { passive: false })
    document.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => {
      document.removeEventListener('gesturestart', onGesture)
      document.removeEventListener('gesturechange', onGesture)
      document.removeEventListener('touchmove', onTouchMove)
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
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* MAIN WORKSPACE */}
      {activeSection === 'lab' && (
        <>
          <section className="flex flex-col lg:flex-row lg:h-[calc(100vh-187px)] lg:min-h-[590px] lg:overflow-hidden">
            {/* LEFT SIDEBAR: Fixed 240px/256px Desktop Course Navigation + Mobile Drawer */}
            <CourseSidebar
              mobileOpen={mobileLessonsOpen}
              onCloseMobile={() => setMobileLessonsOpen(false)}
            />

            {/* MOBILE/TABLET QUICK LESSON SWITCHER BAR */}
            <div className="flex lg:hidden items-center justify-between gap-2.5 border-b border-[var(--accent-border)]/40 bg-[var(--bg-nav)] px-3 py-2">
              <button
                type="button"
                onClick={() => setMobileLessonsOpen(true)}
                className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
              >
                <span className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)]">
                  <PanelLeftOpen className="h-3.5 w-3.5 text-[var(--accent-light)]" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono-code text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-light)] truncate">
                    {chapter.number}. {chapter.title} · {lesson.dayLabel}
                  </div>
                  <div className="truncate font-display text-xs font-bold text-[var(--text-main)]">
                    {lesson.topic}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setMobileLessonsOpen(true)}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#E7C86E] px-3 py-1.5 font-mono-code text-[11px] font-bold text-[#191817] shadow-[0_0_14px_rgba(231,200,110,0.35)] ring-1 ring-[#F6E39C]/70 hover:bg-[#F2D682] active:scale-[0.98] transition cursor-pointer"
              >
                <span>30 Lessons</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#191817] stroke-[2.5]" />
              </button>
            </div>

            {/* WORKBENCH GRID:
                Mobile (< lg): Stage -> Player -> ExplanationPanel
                Desktop (lg+): [Stage | ExplanationPanel] row 1, [LessonPlayer] full-width row 2 */}
            <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_325px] xl:grid-cols-[minmax(0,1fr)_355px] lg:grid-rows-[minmax(0,1fr)_auto] min-w-0 min-h-0">
              {/* CENTER COLUMN: Visualization */}
              <div className="order-1 lg:col-start-1 lg:row-start-1 flex flex-col min-w-0 min-h-0">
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

              {/* LESSON PLAYER: Right under Stage on Mobile, Full-Width Bottom on Desktop */}
              <div className="order-2 lg:col-span-2 lg:row-start-2 min-w-0">
                <LessonPlayer
                  lesson={lesson}
                  currentStepIndex={currentStepIndex}
                  onStepChange={handleStepChange}
                  onTogglePlay={togglePlaying}
                  onReplay={triggerReplay}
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

      {activeSection === 'guides' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <CoreGuidesSection />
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

      {activeSection === 'faq' && (
        <main className="flex-1">
          <Suspense fallback={<SectionFallback />}>
            <FaqSection />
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
    </div>
  )
}

export default App
