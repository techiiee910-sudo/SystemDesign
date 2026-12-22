import React, { useEffect, useState } from 'react'

interface LaptopProps {
  topFace: string
  leftFace: string
  rightFace: string
  copper: string
  copperLight: string
  accent: string
  typedText?: string
  screenText?: string
  reducedMotion?: boolean
}

export const Laptop: React.FC<LaptopProps> = ({
  topFace,
  leftFace,
  rightFace,
  copper,
  copperLight,
  accent,
  typedText,
  screenText,
  reducedMotion,
}) => {
  const outline = '#241E1B'
  const [visibleChars, setVisibleChars] = useState(typedText ? 0 : 0)

  useEffect(() => {
    if (!typedText) {
      setVisibleChars(0)
      return
    }
    if (reducedMotion) {
      setVisibleChars(typedText.length)
      return
    }
    setVisibleChars(0)
    const id = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= typedText.length) {
          window.clearInterval(id)
          return prev
        }
        return prev + 1
      })
    }, 95)
    return () => window.clearInterval(id)
  }, [typedText, reducedMotion])

  const displayStr = typedText
    ? `${typedText.slice(0, visibleChars)}${visibleChars < typedText.length ? '|' : ''}`
    : screenText

  return (
    <g>
      {/* Cream isometric laptop keyboard base with copper front accent */}
      <polygon points="0,-6 37,12 0,30 -37,12" fill={topFace} stroke={outline} strokeWidth="1.3" />
      <polygon points="-37,12 0,30 0,36 -37,18" fill={leftFace} stroke={outline} strokeWidth="1.2" />
      <polygon points="37,12 0,30 0,36 37,18" fill={copper} stroke={outline} strokeWidth="1.2" />

      {/* Keyboard keys & trackpad recess */}
      <polygon points="0,1 22,12 0,23 -22,12" fill="#C4B5A7" opacity="0.72" />
      <polygon points="-6,14 6,20 12,17 0,11" fill={rightFace} opacity="0.65" />

      {/* Angled display panel */}
      <polygon points="-31,-36 9,-16 9,10 -31,-10" fill={topFace} stroke={outline} strokeWidth="1.4" />
      <polygon points="9,-16 14,-18 14,8 9,10" fill={copper} stroke={outline} strokeWidth="1.1" />
      <polygon points="-31,-36 -26,-38 14,-18 9,-16" fill={leftFace} stroke={outline} strokeWidth="1.1" />

      {/* Dark OLED screen */}
      <polygon points="-26,-30 4,-15 4,5 -26,-10" fill="#181513" />

      {displayStr ? (
        <g transform="translate(-24.5, -18.5) skewY(26.5)">
          <rect x="0" y="-6.5" width="27" height="10" rx="1.8" fill="#2A231F" stroke={copper} strokeWidth="0.6" />
          <text
            x="13.5"
            y="0.5"
            textAnchor="middle"
            fontSize="3.9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fill={copperLight}
          >
            {displayStr}
          </text>
        </g>
      ) : (
        <>
          <line x1="-21" y1="-20" x2="-2" y2="-11" stroke={copperLight} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="-21" y1="-13" x2="-8" y2="-7" stroke="#B6AEA5" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
      <circle cx="-17" cy="-4" r="2.2" fill={accent} />
    </g>
  )
}
