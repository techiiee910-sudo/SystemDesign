import React, { useState } from 'react'
import {
  BookOpen,
  Braces,
  ChevronDown,
  Flame,
  Globe,
  Layers,
  LogOut,
  Menu,
  Moon,
  Play,
  Search,
  Sun,
  X,
  Zap,
} from 'lucide-react'
import { ALL_LESSONS } from '../data/lessons'
import { useLabStore, type ActiveSection } from '../store/useLabStore'

interface NavbarProps {
  onOpenSearch: () => void
}

type TopNavTab = 'lab' | 'guides' | 'lessons' | 'faq' | 'about' | 'pricing'

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
}) => {
  const {
    theme,
    toggleTheme,
    language,
    setLanguage,
    activeSection,
    setActiveSection,
    streakDays,
    progress,
    userName,
    signInDemoGoogle,
    signOut,
  } = useLabStore()

  const completedCount = ALL_LESSONS.filter((l) => progress[l.id]?.completed).length

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
    : activeSection === 'guides'
    ? 'guides'
    : activeSection === 'faq'
    ? 'faq'
    : activeSection === 'about'
    ? 'about'
    : activeSection === 'pricing'
    ? 'pricing'
    : 'lessons'

  const handleTopNav = (tab: TopNavTab) => {
    setMobileMenuOpen(false)
    if (tab === 'lab') setActiveSection('lab')
    else if (tab === 'guides') setActiveSection('guides')
    else if (tab === 'faq') setActiveSection('faq')
    else if (tab === 'about') setActiveSection('about')
    else if (tab === 'pricing') setActiveSection('pricing')
    else if (tab === 'lessons') setActiveSection('lessons')
  }

  return (
    <>
      <div className="lg:sticky lg:top-0 lg:z-40 bg-[var(--bg-main)]">
        {/* 1. TOP HEADER – Sticky on Mobile & Desktop */}
        <header className="sticky top-0 z-40 lg:static h-[56px] sm:h-[60px] border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]/95 backdrop-blur-md">
          <div className="flex h-full items-center justify-between gap-2 px-3 sm:px-5">
            {/* Left: 3D Cube Logo + Brand */}
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setActiveSection('lab')}
                className="flex items-center gap-2 sm:gap-2.5 text-left min-w-0 cursor-pointer"
              >
                <div className="flex h-7 w-7 sm:h-7.5 sm:w-7.5 shrink-0 items-center justify-center rounded-lg bg-[#231F18] border border-[#63532B]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <polygon
                      points="12,2 21,7 21,17 12,22 3,17 3,7"
                      stroke="#F6E39C"
                      strokeWidth="1.9"
                      fill="#E7C86E"
                      fillOpacity="0.32"
                    />
                    <polyline points="3,7 12,12 21,7" stroke="#F5F0EA" strokeWidth="1.6" />
                    <line x1="12" y1="12" x2="12" y2="22" stroke="#F5F0EA" strokeWidth="1.6" />
                  </svg>
                </div>
                <span className="truncate font-display text-[14px] font-bold tracking-tight text-[var(--text-main)] sm:text-base">
                  System Design Visualized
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
                Interactive Lab
              </button>
              <button
                type="button"
                onClick={() => handleTopNav('guides')}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'guides'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                Core Guides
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
                30 Lessons
              </button>
              <button
                type="button"
                onClick={() => handleTopNav('faq')}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'faq'
                    ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                FAQ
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
                About
              </button>
            </nav>

            {/* Right: Mobile Search/Theme quick buttons + Desktop Progress/Pricing/Sign-in */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <div
                className="hidden md:inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[var(--accent-light)]"
                title="Completed lessons & streak"
              >
                <Flame className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                <span>{completedCount}/30</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>{streakDays}d</span>
              </div>

              <button
                type="button"
                onClick={() => handleTopNav('pricing')}
                className={`hidden lg:inline-block text-[13px] font-medium transition cursor-pointer ${
                  activeSection === 'pricing'
                    ? 'text-[var(--accent-light)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
                }`}
              >
                Pricing
              </button>

              {userName ? (
                <div className="hidden sm:flex items-center gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-[13px]">
                  <span className="h-2 w-2 rounded-full bg-[var(--signal-success)]" />
                  <span className="max-w-[96px] truncate font-medium text-[var(--text-main)]">
                    {userName.split(' ')[0]}
                  </span>
                  <button
                    type="button"
                    onClick={signOut}
                    className="text-[var(--text-muted)] hover:text-[var(--signal-error)] cursor-pointer"
                    title="Sign out"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="hidden sm:inline-flex items-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[12.5px] font-semibold text-[var(--text-main)] dark:border-[#63532B] dark:bg-[#2C2617] dark:text-[#F5F0EA] transition hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  Sign in with Google
                </button>
              )}

              {/* Quick Mobile Controls: Search + 1-Tap Language + Theme + Menu */}
              <button
                type="button"
                onClick={onOpenSearch}
                className="flex md:hidden h-8.5 w-8.5 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] cursor-pointer"
                aria-label="Search lessons"
              >
                <Search className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setLanguage(language === 'en' ? 'tenglish' : 'en')}
                className="flex md:hidden h-8.5 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 font-mono-code text-[11px] font-semibold text-[var(--accent-light)] hover:border-[var(--accent-primary)] cursor-pointer"
                aria-label="Toggle language"
                title="Switch EN / Tenglish"
              >
                {language === 'en' ? 'EN' : 'TE'}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex md:hidden h-8.5 w-8.5 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-main)] cursor-pointer"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="flex lg:hidden h-8.5 w-8.5 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-main)] hover:border-[var(--accent-primary)] cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Slide-Down Menu Drawer (Docked right under sticky top header) */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] px-3.5 py-3.5 shadow-2xl space-y-3">
              <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs">
                <span className="flex items-center gap-1.5 font-mono-code font-semibold text-[var(--accent-light)]">
                  <Flame className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  Progress: {completedCount}/30 lessons
                </span>
                <span className="font-mono-code text-[var(--text-secondary)]">
                  {streakDays}d streak
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ['lab', 'Interactive Lab'],
                    ['lessons', '30 Lessons'],
                    ['flashcards', 'Flashcards'],
                    ['guides', 'Core Guides'],
                    ['faq', 'FAQ'],
                    ['about', 'About'],
                    ['pricing', 'Pricing'],
                  ] as [ActiveSection, string][]
                ).map(([sec, label]) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setActiveSection(sec)
                      setMobileMenuOpen(false)
                    }}
                    className={`rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition cursor-pointer ${
                      sec === 'flashcards'
                        ? activeSection === sec
                          ? 'border border-[#AD8DF0] bg-[#6949B8] text-white dark:bg-[#AD8DF0] dark:text-[#191817]'
                          : 'border border-[#6949B8]/45 bg-[#6949B8]/12 text-[#53359E] dark:border-[#AD8DF0]/50 dark:bg-[#AD8DF0]/16 dark:text-[#DFD0FC]'
                        : activeSection === sec
                        ? 'border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA]'
                        : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {userName ? (
                <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-xs">
                  <span className="flex items-center gap-2 font-medium text-[var(--text-main)]">
                    <span className="h-2 w-2 rounded-full bg-[var(--signal-success)]" />
                    Signed in as {userName}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      signOut()
                      setMobileMenuOpen(false)
                    }}
                    className="font-semibold text-[var(--signal-error)] cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setAuthModalOpen(true)
                  }}
                  className="w-full rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2.5 text-center text-xs font-semibold text-[var(--text-main)] dark:border-[#63532B] dark:bg-[#2C2617] dark:text-[#F5F0EA] cursor-pointer"
                >
                  Sign in with Google
                </button>
              )}
            </div>
          )}
        </header>

        {/* 2. SECONDARY TITLE BAR – Desktop & Tablet (Hidden on small phones to save space) */}
        <div className="hidden md:flex border-b border-[var(--border-subtle)] bg-[var(--bg-main)] px-5 py-2.5 lg:min-h-[74px] items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[20px] lg:text-[21px] font-bold tracking-tight text-[var(--text-main)] leading-tight">
              Interactive System Design Visualization
            </h1>
            <p className="mt-0.5 text-[13px] text-[var(--text-secondary)] leading-snug">
              Explore 30 animated lessons and understand how real-world applications work internally.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="shrink-0 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-medium text-[var(--accent-light)] dark:border-[#63532B] dark:bg-[#292315] dark:text-[#F6E39C]">
              30 Interactive Lessons
            </span>
            <span className="shrink-0 rounded-full border border-[#4EC0B6]/40 bg-[var(--signal-response-bg)] px-3.5 py-1 text-xs font-medium text-[var(--signal-response)]">
              Real-World Examples
            </span>
            <span className="hidden lg:inline-block shrink-0 rounded-full border border-[#65B995]/40 bg-[var(--signal-success-bg)] px-3.5 py-1 text-xs font-medium text-[var(--signal-success)]">
              Learn Visually
            </span>
          </div>
        </div>

        {/* 3. TOOLBAR – Compact Mode Tabs on Mobile, Full Toolbar on Tablet/Desktop */}
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] px-2.5 py-1.5 sm:px-5 md:py-2 lg:min-h-[54px] flex items-center justify-between gap-2">
          {/* Left Mode Tabs (Scrollable on tiny phones, clean inline tabs on md+) */}
          <div className="flex w-full md:w-auto items-center gap-1 md:gap-1.5 overflow-x-auto no-scrollbar">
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
            <div className="relative shrink-0">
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
          </div>
        </div>
      </div>

      {/* Sign in Modal */}
      {authModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-base font-bold text-[var(--text-main)]">
                Sync Lab Progress
              </h3>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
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
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-1.5 text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-primary)]"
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
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-main)] px-3 py-1.5 text-sm text-[var(--text-main)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="rounded-md border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  signInDemoGoogle(
                    demoName.trim() || 'Learner',
                    demoEmail.trim() || 'learner@demo.dev'
                  )
                  setAuthModalOpen(false)
                }}
                className="rounded-md bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
