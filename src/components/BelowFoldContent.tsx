import React, { useState } from 'react'
import {
  ArrowUpRight,
  ChevronDown,
  Cpu,
  Keyboard,
  Layers,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react'
import { CHAPTER_GROUPS } from '../data/chapters'
import { ALL_LESSONS } from '../data/lessons'
import { useLabStore, type ActiveSection } from '../store/useLabStore'

interface BelowFoldContentProps {
  onOpenLessonInWorkbench: (lessonId: string) => void
  onSwitchSection: (section: ActiveSection) => void
}

const FEATURED_GUIDES = [
  {
    id: 'day-02',
    meta: 'Fundamentals · 7 steps',
    title: 'Client-Server Architecture',
    desc: 'Watch how Chrome opens YouTube through requests, servers, and metadata databases step by step.',
  },
  {
    id: 'day-03',
    meta: 'Networking · 7 steps',
    title: 'DNS, HTTP & HTTPS Visualization',
    desc: 'Trace domain-to-IP phonebook lookups and see why TLS encryption protects passwords on public WiFi.',
  },
  {
    id: 'day-09',
    meta: 'Databases · 7 steps',
    title: 'Database Sharding Visualization',
    desc: 'See how 1.4 billion records split cleanly across horizontal shards using hash-based shard keys.',
  },
  {
    id: 'day-11',
    meta: 'Performance · 7 steps',
    title: 'Redis In-Memory & Tatkal Locks',
    desc: 'Understand sub-millisecond RAM reads, atomic DECR counters, and TTL locks under burst traffic.',
  },
  {
    id: 'day-16',
    meta: 'Scalability · 7 steps',
    title: 'Load Balancing Visualization',
    desc: 'Compare Round Robin, Least Connections, and automatic health-check failover across server pools.',
  },
  {
    id: 'day-20',
    meta: 'Distributed · 7 steps',
    title: 'CAP Theorem (CP vs AP)',
    desc: 'Observe what happens when a network partition hits an ATM vs a social feed counter.',
  },
  {
    id: 'day-23',
    meta: 'Resilience · 7 steps',
    title: 'Circuit Breaker Pattern',
    desc: 'Follow Closed, Open, and Half-Open states that isolate failing dependencies before threads exhaust.',
  },
  {
    id: 'day-30',
    meta: 'Real-World · 7 steps',
    title: 'Netflix Global Streaming Design',
    desc: 'Explore how the AWS Control Plane pairs with ISP Open Connect appliances to deliver 4K video.',
  },
]

const SHORTCUT_ROWS = [
  {
    key: '→ (Right Arrow)',
    action: 'Advance to the next system design visualization step or phase',
  },
  {
    key: '← (Left Arrow)',
    action: 'Step backward to replay the previous state transition',
  },
  {
    key: 'Space',
    action: 'Pause or resume the live isometric packet animation',
  },
  {
    key: 'R',
    action: 'Replay the current step animation from frame zero',
  },
  {
    key: '⌘K / Ctrl+K',
    action: 'Open instant full-text search across all 30 System Design lessons',
  },
]

const DETAILED_FAQS = [
  {
    q: 'What is System Design Visualization, and how does System Design Visualized work?',
    a: 'System Design Visualization animates the internal mechanics of scalable software—such as API Gateways, Load Balancers, Redis Caches, Database Shards, Message Queues, and Circuit Breakers—so learners watch state transitions directly. System Design Visualized includes 30 interactive isometric lessons across 6 chapters running 100% locally in your browser.',
  },
  {
    q: 'Is this System Design Visualization platform free, and do I need an account?',
    a: 'Yes. All 30 interactive lessons, the Architecture Playground, System Design Exercises, and the Technical Reference Library are free in your browser with no account or paywall required.',
  },
  {
    q: 'Which topics are covered in the 30-day System Design curriculum?',
    a: 'It covers 6 complete chapters: 01 System Design Fundamentals, 02 Communication & Networking (DNS, HTTPS, REST, Auth, Rate Limiting, CDN), 03 Architecture & Databases (SQL/NoSQL, Indexing, Replication, Sharding, ACID), 04 Performance & Scalability (Caching, Redis, Queues, Sync/Async, Load Balancing), 05 Distributed Systems (CAP, Consistency vs Availability, Fault Tolerance, Circuit Breaker, Observability), and 06 Real-World System Design (URL Shortener, WhatsApp, Instagram Feed, YouTube, Netflix).',
  },
  {
    q: 'Which languages are supported inside the workbench?',
    a: 'System Design Visualized currently supports English (EN) and Tenglish (simple Telugu-English mix written in English letters) with full content for every lesson, step, insight card, and quiz. Use the language selector in the toolbar to switch instantly without losing your current step.',
  },
  {
    q: 'Does it support keyboard shortcuts, mobile devices, and progress saving?',
    a: 'Yes. Use Right/Left Arrow keys to move through steps, Space to play/pause, R to replay, and Cmd+K / Ctrl+K to search all 30 lessons. Your completed lessons, steps, quiz scores, theme, language, and streak are saved automatically in browser LocalStorage.',
  },
  {
    q: 'Do I need prior backend engineering knowledge to start?',
    a: 'No. Chapter 01 starts from first principles—what System Design is, how a browser talks to a server, and how DNS and REST APIs work—using everyday analogies like smart cities, toll plazas, and house MCB breakers.',
  },
  {
    q: 'Can System Design Visualized help me prepare for software engineering interviews?',
    a: 'Yes. Each lesson walks through real-world problems, core architecture, internal working, failure scenarios, trade-offs, and a 3-question quiz, culminating in full blueprints for bit.ly, WhatsApp, Instagram, YouTube, and Netflix.',
  },
  {
    q: 'What order should I study the 30 lessons in?',
    a: 'Follow Days 01 to 30 sequentially: Fundamentals → Communication → Databases → Performance → Distributed Systems → Real-World Case Studies. Each 7-step lesson takes around 8–12 minutes in a single sitting.',
  },
]

export const BelowFoldContent: React.FC<BelowFoldContentProps> = ({
  onOpenLessonInWorkbench,
  onSwitchSection,
}) => {
  const { language } = useLabStore()
  const [openFaqIdx, setOpenFaqIdx] = useState<number>(0)
  const [mobileGuideOpen, setMobileGuideOpen] = useState(false)
  const [openChapterMobile, setOpenChapterMobile] = useState<string>('fundamentals')

  return (
    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)]">
      {/* 1. COMPACT SIMULATOR CALLOUT STRIP (Matching "What happens when you run cat hello.txt?") */}
      <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-nav)]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 sm:gap-4 px-4 py-4 sm:px-6">
          <div className="space-y-0.5 max-w-2xl">
            <div className="font-display text-sm font-bold text-[var(--text-main)]">
              What happens when 100,000 users open your app at once?
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              Run a request with a cold cache, then toggle on Redis Cache & Async Queue. Watch when servers hit disk storage and when they skip it in 1ms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSwitchSection('playground')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[#F3E9CF] text-[#211D1B] dark:bg-[#302918] dark:text-[#F5F0EA] px-3.5 py-2 text-xs font-semibold hover:bg-[var(--accent-primary)] hover:text-[#191817] transition cursor-pointer"
            >
              <span>Try the Architecture Playground</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <span className="text-[11px] text-[var(--text-muted)]">
              See It. Know It. · All 30 lessons free
            </span>
          </div>
        </div>
      </div>

      {/* MAIN EDITORIAL BODY CONTAINER */}
      <div className="mx-auto max-w-[1160px] px-3.5 py-7 sm:px-6 sm:py-12 space-y-8 sm:space-y-14">
        {/* MOBILE COLLAPSIBLE GUIDE TRIGGER (keeps mobile fast & focused on interactive cards) */}
        <div className="md:hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileGuideOpen((v) => !v)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer"
          >
            <div>
              <div className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--accent-light)]">
                PLATFORM OVERVIEW
              </div>
              <div className="font-display text-sm font-bold text-[var(--text-main)]">
                How System Design Visualized Works
              </div>
            </div>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[var(--accent-light)] transition-transform ${
                mobileGuideOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {mobileGuideOpen && (
            <div className="border-t border-[var(--border-subtle)] px-4 py-3.5 space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <p>
                Every core building block—API Gateways, Load Balancers, Redis Caches, Database Shards, Message Queues, and Circuit Breakers—is rendered as an interactive animation in your browser.
              </p>
              <p>
                Pick any lesson from <strong className="text-[var(--text-main)]">30 Lessons</strong> above, switch between <strong className="text-[var(--text-main)]">Isometric SVG</strong> and <strong className="text-[var(--text-main)]">3D Orbit</strong>, toggle <strong className="text-[var(--text-main)]">TE / EN</strong> anytime, and test your knowledge on Step 7.
              </p>
            </div>
          )}
        </div>

        {/* 2. WHAT IS SYSTEM DESIGN VISUALIZATION (Desktop & Tablet) */}
        <section className="hidden md:block space-y-4 max-w-4xl">
          <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[var(--text-main)]">
            What Is System Design Visualization on System Design Visualized?
          </h2>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            System design visualization turns the invisible, concurrent traffic happening inside modern applications into clear, step-by-step visual mechanics. On <strong className="text-[var(--text-main)]">System Design Visualized</strong>, every core building block—Clients, API Gateways, Load Balancers, App Servers, Redis Caches, Database Replicas, Shards, Message Queues, CDNs, and Circuit Breakers—is rendered as a synchronized isometric animation directly in your browser.
          </p>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Traditional textbooks explain caching, database sharding, CAP theorem, and microservices with static boxes and arrows that freeze a dynamic system into one frame. System Design Visualized solves that problem by animating each state transition step by step. You can trace a DNS lookup, watch an orange request miss cache and warm Redis, and observe how a Load Balancer reroutes traffic the instant a server node crashes.
          </p>
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Every module runs 100% locally in your browser with zero installation, zero registration, and zero paywalls. Across <strong className="text-[var(--text-main)]">6 structured chapters and 30 animated lessons</strong>, the platform takes you from Day 01 fundamentals to designing bit.ly, WhatsApp, Instagram, YouTube, and Netflix.
          </p>
        </section>

        {/* 3. HOW TO USE STEP BY STEP + SHORTCUTS TABLE (Desktop & Tablet) */}
        <section className="hidden md:block space-y-5">
          <h2 className="font-display text-2xl font-bold text-[var(--text-main)]">
            How to Use the System Design Visualized Workbench Step by Step
          </h2>
          <p className="text-[15px] text-[var(--text-secondary)]">
            You can launch any architecture visualization in seconds using the interactive workbench at the top of this page:
          </p>

          <ol className="space-y-2.5 text-[15px] text-[var(--text-secondary)] list-decimal pl-5">
            <li>
              <strong className="text-[var(--text-main)]">Pick a chapter or lesson</strong> from the left sidebar (or tap the sidebar button on mobile) to switch among all 30 animated lessons.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Scrub through the isometric animation</strong> using the bottom stepper bar (`1`–`7`), Play/Pause, speed selector (`0.5x`–`2x`), or keyboard shortcuts so requests and responses advance at your pace.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Follow the synchronized explanation rail</strong> next to the stage—every step pairs live animation with Tenglish or English narratives, an Insight card, and a 5-point learning checklist.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Search any architecture topic</strong> immediately by pressing <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono-code text-xs text-[var(--text-main)]">⌘K</kbd> / <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-card)] px-1.5 py-0.5 font-mono-code text-xs text-[var(--text-main)]">Ctrl+K</kbd> to jump to Redis, Sharding, CAP, Kafka, or Netflix.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Switch languages or themes</strong> anytime using the globe selector (`Tenglish` / `EN`) and the light/dark toggle in the toolbar.
            </li>
          </ol>

          {/* Keyboard Shortcuts Table */}
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)]">
            <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] px-3.5 sm:px-4 py-2.5 text-xs font-semibold text-[var(--text-main)]">
              <Keyboard className="h-3.5 w-3.5 text-[var(--accent-light)]" />
              <span>Workbench Keyboard Shortcuts</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                    <th className="px-3 sm:px-4 py-2.5 font-mono-code font-semibold w-32 sm:w-44">Shortcut</th>
                    <th className="px-3 sm:px-4 py-2.5 font-semibold">Action in System Design Visualized</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]/70">
                  {SHORTCUT_ROWS.map((row) => (
                    <tr key={row.key}>
                      <td className="px-3 sm:px-4 py-2.5 font-mono-code font-semibold text-[var(--accent-light)] whitespace-nowrap">
                        {row.key}
                      </td>
                      <td className="px-3 sm:px-4 py-2.5 text-[var(--text-secondary)]">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. CORE TOPICS COVERED (Desktop & Tablet) */}
        <section className="hidden md:block space-y-4">
          <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
            Core Topics Covered by This System Design Visualization Lab
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Rather than offering isolated static diagrams, System Design Visualized connects every layer of backend architecture inside one unified environment:
          </p>
          <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-main)]">Fundamentals & Microservices:</strong> Watch how small apps evolve into smart-city architectures, compare{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-02')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Client-Server Architecture
              </button>{' '}
              and trace independent{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-05')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Monolithic vs Microservices
              </button>{' '}
              scaling.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Networking, REST & Security:</strong> Trace domain lookups in{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-03')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                DNS, HTTP & HTTPS
              </button>
              , UPI JSON payloads in REST APIs, AuthN vs AuthZ, Token Bucket Rate Limiting, and global{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-18')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                CDN Edge Caching
              </button>.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Databases, Indexing & Sharding:</strong> Compare SQL vs NoSQL, jump straight to rows with B-Tree Indexing, replicate reads for live cricket traffic, partition 1.4B rows via{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-09')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Database Sharding
              </button>
              , and enforce{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-24')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                ACID Properties
              </button>.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Caching, Queues & Load Balancing:</strong> Cut latency 100x with{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-10')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Caching
              </button>{' '}
              and{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-11')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Redis
              </button>
              , decouple order pipelines with Message Queues, and distribute traffic via Load Balancing.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Distributed Resilience & Real-World Systems:</strong> Master{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-20')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                CAP Theorem
              </button>
              , Circuit Breakers, Observability, and full architectures for{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-27')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                WhatsApp
              </button>
              , YouTube, and{' '}
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-30')} className="text-[var(--accent-light)] underline decoration-[var(--accent-border)] hover:text-[var(--accent-primary)] cursor-pointer">
                Netflix
              </button>.
            </li>
          </ul>
        </section>

        {/* 5. EXAMPLE WALKTHROUGH (Desktop & Tablet) */}
        <section className="hidden md:block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-3">
          <div className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-[var(--accent-light)]">
            <Zap className="h-3.5 w-3.5" />
            EXAMPLE WALKTHROUGH: FROM USER REQUEST TO 1MS CACHE HIT
          </div>
          <h3 className="font-display text-lg font-bold text-[var(--text-main)]">
            Watch How Caching Eliminates Database Bottlenecks
          </h3>
          <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            Select <button type="button" onClick={() => onOpenLessonInWorkbench('day-10')} className="text-[var(--accent-light)] underline cursor-pointer">Day 10 · Caching</button> directly in the workbench above:
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-main)]">Starting state:</strong> Thousands of map users query the exact same location coordinates directly against slow disk storage (`~120ms`).
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Live visualization:</strong> Request #1 misses RAM, fetches from the Geo Database, and warms Redis with a TTL. Request #2 hits RAM directly and returns in `1ms` with zero database load.
            </li>
            <li>
              <strong className="text-[var(--text-main)]">Immediate study takeaway:</strong> The explanation cards clarify cache-aside logic, why TTL prevents stale data, and when LRU eviction clears space.
            </li>
          </ul>
        </section>

        {/* 6. DEEP-DIVE SYSTEM DESIGN GUIDES GRID */}
        <section id="deep-dive-guides" className="space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
              Deep-Dive System Design Visualization Guides
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Jump directly into the most-studied system design concepts and architectures, complete with 7 animated steps and interactive quizzes.
            </p>
          </div>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 pb-1 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-3.5 sm:overflow-visible sm:pb-0">
            {FEATURED_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => onOpenLessonInWorkbench(g.id)}
                className="min-w-[250px] sm:min-w-0 snap-start flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-left transition hover:border-[var(--accent-primary)] hover:bg-[var(--bg-panel)] cursor-pointer group"
              >
                <div className="space-y-2">
                  <div className="font-mono-code text-[11px] font-medium text-[var(--accent-light)]">
                    {g.meta}
                  </div>
                  <h3 className="font-display text-sm font-bold text-[var(--text-main)] group-hover:text-[var(--accent-light)] transition">
                    {g.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {g.desc}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-[var(--border-subtle)]/70 flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)] group-hover:text-[var(--accent-light)]">
                  <span>Open in Workbench</span>
                  <Play className="h-3 w-3" />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 7. COMPLETE 6 CHAPTERS, 30 ANIMATED LESSONS DIRECTORY */}
        <section id="curriculum-directory" className="space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-[var(--accent-light)]">
              <Layers className="h-3.5 w-3.5" />
              COMPLETE CURRICULUM DIRECTORY
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
              Complete System Design Visualized Curriculum: 6 Chapters, 30 Animated Lessons
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Select any lesson below to load its interactive isometric visualization directly inside the workbench above.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-6">
            {CHAPTER_GROUPS.map((group) => {
              const lessons = ALL_LESSONS.filter((l) => l.chapterId === group.id)
              const isMobileOpen = openChapterMobile === group.id
              return (
                <div
                  key={group.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenChapterMobile((prev) => (prev === group.id ? '' : group.id))
                    }
                    className="flex w-full items-center justify-between gap-2 text-left md:pointer-events-none cursor-pointer md:cursor-default"
                  >
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-mono-code text-sm font-bold text-[var(--accent-light)] shrink-0">
                        {group.number}
                      </span>
                      <h3 className="font-display text-[15px] sm:text-base font-bold text-[var(--text-main)] truncate">
                        {group.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {lessons.length} lessons
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 md:hidden text-[var(--accent-light)] transition-transform ${
                          isMobileOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>
                  <p className={`${isMobileOpen ? 'block' : 'hidden'} md:block text-xs text-[var(--text-secondary)]`}>
                    {group.description}
                  </p>

                  <div
                    className={`${
                      isMobileOpen ? 'grid' : 'hidden'
                    } md:grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 pt-1`}
                  >
                    {lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onOpenLessonInWorkbench(lesson.id)}
                        className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 text-left transition hover:border-[var(--accent-primary)] cursor-pointer group"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-semibold text-[var(--text-main)] group-hover:text-[var(--accent-light)]">
                            {lesson.dayLabel} · {lesson.topic}
                          </div>
                          <div className="truncate text-xs text-[var(--text-muted)]">
                            {lesson.example}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono-code text-[11px] text-[var(--text-secondary)]">
                          7 steps
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* 8. FREQUENTLY ASKED QUESTIONS */}
        <section id="below-faq" className="space-y-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--text-main)] sm:text-2xl">
              Frequently Asked Questions About System Design Visualized
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Answers about how the interactive workbench works: topics covered, study order, interview prep, bilingual Tenglish/English support, and local privacy.
            </p>
          </div>

          <div className="space-y-2">
            {DETAILED_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left cursor-pointer"
                  >
                    <span className="font-display text-sm font-semibold text-[var(--text-main)]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[var(--accent-light)] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[var(--border-subtle)] px-4 py-3 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* 9. REFERENCE-STYLE COMPACT FOOTER */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-nav)] py-8">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-md space-y-2">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[var(--accent-light)]" />
                <span className="font-display text-sm font-bold text-[var(--text-main)]">
                  System Design Visualized
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                Free interactive system design visualization with 30 animated lessons across 6 core chapters in English & Tenglish, running 100% in your browser.
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--text-secondary)]">
              <button type="button" onClick={() => onOpenLessonInWorkbench('day-01')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Interactive Tool
              </button>
              <button type="button" onClick={() => onSwitchSection('playground')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Playground
              </button>
              <button type="button" onClick={() => onSwitchSection('exercises')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Exercises
              </button>
              <button type="button" onClick={() => onSwitchSection('reference')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Reference
              </button>
              <button type="button" onClick={() => onSwitchSection('guides')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Core Guides
              </button>
              <button type="button" onClick={() => onSwitchSection('pricing')} className="hover:text-[var(--accent-light)] cursor-pointer">
                Pricing
              </button>
              <button type="button" onClick={() => onSwitchSection('about')} className="hover:text-[var(--accent-light)] cursor-pointer">
                About
              </button>
              <button type="button" onClick={() => onSwitchSection('faq')} className="hover:text-[var(--accent-light)] cursor-pointer">
                FAQ
              </button>
            </div>
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>© 2026 System Design Visualized</span>
              <span className="text-[var(--border-strong)]">·</span>
              <span>
                Created by <strong className="font-semibold text-[var(--accent-light)]">Neeli Ganesh</strong>
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-[var(--accent-light)]" />
              30 free lessons · No sign-up to learn · {language === 'tenglish' ? 'Tenglish + English' : 'English + Tenglish'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
