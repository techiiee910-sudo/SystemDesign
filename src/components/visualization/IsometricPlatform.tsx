import React from 'react'

interface IsometricPlatformProps {
  topColor: string
  leftColor: string
  rightColor: string
  accentColor: string
  isSelected?: boolean
}

/**
 * Cream-rimmed or dark-stone extruded isometric pedestal matching
 * clean technical diorama style with warm copper side strip.
 */
export const IsometricPlatform: React.FC<IsometricPlatformProps> = ({
  topColor,
  leftColor,
  rightColor,
  accentColor,
  isSelected,
}) => {
  const outline = '#241E1B'

  return (
    <g>
      {/* Left extruded wall */}
      <polygon
        points="-54,18 0,45 0,55 -54,28"
        fill={leftColor}
        stroke={outline}
        strokeWidth="1.2"
      />
      {/* Right extruded wall */}
      <polygon
        points="54,18 0,45 0,55 54,28"
        fill={rightColor}
        stroke={outline}
        strokeWidth="1.2"
      />
      {/* Warm orange/copper accent band */}
      <polygon
        points="-54,18 0,45 54,18 54,22 0,49 -54,22"
        fill={accentColor}
        opacity="0.9"
      />
      {/* Top platform surface */}
      <polygon
        points="0,-9 54,18 0,45 -54,18"
        fill={topColor}
        stroke={isSelected ? '#F6E39C' : outline}
        strokeWidth={isSelected ? 2 : 1.3}
      />
      {/* Subtle inner bevel highlight */}
      <polyline
        points="-46,18 0,-4 46,18"
        fill="none"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
      />
    </g>
  )
}
