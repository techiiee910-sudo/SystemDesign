import React from 'react'
import type { NodeBadge } from '../../types/lesson'

interface ComponentLabelProps {
  label: string
  sublabel?: string
  badge?: NodeBadge
}

const BADGE_STYLE: Record<string, { bg: string; border: string; text: string }> = {
  request: { bg: '#292315', border: '#E7C86E', text: '#F6E39C' },
  response: { bg: '#162826', border: '#4EC0B6', text: '#8CE6DE' },
  success: { bg: '#172922', border: '#65B995', text: '#9BE2C3' },
  error: { bg: '#301A19', border: '#E16C66', text: '#F4ACA8' },
  async: { bg: '#241E33', border: '#AD8DF0', text: '#D4C2F8' },
  neutral: { bg: '#25211F', border: '#5A524B', text: '#D6D0C9' },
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
          fill="rgba(25, 24, 23, 0.88)"
          stroke="rgba(57, 52, 47, 0.8)"
          strokeWidth="0.9"
        />
        <text
          x="0"
          y="1"
          textAnchor="middle"
          fontSize="13.5"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          fontWeight="700"
          fill="#F5F0EA"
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
            fill="#C7C0B8"
          >
            {sublabel}
          </text>
        )}
      </g>
    </>
  )
}
