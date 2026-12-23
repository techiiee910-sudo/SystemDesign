import React, { useState } from 'react'
import {
  BookOpen,
  Braces,
  ChevronDown,
  Compass,
  Flame,
  Globe,
  Languages,
  Layers,
  Lock,
  LogOut,
  Moon,
  PanelLeftOpen,
  Play,
  Search,
  Sun,
  User,
  X,
  Zap,
} from 'lucide-react'
import { ALL_LESSONS } from '../data/lessons'
import { useLabStore } from '../store/useLabStore'

interface NavbarProps {
  onOpenSearch: () => void
  onStartTour?: () => void
}

type TopNavTab = 'lab' | 'lessons' | 'prep' | 'about' | 'pricing'

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onStartTour,
}) => {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    activeSection,
    setActiveSection,
    setMobileLessonsOpen,
    prepUnlocked,
    streakDays,
    progress,
    userName,
    signInDemoGoogle,
    signOut,
  } = useLabStore()

  const completedCount = ALL_LESSONS.filter((l) => progress[l.id]?.completed).length

  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [demoName, setDemoName] = useState('Neeli Ganesh')
  const [demoEmail, setDemoEmail] = useState('learner@systemdesign.dev')

  const isInsideLab =
    activeSection === 'lab' ||
    activeSection === 'playground' ||
    activeSection === 'exercises' ||
    activeSection === 'reference' ||
    activeSection === 'flashcards'

  const activeTopTab: TopNavTab = isInsideLab
    ? 'lab'
    : activeSection === 'prep'
    ? 'prep'
    : activeSection === 'about'
    ? 'about'
    : activeSection === 'pricing'
    ? 'pricing'
    : 'lessons'

  const handleTopNav = (tab: TopNavTab) => {
    if (tab === 'lab') setActiveSection('lab')
    else if (tab === 'prep') setActiveSection('prep')
    else if (tab === 'about') setActiveSection('about')
    else if (tab === 'pricing') setActiveSection('pricing')
    else if (tab === 'lessons') setActiveSection('lessons')
  }

  return (
    <>
      <div className="shrink-0 bg-[var(--bg-main)]">
        {/* 1. TOP HEADER – Clean Mobile Two-Tier Nav + Desktop Header */}
        <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]/95 backdrop-blur-md">
          <div className="flex h-[52px] sm:h-[54px] items-center justify-between gap-2 px-3 sm:px-5">
            {/* Left: Brand Logo */}
            <div className="flex flex-1 items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setActiveSection('lab')}
                className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0 cursor-pointer"
              >
                <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#231F18] border border-[#63532B] shadow-[0_0_12px_rgba(231,200,110,0.28)]">
                  <img
                    src="https://ik.imagekit.io/w3msiyg469/System_Design_Visualized_Logo_LightYellow.jpg"
                    alt="System Design Visualized logo"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="truncate font-display text-[13.5px] font-extrabold tracking-tight text-[var(--text-main)] sm:text-base">
                  System Design <span className="text-[var(--accent-light)]">Visualized</span>
                </span>
              </button>
            </div>

            {/* Center Navigation (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSection('lab')}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeTopTab === 'lab'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                Visual Lab
              </button>
              <button
                type="button"
                onClick={() => handleTopNav('lessons')}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'lessons'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                Curriculum
              </button>
              <button
                type="button"
                data-tour="interview-prep"
                onClick={() => handleTopNav('prep')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'prep'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                {!prepUnlocked && <Lock className="h-3 w-3 text-[var(--accent-light)]" />}
                <span>Interview Prep</span>
              </button>
              <button
                type="button"
                onClick={() => handleTopNav('about')}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'about'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                Mission
              </button>
            </nav>

            {/* Right: Progress (md+) + Compact Profile Action */}
            <div className="flex items-center gap-2 shrink-0">
              <div
                className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[var(--accent-light)]"
                title="Completed lessons & streak"
              >
                <Flame className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span>{completedCount}/30</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>{streakDays}d</span>
              </div>

              {userName ? (
                <div
                  data-tour="profile-btn"
                  className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs shadow-xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--signal-success-bg)] text-[10px] font-extrabold text-[var(--signal-success)]">
                    {userName.trim()[0]?.toUpperCase() || 'U'}
                  </span>
                  <span className="max-w-[78px] sm:max-w-[96px] truncate font-semibold text-[var(--text-main)]">
                    {userName.split(' ')[0]}
                  </span>
                  <button
                    type="button"
                    onClick={signOut}
                    className="text-[var(--text-muted)] hover:text-[var(--signal-error)] cursor-pointer transition"
                    title="Sign out"
                    aria-label="Sign out"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  data-tour="profile-btn"
                  onClick={() => setAuthModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-bold text-[var(--text-main)] dark:border-[#63532B] dark:bg-[#2C2617] dark:text-[#F5F0EA] shadow-xs transition hover:border-[var(--accent-primary)] hover:bg-[#F3E9CF] dark:hover:bg-[#38301D] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                >
                  <User className="h-3.5 w-3.5 text-[var(--accent-light)]" />
                  <span>Profile</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile Primary Nav Strip (Unified Segmented Pill Bar) */}
          <nav className="flex lg:hidden mx-2.5 mb-2 items-center justify-between gap-0.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] p-1 shadow-xs">
            {(
              [
                ['lab', 'Visual Lab'],
                ['lessons', 'Curriculum'],
                ['prep', 'Interview Prep'],
                ['about', 'Mission'],
              ] as [TopNavTab, string][]
            ).map(([tab, label]) => {
              const isActive = activeTopTab === tab
              return (
                <button
                  key={tab}
                  type="button"
                  data-tour={tab === 'prep' ? 'interview-prep' : undefined}
                  onClick={() => handleTopNav(tab)}
                  className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg px-1.5 py-1.5 text-[11.5px] transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'border border-[var(--accent-border)] bg-[var(--bg-card)] text-[var(--text-main)] font-extrabold shadow-xs dark:bg-[#302918] dark:text-[#F6E39C]'
                      : 'border border-transparent font-medium text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                  }`}
                >
                  {tab === 'prep' && !prepUnlocked && (
                    <Lock className="h-2.5 w-2.5 shrink-0 text-[var(--accent-light)]" />
                  )}
                  <span>{label}</span>
                </button>
              )
            })}
          </nav>
        </header>

        {/* 2. TOOLBAR – Sleek Mobile Action Dock + Full Desktop Toolbar */}
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]/80 px-2.5 py-2 sm:px-5 lg:min-h-[48px] flex items-center justify-between gap-2">
          {/* Mobile Toolbar Left: Lessons & Course Drawer Button */}
          <button
            type="button"
            data-tour="lessons-nav"
            onClick={() => setMobileLessonsOpen(true)}
            className="inline-flex md:hidden h-9 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] pl-1.5 pr-2.5 text-xs font-bold text-[var(--text-main)] shadow-xs hover:border-[var(--accent-primary)] active:scale-[0.97] transition cursor-pointer"
            aria-label="Open 30 lessons menu"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)]">
              <PanelLeftOpen className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            </span>
            <span>Lessons</span>
            <span className="rounded-md bg-[var(--bg-panel)] border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono-code text-[10px] font-bold text-[var(--accent-light)]">
              30
            </span>
          </button>

          {/* Mobile Toolbar Right: Tour + Search + Language + Theme Pill Dock */}
          <div className="inline-flex md:hidden items-center gap-0.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-0.5 shadow-xs ml-auto">
            {onStartTour && (
              <>
                <button
                  type="button"
                  onClick={onStartTour}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--accent-light)] hover:bg-[var(--bg-panel)] transition cursor-pointer"
                  aria-label="Start interactive app tour"
                  title="Quick intro tour"
                >
                  <Compass className="h-4 w-4" />
                </button>
                <span className="h-4 w-px bg-[var(--border-subtle)]" />
              </>
            )}

            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-panel)] hover:text-[var(--accent-light)] transition cursor-pointer"
              aria-label="Search lessons"
              title="Search topics"
            >
              <Search className="h-4 w-4" />
            </button>

            <span className="h-4 w-px bg-[var(--border-subtle)]" />

            <button
              type="button"
              data-tour="language-toggle"
              onClick={() => setLanguage(language === 'en' ? 'tenglish' : 'en')}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 font-mono-code text-[11.5px] font-bold text-[var(--text-main)] hover:bg-[var(--bg-panel)] transition cursor-pointer"
              aria-label="Toggle language"
              title="Switch EN / Tenglish"
            >
              <Languages className="h-3.5 w-3.5 text-[var(--signal-response)]" />
              <span>{language === 'en' ? 'EN' : 'TE'}</span>
            </button>

            <span className="h-4 w-px bg-[var(--border-subtle)]" />

            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8 w-8.5 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-panel)] hover:text-[var(--accent-light)] transition cursor-pointer"
              aria-label="Toggle theme"
              title="Switch theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[var(--accent-light)]" />
              ) : (
                <Moon className="h-4 w-4 text-[#6949B8]" />
              )}
            </button>
          </div>

          {/* Desktop/Tablet Left Mode Tabs */}
          <div
            data-tour="workspace-tools"
            className="hidden md:flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {(
              [
                { id: 'lab', label: 'Tutorials', icon: BookOpen },
                { id: 'playground', label: 'Playground', icon: Play },
                { id: 'exercises', label: 'Exercises', icon: Braces },
                { id: 'reference', label: 'Reference', icon: Layers },
                { id: 'flashcards', label: 'Flashcards', icon: Zap },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeSection === id
              const isFlashcards = id === 'flashcards'
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveSection(id)}
                  className={`inline-flex shrink-0 items-center justify-center md:justify-start gap-1.5 md:gap-2 rounded-lg md:rounded-md px-2.5 md:px-3.5 py-1.5 text-[11.5px] md:text-[13px] transition cursor-pointer ${
                    isFlashcards
                      ? active
                        ? 'border border-[#6949B8] bg-[#6949B8] text-white font-bold dark:border-[#D4C2F8] dark:bg-[#AD8DF0] dark:text-[#191817] shadow-[0_0_14px_rgba(173,141,240,0.42)]'
                        : 'border border-[#6949B8]/45 bg-[#6949B8]/12 text-[#53359E] font-semibold dark:border-[#AD8DF0]/50 dark:bg-[#AD8DF0]/16 dark:text-[#DFD0FC] hover:bg-[#6949B8]/20 dark:hover:bg-[#AD8DF0]/26'
                      : active
                      ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] font-medium dark:bg-[#302918] dark:text-[#F5F0EA]'
                      : 'border border-transparent font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <Icon
                    className={`h-3.5 w-3.5 md:h-4 md:w-4 shrink-0 ${
                      isFlashcards
                        ? active
                          ? 'text-white dark:text-[#191817]'
                          : 'text-[#6949B8] dark:text-[#AD8DF0]'
                        : active
                        ? 'text-[var(--accent-light)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <span className="whitespace-nowrap">{label}</span>
                  {isFlashcards && (
                    <span
                      className={`rounded px-1.5 py-0.2 font-mono-code text-[9.5px] font-bold uppercase tracking-wide ${
                        active
                          ? 'bg-white/20 text-white dark:bg-[#191817]/18 dark:text-[#191817]'
                          : 'bg-[#6949B8]/18 text-[#53359E] dark:bg-[#AD8DF0]/22 dark:text-[#E5D8FD]'
                      }`}
                    >
                      Revise
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Controls (Desktop & Tablet — mobile controls live in the sticky top header) */}
          <div className="hidden md:flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex h-8.5 flex-1 sm:flex-none sm:w-56 md:w-60 items-center justify-between gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 sm:px-3 text-xs sm:text-[13px] text-[var(--text-muted)] hover:border-[var(--accent-primary)] transition cursor-pointer"
            >
              <span className="flex items-center gap-2 truncate">
                <Search className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                <span className="truncate">Search topics...</span>
              </span>
              <kbd className="hidden sm:inline-block rounded border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-1.5 py-0.5 font-mono-code text-[10px] text-[var(--text-secondary)]">
                ⌘K
              </kbd>
            </button>

            {/* Language Selector Dropdown */}
            <div className="relative shrink-0" data-tour="language-toggle">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
                aria-label="Select language"
              >
                <Globe className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
                <span>{language === 'en' ? 'EN' : 'Tenglish'}</span>
                <ChevronDown className="h-3 w-3 text-[var(--text-muted)]" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-1 w-32 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] py-1 shadow-xl z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('tenglish')
                      setLangOpen(false)
                    }}
                    className={`flex w-full items-center justify-between px-3 py-1.5 text-xs cursor-pointer ${
                      language === 'tenglish'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-light)] font-semibold'
                        : 'text-[var(--text-main)] hover:bg-[var(--bg-panel)]'
                    }`}
                  >
                    <span>Tenglish</span>
                    {language === 'tenglish' && <span>✓</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLanguage('en')
                      setLangOpen(false)
                    }}
                    className={`flex w-full items-center justify-between px-3 py-1.5 text-xs cursor-pointer ${
                      language === 'en'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent-light)] font-semibold'
                        : 'text-[var(--text-main)] hover:bg-[var(--bg-panel)]'
                    }`}
                  >
                    <span>EN (English)</span>
                    {language === 'en' && <span>✓</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] transition cursor-pointer"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            {onStartTour && (
              <button
                type="button"
                onClick={onStartTour}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 text-xs font-semibold text-[var(--accent-light)] hover:border-[var(--accent-primary)] transition cursor-pointer"
                title="Replay interactive intro tour"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Tour</span>
              </button>
            )}
          </div>
        </div>

        {/* 3. MOBILE 5-TOOL WORKSPACE GRID (All 5 visible cleanly with zero horizontal clipping) */}
        {isInsideLab && (
          <div className="md:hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)] px-2.5 py-1.5">
            <div data-tour="workspace-tools" className="grid grid-cols-5 gap-1">
              {(
                [
                  {
                    id: 'lab',
                    label: 'Tutorials',
                    icon: BookOpen,
                    activeBox: 'border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F6E39C]',
                    iconTint: 'text-[var(--accent-light)]',
                  },
                  {
                    id: 'playground',
                    label: 'Playground',
                    icon: Play,
                    activeBox: 'border-[#4EC0B6]/50 bg-[var(--signal-response-bg)] text-[#145E58] dark:text-[#8CE6DE]',
                    iconTint: 'text-[var(--signal-response)]',
                  },
                  {
                    id: 'exercises',
                    label: 'Exercises',
                    icon: Braces,
                    activeBox: 'border-[#4EA6D6]/50 bg-[#4EA6D6]/14 text-[#165D87] dark:text-[#8ED0F5]',
                    iconTint: 'text-[#398EC0] dark:text-[#6EC5F2]',
                  },
                  {
                    id: 'reference',
                    label: 'Reference',
                    icon: Layers,
                    activeBox: 'border-[#65B995]/50 bg-[var(--signal-success-bg)] text-[#185A40] dark:text-[#9BE2C3]',
                    iconTint: 'text-[var(--signal-success)]',
                  },
                  {
                    id: 'flashcards',
                    label: 'Flashcards',
                    icon: Zap,
                    activeBox: 'border-[#6949B8] bg-[#6949B8] text-white dark:border-[#D4C2F8] dark:bg-[#AD8DF0] dark:text-[#191817]',
                    iconTint: 'text-[#6949B8] dark:text-[#AD8DF0]',
                  },
                ] as const
              ).map(({ id, label, icon: Icon, activeBox, iconTint }) => {
                const active = activeSection === id
                const isFlashcards = id === 'flashcards'
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveSection(id)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl border py-1.5 px-1 transition active:scale-[0.97] cursor-pointer ${
                      active
                        ? `${activeBox} font-bold shadow-xs`
                        : isFlashcards
                        ? 'border-[#6949B8]/35 bg-[#6949B8]/8 text-[#53359E] font-semibold dark:border-[#AD8DF0]/35 dark:bg-[#AD8DF0]/12 dark:text-[#DFD0FC]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-card)] font-medium text-[var(--text-secondary)]'
                    }`}
                  >
                    <Icon
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active
                          ? isFlashcards
                            ? 'text-white dark:text-[#191817]'
                            : iconTint
                          : iconTint
                      }`}
                    />
                    <span className="truncate max-w-full text-[10px] leading-none tracking-tight">
                      {label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Sign in Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <form
            onSubmit={(e) => {
              e.preventDefault()
              ;(document.activeElement as HTMLElement | null)?.blur()
              signInDemoGoogle(
                demoName.trim() || 'Learner',
                demoEmail.trim() || 'learner@demo.dev'
              )
              setAuthModalOpen(false)
            }}
            className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                Sync Lab Progress
              </h3>
              <button
                type="button"
                onClick={() => {
                  ;(document.activeElement as HTMLElement | null)?.blur()
                  setAuthModalOpen(false)
                }}
                className="rounded p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mb-4">
              Sign in with a local learner profile. Your completed steps, quiz scores, and streak remain saved in LocalStorage.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  value={demoName}
                  onChange={(e) => setDemoName(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-2 text-base sm:text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">
                  Google Email
                </label>
                <input
                  type="email"
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-2 text-base sm:text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  ;(document.activeElement as HTMLElement | null)?.blur()
                  setAuthModalOpen(false)
                }}
                className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-bold text-[#191817] hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                Continue
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
