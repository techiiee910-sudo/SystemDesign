import React from 'react'
import type { NodeBadge } from '../../types/lesson'

interface ComponentLabelProps {
  label: string
  sublabel?: string
  badge?: NodeBadge
}

const BADGE_STYLE: Record<string, { bg: string; border: string; text: string }> = {
  request: {
    bg: 'var(--badge-request-bg)',
    border: 'var(--badge-request-border)',
    text: 'var(--badge-request-text)',
  },
  response: {
    bg: 'var(--badge-response-bg)',
    border: 'var(--badge-response-border)',
    text: 'var(--badge-response-text)',
  },
  success: {
    bg: 'var(--badge-success-bg)',
    border: 'var(--badge-success-border)',
    text: 'var(--badge-success-text)',
  },
  error: {
    bg: 'var(--badge-error-bg)',
    border: 'var(--badge-error-border)',
    text: 'var(--badge-error-text)',
  },
  async: {
    bg: 'var(--badge-async-bg)',
    border: 'var(--badge-async-border)',
    text: 'var(--badge-async-text)',
  },
  neutral: {
    bg: 'var(--badge-neutral-bg)',
    border: 'var(--badge-neutral-border)',
    text: 'var(--badge-neutral-text)',
  },
}

export const ComponentLabel: React.FC<ComponentLabelProps> = ({
  label,
  sublabel,
  badge,
}) => {
  const badgeStyle = badge ? BADGE_STYLE[badge.tone ?? 'neutral'] : null

  return (
    <>
      {badge && badgeStyle && (
        <g transform="translate(0, -56)">
          <rect
            x="-52"
            y="-11"
            width="104"
            height="20"
            rx="10"
            fill={badgeStyle.bg}
            stroke={badgeStyle.border}
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="2.5"
            textAnchor="middle"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
            fill={badgeStyle.text}
          >
            {badge.text}
          </text>
        </g>
      )}

      <g transform="translate(0, 70)">
        <rect
          x="-72"
          y="-14"
          width="144"
          height={sublabel ? 35 : 22}
          rx="6"
          fill="var(--stage-label-bg)"
          stroke="var(--stage-label-border)"
          strokeWidth="0.9"
        />
        <text
          x="0"
          y="1"
          textAnchor="middle"
          fontSize="13.5"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="700"
          fill="var(--stage-text-main)"
        >
          {label}
        </text>
        {sublabel && (
          <text
            x="0"
            y="16"
            textAnchor="middle"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
            fill="var(--stage-text-secondary)"
          >
            {sublabel}
          </text>
        )}
      </g>
    </>
  )
}
