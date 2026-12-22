import React, { useState } from 'react'
import { Award, CheckCircle2, Download, Flame, Play, RotateCcw, Share2, Trophy } from 'lucide-react'
import { CHAPTER_GROUPS } from '../data/chapters'
import { ALL_LESSONS, getLessonById } from '../data/lessons'
import { useLabStore } from '../store/useLabStore'

interface ProgressTrackerProps {
  onResume: () => void
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ onResume }) => {
  const { currentLessonId, progress, streakDays, userName, resetProgress } = useLabStore()
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [downloadingCard, setDownloadingCard] = useState(false)

  const completedLessons = ALL_LESSONS.filter((l) => progress[l.id]?.completed).length
  const totalPct = Math.round((completedLessons / ALL_LESSONS.length) * 100)

  const totalStepsCompleted = Object.values(progress).reduce(
    (sum, p) => sum + (p.completedStepIds?.length ?? 0),
    0
  )

  const quizEntries = Object.values(progress).filter((p) => typeof p.quizScore === 'number')
  const avgQuizPct =
    quizEntries.length > 0
      ? Math.round(
          (quizEntries.reduce((s, p) => s + (p.quizScore ?? 0) / (p.quizTotal || 3), 0) /
            quizEntries.length) *
            100
        )
      : 0

  const currentLesson = getLessonById(currentLessonId)
  const currentStepIdx = progress[currentLessonId]?.lastStepIndex ?? 0

  const chapterMilestones = CHAPTER_GROUPS.map((g) => {
    const list = ALL_LESSONS.filter((l) => l.chapterId === g.id)
    const done = list.filter((l) => progress[l.id]?.completed).length
    return {
      id: g.id,
      number: g.number,
      shortTitle: g.title.split(' ')[0] === 'Real-World' ? 'Real-World' : g.title.split('&')[0].trim(),
      done,
      total: list.length,
      mastered: list.length > 0 && done === list.length,
    }
  })

  const handleDownloadCard = async () => {
    if (downloadingCard) return
    setDownloadingCard(true)
    try {
      const canvas = document.createElement('canvas')
      canvas.width = 1200
      canvas.height = 630
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Warm espresso background
      const grad = ctx.createLinearGradient(0, 0, 1200, 630)
      grad.addColorStop(0, '#191817')
      grad.addColorStop(1, '#231F18')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 1200, 630)

      // Subtle grid lines
      ctx.strokeStyle = 'rgba(245, 240, 234, 0.045)'
      ctx.lineWidth = 1
      for (let x = 0; x <= 1200; x += 48) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 630)
        ctx.stroke()
      }
      for (let y = 0; y <= 630; y += 48) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(1200, y)
        ctx.stroke()
      }

      // Outer border
      ctx.strokeStyle = 'rgba(231, 200, 110, 0.45)'
      ctx.lineWidth = 3
      ctx.strokeRect(28, 28, 1144, 574)

      // Try loading logo image cleanly with CORS fallback
      let drewLogo = false
      try {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        await new Promise<void>((resolve, reject) => {
          img.onload = () => resolve()
          img.onerror = () => reject(new Error('load failed'))
          img.src = 'https://ik.imagekit.io/w3msiyg469/System_Design_Visualized_Logo_LightYellow.jpg'
        })
        ctx.save()
        ctx.beginPath()
        ctx.roundRect(72, 68, 72, 72, 16)
        ctx.clip()
        ctx.drawImage(img, 72, 68, 72, 72)
        ctx.restore()
        drewLogo = true
      } catch {
        drewLogo = false
      }

      if (!drewLogo) {
        ctx.fillStyle = '#2C2617'
        ctx.strokeStyle = '#E7C86E'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.roundRect(72, 68, 72, 72, 16)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = '#F6E39C'
        ctx.font = 'bold 36px sans-serif'
        ctx.fillText('S', 96, 117)
      }

      // Header text
      ctx.fillStyle = '#F5F0EA'
      ctx.font = 'bold 34px sans-serif'
      ctx.fillText('System Design Visualized', 164, 102)
      ctx.fillStyle = '#AAA39B'
      ctx.font = '20px monospace'
      ctx.fillText(
        userName ? `LEARNER PROGRESS · ${userName.toUpperCase()}` : 'INTERACTIVE ARCHITECTURE LAB · PROGRESS CARD',
        164,
        134
      )

      // Headline
      ctx.fillStyle = '#F6E39C'
      ctx.font = 'bold 48px sans-serif'
      ctx.fillText(`${completedLessons} / 30 Lessons Mastered (${totalPct}%)`, 72, 232)

      // Progress bar
      ctx.fillStyle = '#2D2825'
      ctx.beginPath()
      ctx.roundRect(72, 260, 1056, 20, 10)
      ctx.fill()
      if (totalPct > 0) {
        ctx.fillStyle = '#E7C86E'
        ctx.beginPath()
        ctx.roundRect(72, 260, Math.max(24, (1056 * totalPct) / 100), 20, 10)
        ctx.fill()
      }

      // 3 Stat boxes
      const stats = [
        { label: 'STEPS EXPLORED', value: `${totalStepsCompleted} / 210`, color: '#4EC0B6' },
        { label: 'QUIZ ACCURACY', value: quizEntries.length > 0 ? `${avgQuizPct}%` : '—', color: '#65B995' },
        { label: 'DAILY STREAK', value: `${streakDays} Day${streakDays === 1 ? '' : 's'}`, color: '#F6E39C' },
      ]
      stats.forEach((st, i) => {
        const bx = 72 + i * 362
        ctx.fillStyle = '#25211F'
        ctx.strokeStyle = '#39342F'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.roundRect(bx, 316, 332, 128, 16)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = '#968F87'
        ctx.font = 'bold 16px monospace'
        ctx.fillText(st.label, bx + 24, 354)

        ctx.fillStyle = st.color
        ctx.font = 'bold 40px sans-serif'
        ctx.fillText(st.value, bx + 24, 412)
      })

      // Track pills
      ctx.fillStyle = '#968F87'
      ctx.font = 'bold 16px monospace'
      ctx.fillText('CHAPTER TRACKS', 72, 492)

      chapterMilestones.forEach((m, i) => {
        const tx = 72 + i * 178
        ctx.fillStyle = m.mastered ? 'rgba(101, 185, 149, 0.18)' : '#211F1D'
        ctx.strokeStyle = m.mastered ? '#65B995' : '#39342F'
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.roundRect(tx, 510, 164, 58, 12)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = '#F6E39C'
        ctx.font = 'bold 13px monospace'
        ctx.fillText(`Track ${m.number}`, tx + 14, 534)

        ctx.fillStyle = m.mastered ? '#8CE0BD' : '#AAA39B'
        ctx.font = 'bold 14px sans-serif'
        ctx.fillText(m.mastered ? `${m.shortTitle} ✓` : `${m.done}/${m.total} done`, tx + 14, 556)
      })

      const dataUrl = canvas.toDataURL('image/png')
      const link = document.createElement('a')
      link.download = `system-design-progress-${completedLessons}of30.png`
      link.href = dataUrl
      link.click()
    } finally {
      setDownloadingCard(false)
    }
  }

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5 space-y-4">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full lg:flex-1 min-w-0">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3 py-2.5 space-y-1 min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
              Completed
            </div>
            <div className="flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-[var(--text-main)] whitespace-nowrap">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--signal-success)]" />
              <span>
                {completedLessons}/30 <span className="text-xs font-medium text-[var(--text-secondary)]">({totalPct}%)</span>
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3 py-2.5 space-y-1 min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
              Steps Explored
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-[var(--text-main)] whitespace-nowrap">
              {totalStepsCompleted} <span className="text-xs font-normal text-[var(--text-secondary)]">/ 210</span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3 py-2.5 space-y-1 min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
              Quiz Accuracy
            </div>
            <div className="flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-[var(--text-main)] whitespace-nowrap">
              <Award className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
              <span>{quizEntries.length > 0 ? `${avgQuizPct}%` : '—'}</span>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 px-3 py-2.5 space-y-1 min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] truncate">
              Daily Streak
            </div>
            <div className="flex items-center gap-1.5 font-display text-base sm:text-lg font-bold text-[var(--accent-secondary)] whitespace-nowrap">
              <Flame className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <span>{streakDays} Day{streakDays === 1 ? '' : 's'}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 sm:py-2 text-xs font-semibold text-[#191817] hover:bg-[var(--accent-primary-hover)] transition cursor-pointer whitespace-nowrap"
          >
            <Play className="h-3.5 w-3.5 shrink-0" />
            <span>
              Resume {currentLesson.dayLabel} (Step {currentStepIdx + 1})
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              const masteredCount = chapterMilestones.filter((m) => m.mastered).length
              navigator.clipboard?.writeText(
                `System Design Visualized Progress: ${completedLessons}/30 lessons (${totalPct}%), ${streakDays}-day streak, ${masteredCount}/6 tracks mastered!`
              )
              setCopiedSummary(true)
              setTimeout(() => setCopiedSummary(false), 1800)
            }}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-primary)] transition cursor-pointer"
            title="Copy milestone summary"
          >
            <Share2 className="h-3.5 w-3.5 text-[var(--accent-light)]" />
            <span>{copiedSummary ? 'Copied ✓' : 'Share'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadCard}
            disabled={downloadingCard}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs font-medium text-[var(--text-main)] hover:border-[var(--accent-primary)] transition cursor-pointer disabled:opacity-50"
            title="Download PNG progress card"
          >
            <Download className="h-3.5 w-3.5 text-[var(--signal-response)]" />
            <span className="hidden sm:inline">{downloadingCard ? 'Saving...' : 'Card'}</span>
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2 text-xs text-[var(--text-secondary)] hover:border-[var(--signal-error)] hover:text-[var(--signal-error)] transition cursor-pointer"
            title="Reset saved learning progress"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Chapter Milestone Badges */}
      <div className="border-t border-[var(--border-subtle)] pt-3">
        <div className="mb-2 flex items-center gap-1.5 font-mono-code text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
          <Trophy className="h-3.5 w-3.5 text-[var(--accent-light)]" />
          <span>Chapter Milestone Badges</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {chapterMilestones.map((m) => (
            <div
              key={m.id}
              className={`flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs ${
                m.mastered
                  ? 'border-[#65B995]/55 bg-[var(--signal-success-bg)] text-[var(--text-main)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 text-[var(--text-secondary)]'
              }`}
            >
              <div className="min-w-0">
                <div className="font-mono-code text-[10px] font-bold text-[var(--accent-light)]">
                  Track {m.number}
                </div>
                <div className="truncate text-[11px] font-semibold">{m.shortTitle}</div>
              </div>
              <span
                className={`shrink-0 rounded-md px-1.5 py-0.5 font-mono-code text-[10px] font-bold ${
                  m.mastered
                    ? 'bg-[var(--signal-success)] text-[#191817]'
                    : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
                }`}
              >
                {m.mastered ? '✓' : `${m.done}/${m.total}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
