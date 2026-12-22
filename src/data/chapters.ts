import type { ChapterGroup } from '../types/lesson'

export const CHAPTER_GROUPS: ChapterGroup[] = [
  {
    id: 'fundamentals',
    number: '01',
    title: 'System Design Fundamentals',
    description: 'Core mental models: clients, servers, scaling basics, and monoliths vs microservices.',
  },
  {
    id: 'communication',
    number: '02',
    title: 'Communication & Networking',
    description: 'How requests find servers securely through DNS, HTTPS, REST APIs, Auth, and Rate Limits.',
  },
  {
    id: 'databases',
    number: '03',
    title: 'Architecture & Databases',
    description: 'Storing billions of records reliably with SQL/NoSQL, Indexing, Replication, Sharding, and ACID.',
  },
  {
    id: 'performance',
    number: '04',
    title: 'Performance & Scalability',
    description: 'Handling massive traffic spikes via Caching, Redis, Message Queues, Load Balancing, and CDNs.',
  },
  {
    id: 'distributed',
    number: '05',
    title: 'Distributed Systems',
    description: 'Keeping multi-server systems reliable under failures using CAP, Circuit Breakers, and Observability.',
  },
  {
    id: 'real-world',
    number: '06',
    title: 'Real-World System Design',
    description: 'End-to-end architecture blueprints for bit.ly, WhatsApp, Instagram, YouTube, and Netflix.',
  },
]
