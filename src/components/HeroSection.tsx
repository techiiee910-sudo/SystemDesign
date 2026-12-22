import React, { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import * as THREE from 'three'
import { ArrowRight, BookOpen, Cpu, Layers, Sparkles } from 'lucide-react'

interface HeroSectionProps {
  onStartLearning: () => void
  onExploreLessons: () => void
}

const ThreeAmbientBackdrop: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !containerRef.current) return
    const el = containerRef.current
    const width = el.clientWidth || 500
    const height = el.clientHeight || 380

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.z = 8

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    el.appendChild(renderer.domElement)

    // Wireframe rotating isometric cube nodes representing distributed cluster
    const group = new THREE.Group()
    const geo = new THREE.BoxGeometry(1.4, 1.4, 1.4)
    const edges = new THREE.EdgesGeometry(geo)
    const mat = new THREE.LineBasicMaterial({
      color: 0xe7c86e,
      transparent: true,
      opacity: 0.22,
    })
    const mainCube = new THREE.LineSegments(edges, mat)
    mainCube.position.set(0, 0, -1)
    group.add(mainCube)

    const smallGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5)
    const smallEdges = new THREE.EdgesGeometry(smallGeo)
    const smallMat = new THREE.LineBasicMaterial({
      color: 0xf6e39c,
      transparent: true,
      opacity: 0.18,
    })
    const satellite = new THREE.LineSegments(smallEdges, smallMat)
    satellite.position.set(2.4, 1.2, -1.5)
    group.add(satellite)
    scene.add(group)

    let rafId = 0
    const animate = () => {
      mainCube.rotation.x += 0.0025
      mainCube.rotation.y += 0.0035
      satellite.rotation.x -= 0.004
      satellite.rotation.y += 0.005
      renderer.render(scene, camera)
      rafId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      if (!el) return
      const w = el.clientWidth || width
      const h = el.clientHeight || height
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geo.dispose()
      edges.dispose()
      mat.dispose()
      smallGeo.dispose()
      smallEdges.dispose()
      smallMat.dispose()
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement)
      }
    }
  }, [reduced])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-65"
    />
  )
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartLearning,
  onExploreLessons,
}) => {
  const reduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)]">
      {/* Subtle blueprint grid */}
      <div className="lab-grid-bg pointer-events-none absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute -top-36 right-1/4 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E7C86E 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-16">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-xs font-medium text-[var(--accent-secondary)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono-code tracking-wide">INTERACTIVE ENGINEERING LAB</span>
          </div>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-main)] sm:text-5xl lg:text-[3.1rem] lg:leading-[1.12]">
            Understand How Real-World Systems{' '}
            <span className="text-[var(--accent-primary)]">Actually Work.</span>
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Stop memorizing system design concepts. Start visualizing how real applications
            work internally through interactive animations and real-world examples.
          </p>

          {/* 3 Feature Indicators */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <BookOpen className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <span className="text-xs font-semibold text-[var(--text-main)]">
                30 Interactive Lessons
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <Layers className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
              <span className="text-xs font-semibold text-[var(--text-main)]">
                Real-World Architecture
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <Cpu className="h-4 w-4 shrink-0 text-[var(--signal-success)]" />
              <span className="text-xs font-semibold text-[var(--text-main)]">
                Learn by Visualization
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onStartLearning}
              className="orange-glow inline-flex items-center gap-2 rounded-xl bg-[var(--accent-primary)] px-6 py-3 text-sm font-semibold text-[#191817] transition hover:bg-[var(--accent-primary-hover)] cursor-pointer"
            >
              Start Learning
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onExploreLessons}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3 text-sm font-semibold text-[var(--text-main)] transition hover:border-[var(--accent-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              Explore Lessons
            </button>
          </div>
        </div>

        {/* Right Animated Isometric Architecture Illustration */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 shadow-2xl orange-glow-soft">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5 mb-2 px-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E16C66]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F6E39C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#65B995]" />
                <span className="ml-2 font-mono-code text-[11px] text-[var(--text-secondary)]">
                  live-architecture-preview.svg
                </span>
              </div>
              <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono-code text-[10px] font-semibold text-[var(--accent-secondary)]">
                LIVE SIMULATION
              </span>
            </div>

            <div className="relative lab-grid-bg-fine rounded-xl bg-[var(--bg-stage)] overflow-hidden">
              <ThreeAmbientBackdrop />
              <svg
                viewBox="0 0 640 370"
                className="relative z-10 w-full h-auto"
                role="img"
                aria-label="Isometric architecture animation showing User Laptop, API Gateway, Servers, Redis Cache, and Database"
              >
                {/* Connections */}
                <path d="M 95 195 L 220 195" stroke="#4F4740" strokeWidth="2" />
                <path d="M 220 195 Q 300 135 375 115" fill="none" stroke="#E7C86E" strokeWidth="2" strokeDasharray="6 4" />
                <path d="M 220 195 Q 300 255 375 275" fill="none" stroke="#4F4740" strokeWidth="2" />
                <path d="M 375 115 L 530 95" stroke="#E7C86E" strokeWidth="2" />
                <path d="M 375 115 L 530 235" stroke="#4F4740" strokeWidth="2" />
                <path d="M 375 275 L 530 235" stroke="#4F4740" strokeWidth="2" />

                {/* 1. User Laptop */}
                <g transform="translate(88, 195)">
                  <polygon points="0,-6 40,14 0,34 -40,14" fill="#25211F" stroke="#E7C86E" strokeWidth="1.4" />
                  <polygon points="-24,-22 8,-7 8,12 -24,-3" fill="#191817" stroke="#F6E39C" strokeWidth="1.5" />
                  <line x1="-17" y1="-11" x2="1" y2="-2" stroke="#F6E39C" strokeWidth="1.5" />
                  <text x="0" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F4EEE8">
                    User Laptop
                  </text>
                </g>

                {/* 2. API Gateway */}
                <g transform="translate(222, 195)">
                  <polygon points="0,-24 28,-10 0,4 -28,-10" fill="#322C28" stroke="#E7C86E" strokeWidth="1.6" />
                  <polygon points="-28,-10 0,4 0,24 -28,10" fill="#25211F" stroke="#E7C86E" strokeWidth="1.4" />
                  <polygon points="28,-10 0,4 0,24 28,10" fill="#1C1A19" stroke="#E7C86E" strokeWidth="1.4" />
                  <text x="0" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F4EEE8">
                    API Gateway
                  </text>
                </g>

                {/* 3. Server Node A (lights up) */}
                <motion.g
                  transform="translate(375, 115)"
                  animate={reduced ? undefined : { opacity: [0.85, 1, 0.85] }}
                  transition={{ repeat: Infinity, duration: 2.2 }}
                >
                  <polygon points="0,-28 24,-16 0,-4 -24,-16" fill="#352B25" stroke="#F6E39C" strokeWidth="1.6" />
                  <polygon points="-24,-16 0,-4 0,22 -24,10" fill="#26211E" stroke="#F6E39C" strokeWidth="1.4" />
                  <polygon points="24,-16 0,-4 0,22 24,10" fill="#1D1A18" stroke="#F6E39C" strokeWidth="1.4" />
                  <circle cx="10" cy="4" r="2.6" fill="#65B995" />
                  <text x="0" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F4EEE8">
                    App Server 1
                  </text>
                </motion.g>

                {/* 4. Server Node B */}
                <g transform="translate(375, 275)">
                  <polygon points="0,-26 24,-14 0,-2 -24,-14" fill="#2C2724" stroke="#685E56" strokeWidth="1.4" />
                  <polygon points="-24,-14 0,-2 0,22 -24,10" fill="#24201D" stroke="#685E56" strokeWidth="1.3" />
                  <polygon points="24,-14 0,-2 0,22 24,10" fill="#1B1917" stroke="#685E56" strokeWidth="1.3" />
                  <circle cx="10" cy="5" r="2.4" fill="#F6E39C" />
                  <text x="0" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F4EEE8">
                    App Server 2
                  </text>
                </g>

                {/* 5. Cache Hit glowing orange */}
                <motion.g
                  transform="translate(532, 95)"
                  animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2.0 }}
                >
                  <ellipse cx="0" cy="14" rx="34" ry="12" fill="rgba(231,200,110,0.32)" style={{ filter: 'blur(6px)' }} />
                  <polygon points="0,-26 26,-13 0,0 -26,-13" fill="#38301B" stroke="#F6E39C" strokeWidth="1.8" />
                  <polygon points="-26,-13 0,0 0,20 -26,7" fill="#2B2516" stroke="#F6E39C" strokeWidth="1.4" />
                  <polygon points="26,-13 0,0 0,20 26,7" fill="#221D12" stroke="#F6E39C" strokeWidth="1.4" />
                  <polygon points="2,-19 -6,-12 0,-11 -3,-5 6,-13 0,-14" fill="#F6E39C" />
                  <text x="0" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F6E39C">
                    Cache HIT ⚡
                  </text>
                </motion.g>

                {/* 6. Database cylinder rotating subtly */}
                <g transform="translate(532, 238)">
                  <path d="M-24,-6 L-24,18 A24,10 0 0,0 24,18 L24,-6 Z" fill="#24201E" stroke="#65B995" strokeWidth="1.5" />
                  <ellipse cx="0" cy="-6" rx="24" ry="10" fill="#2C2724" stroke="#65B995" strokeWidth="1.5" />
                  <path d="M-24,-18 L-24,-7 A24,10 0 0,0 24,-7 L24,-18 Z" fill="#1E1B19" stroke="#65B995" strokeWidth="1.5" />
                  <ellipse cx="0" cy="-18" rx="24" ry="10" fill="#322C28" stroke="#65B995" strokeWidth="1.5" />
                  <motion.ellipse
                    cx="0"
                    cy="-18"
                    rx="13"
                    ry="5"
                    fill="none"
                    stroke="#65B995"
                    strokeWidth="1.3"
                    strokeDasharray="5 4"
                    animate={reduced ? undefined : { rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                  />
                  <text x="0" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F4EEE8">
                    Database
                  </text>
                </g>

                {/* Animated Request Packet (Orange): Laptop -> Gateway -> Server 1 -> Cache */}
                {!reduced && (
                  <motion.g
                    animate={{
                      x: [95, 220, 375, 530],
                      y: [195, 195, 115, 95],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                  >
                    <circle r="7" fill="#F6E39C" />
                    <rect x="-24" y="-22" width="48" height="14" rx="7" fill="#191817" stroke="#F6E39C" />
                    <text x="0" y="-12" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#F6E39C">
                      REQ
                    </text>
                  </motion.g>
                )}

                {/* Animated Response Packet (Teal): Cache -> Server 1 -> Gateway -> Laptop */}
                {!reduced && (
                  <motion.g
                    animate={{
                      x: [530, 375, 220, 95],
                      y: [95, 115, 195, 195],
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{ repeat: Infinity, duration: 2.6, delay: 1.3, ease: 'easeInOut' }}
                  >
                    <circle r="7" fill="#4EC0B6" />
                    <rect x="-26" y="-22" width="52" height="14" rx="7" fill="#191817" stroke="#4EC0B6" />
                    <text x="0" y="-12" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#4EC0B6">
                      200 OK
                    </text>
                  </motion.g>
                )}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
