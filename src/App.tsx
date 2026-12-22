import React, { useCallback, useState } from 'react'
import { Layers } from 'lucide-react'
import { AnimationStage } from './components/AnimationStage'
import { BelowFoldContent } from './components/BelowFoldContent'
import { CourseSidebar } from './components/CourseSidebar'
import { ExercisesSection } from './components/ExercisesSection'
import { ExplanationPanel } from './components/ExplanationPanel'
import {
  AboutSection,
  CoreGuidesSection,
  FaqSection,
  PricingSection,
} from './components/InfoSections'
import { LessonCard } from './components/LessonCard'
import { LessonPlayer } from './components/LessonPlayer'
import { Navbar } from './components/Navbar'
import { PlaygroundCanvas } from './components/PlaygroundCanvas'
import { ProgressTracker } from './components/ProgressTracker'
import { ReferenceLibrary } from './components/ReferenceLibrary'
import { SearchModal } from './components/SearchModal'
import { CHAPTER_GROUPS } from './data/chapters'
import { ALL_LESSONS, getLessonById } from './data/lessons'
import { useLabStore } from './store/useLabStore'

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
    searchOpen,
    setSearchOpen,
    mobileLessonsOpen,
    setMobileLessonsOpen,
    progress,
    selectLesson,
    setStepIndex,
    togglePlaying,
    setPlaybackSpeed,
    triggerReplay,
  } = useLabStore()

  const [chapterFilter, setChapterFilter] = useState<string>('all')

  const lesson = getLessonById(currentLessonId)
  const step = lesson.steps[currentStepIndex] ?? lesson.steps[0]
  const chapter = CHAPTER_GROUPS.find((c) => c.id === lesson.chapterId) ?? CHAPTER_GROUPS[0]
  const nextLesson = ALL_LESSONS.find((l) => l.day === lesson.day + 1)

  const handleStepChange = useCallback(
    (idx: number) => {
      const targetStep = lesson.steps[idx]
      if (!targetStep) return
      setStepIndex(idx, lesson.steps.length, lesson.id, targetStep.id)
    },
    [lesson, setStepIndex]
  )

  const filteredCurriculum =
    chapterFilter === 'all'
      ? ALL_LESSONS
      : ALL_LESSONS.filter((l) => l.chapterId === chapterFilter)

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileSidebar={() => setMobileLessonsOpen(true)}
      />

      {/* MAIN WORKSPACE */}
      {activeSection === 'lab' && (
        <>
          <section className="flex flex-col lg:flex-row lg:h-[calc(100vh-187px)] lg:min-h-[590px] lg:overflow-hidden">
            {/* LEFT SIDEBAR: Fixed 280px Course Navigation */}
            <CourseSidebar
              mobileOpen={mobileLessonsOpen}
              onCloseMobile={() => setMobileLessonsOpen(false)}
            />

            {/* CENTER + RIGHT + BOTTOM PLAYER */}
            <div className="flex flex-1 flex-col min-w-0 min-h-0">
              <div className="flex flex-1 flex-col lg:flex-row min-h-0 lg:overflow-hidden">
                {/* CENTER COLUMN: Visualization */}
                <div className="flex flex-1 flex-col min-w-0 min-h-0">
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
                <ExplanationPanel
                  lesson={lesson}
                  step={step}
                  totalSteps={lesson.steps.length}
                  language={language}
                  onNextLesson={nextLesson ? () => selectLesson(nextLesson.id, 0) : undefined}
                  nextLessonTopic={nextLesson ? `${nextLesson.dayLabel} · ${nextLesson.topic}` : undefined}
                />
              </div>

              {/* BOTTOM LESSON PLAYER – FULL WORKSPACE WIDTH */}
              <LessonPlayer
                lesson={lesson}
                currentStepIndex={currentStepIndex}
                onStepChange={handleStepChange}
                onTogglePlay={togglePlaying}
                onReplay={triggerReplay}
              />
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
          <ProgressTracker onResume={() => setActiveSection('lab')} />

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

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setChapterFilter('all')}
                className={`rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer ${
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
                  className={`rounded-md px-3 py-1.5 font-mono-code text-xs font-semibold cursor-pointer ${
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
          <PlaygroundCanvas />
        </main>
      )}

      {activeSection === 'exercises' && (
        <main className="flex-1">
          <ExercisesSection />
        </main>
      )}

      {activeSection === 'reference' && (
        <main className="flex-1">
          <ReferenceLibrary />
        </main>
      )}

      {activeSection === 'guides' && (
        <main className="flex-1">
          <CoreGuidesSection />
        </main>
      )}

      {activeSection === 'pricing' && (
        <main className="flex-1">
          <PricingSection onStartFree={() => setActiveSection('lab')} />
        </main>
      )}

      {activeSection === 'faq' && (
        <main className="flex-1">
          <FaqSection />
        </main>
      )}

      {activeSection === 'about' && (
        <main className="flex-1">
          <AboutSection onGoLab={() => setActiveSection('lab')} />
        </main>
      )}

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigateSection={(sec) => setActiveSection(sec)}
      />
    </div>
  )
}

export default App
