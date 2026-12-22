import type { LocalizedString } from '../types/lesson'

export interface FaqItem {
  id: string
  question: LocalizedString
  answer: LocalizedString
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      tenglish: 'What is System Design?',
      en: 'What is System Design?',
    },
    answer: {
      tenglish:
        'System Design ante servers, databases, caches, load balancers, mariyu queues ni kalipi millions of users use chese fast & reliable software architecture plan cheyyadam.',
      en: 'System Design is the practice of combining servers, databases, caches, load balancers, and queues into an architecture that stays fast, scalable, and resilient for millions of users.',
    },
  },
  {
    id: 'faq-2',
    question: {
      tenglish: 'Who can use this platform?',
      en: 'Who can use this platform?',
    },
    answer: {
      tenglish:
        'College students, freshers, self-taught developers, mariyu backend/frontend interviews ki prepare ayye software engineers evaraina beginner-friendly ga nerchukovachu.',
      en: 'Students, career switchers, frontend/backend developers, and anyone preparing for software engineering interviews who wants intuitive visual mental models.',
    },
  },
  {
    id: 'faq-3',
    question: {
      tenglish: 'Do I need coding knowledge?',
      en: 'Do I need coding knowledge?',
    },
    answer: {
      tenglish:
        'Heavy coding avasaram ledu! Basic ga app, internet, browser ela work chestayo telisthe chaalu — visual animations & real-world analogies prathi concept ni easy ga cheptayi.',
      en: 'No advanced coding is required! Basic familiarity with how websites or mobile apps work is enough — every concept is taught visually using everyday analogies.',
    },
  },
  {
    id: 'faq-4',
    question: {
      tenglish: 'Are lessons free?',
      en: 'Are lessons free?',
    },
    answer: {
      tenglish:
        'Avunu! All 30 visual lessons, interactive playground, system design exercises, mariyu technical reference library completely free ga access cheyyochu.',
      en: 'Yes! All 30 interactive visual lessons, the architecture playground, system design challenges, and the reference library are completely free in the Community Lab.',
    },
  },
  {
    id: 'faq-5',
    question: {
      tenglish: 'How do animations work?',
      en: 'How do animations work?',
    },
    answer: {
      tenglish:
        'Prathi lesson 7 synchronized steps lo run avtundi. Orange packets requests ni, Teal responses ni, Green success ni, Red failures ni, mariyu Purple async background work ni live isometric diagram lo chupistayi.',
      en: 'Each lesson runs across 7 synchronized steps on an isometric canvas. Color-coded packets (Orange requests, Teal responses, Green success, Red failures, Purple async jobs) move along paths in sync with the explanation.',
    },
  },
  {
    id: 'faq-6',
    question: {
      tenglish: 'Can I use this for interviews?',
      en: 'Can I use this for interviews?',
    },
    answer: {
      tenglish:
        'Definitely! Day 01 fundamentals nundi Day 30 Netflix, WhatsApp, YouTube, Bit.ly lanti classic interview topics varaku tradeoffs, failure recovery, mariyu quiz checks cover ayyayi.',
      en: 'Absolutely. From core scaling trade-offs (SQL vs NoSQL, CAP, Sharding, Caching) to classic interview architectures (bit.ly, WhatsApp, Instagram, YouTube, Netflix), this lab builds real interview intuition.',
    },
  },
  {
    id: 'faq-7',
    question: {
      tenglish: 'Is progress saved?',
      en: 'Is progress saved?',
    },
    answer: {
      tenglish:
        'Yes! Mee completed steps, quiz scores, active lesson, theme, language choice, mariyu learning streak automatic ga mee browser LocalStorage lo save avtayi — eppudaina resume cheyyochu.',
      en: 'Yes! Your completed steps, quiz scores, last visited lesson, theme, language preference, and daily streak are automatically saved in LocalStorage so you can resume anytime.',
    },
  },
]

export interface CoreGuideItem {
  id: string
  badge: string
  title: string
  summary: LocalizedString
  highlights: string[]
  targetLessonId: string
}

export const CORE_GUIDES: CoreGuideItem[] = [
  {
    id: 'guide-colors',
    badge: 'VISUAL LANGUAGE',
    title: 'How to Read System Signals',
    summary: {
      tenglish: 'Every animation consistent color semantics use chestundi so okka look lo flow ardam avtundi.',
      en: 'Every diagram uses consistent signal colors so you can read system behavior at a glance.',
    },
    highlights: [
      'Orange = Client Requests & Routing',
      'Teal = Server Responses & Read Payloads',
      'Green = Cache Hits, Healthy Nodes & Commits',
      'Red = Overload, Timeouts & Node Crashes',
      'Purple = Background Queues & Async Replication',
    ],
    targetLessonId: 'day-01',
  },
  {
    id: 'guide-tradeoffs',
    badge: 'INTERVIEW FRAMEWORK',
    title: 'The 4-Step System Design Interview Loop',
    summary: {
      tenglish: 'Interview lo question adagagane direct boxes draw cheyyakunda ee 4 steps follow avvandi.',
      en: 'Never jump straight into drawing boxes in an interview — follow this structured 4-step engineering loop.',
    },
    highlights: [
      '1. Clarify Functional & Scale Requirements (DAU, Read/Write ratio)',
      '2. Design Core High-Level APIs & Data Model (SQL vs NoSQL)',
      '3. Add Bottleneck Breakers (Load Balancers, Redis Cache, Shards, Queues)',
      '4. Handle Failures & Edge Cases (SPOFs, Circuit Breakers, Observability)',
    ],
    targetLessonId: 'day-26',
  },
  {
    id: 'guide-scale',
    badge: 'SCALING CHEATSHEET',
    title: '10 Users to 10 Million Users Ladder',
    summary: {
      tenglish: 'Traffic perige koddi step-by-step architecture ela evolve avtundo quick mental ladder.',
      en: 'How a single-server side project evolves step-by-step into a globally distributed platform.',
    },
    highlights: [
      '100 Users: Single Server + SQL Database',
      '10K Users: Separate DB + B-Tree Indexes + CDN',
      '100K Users: Load Balancer + Stateless Replicas + Redis Cache',
      '1M+ Users: Read Replicas + Message Queues + Database Sharding',
    ],
    targetLessonId: 'day-17',
  },
]
