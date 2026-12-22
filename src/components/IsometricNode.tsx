import React from 'react'
import { motion } from 'framer-motion'
import type { NodeBadge, NodeType, NodeVisualState } from '../types/lesson'
import { ComponentLabel } from './visualization/ComponentLabel'
import { Database } from './visualization/Database'
import { GlowIndicator } from './visualization/GlowIndicator'
import { HardwareVariants } from './visualization/HardwareVariants'
import { IsometricPlatform } from './visualization/IsometricPlatform'
import { Laptop } from './visualization/Laptop'
import { RouterGate } from './visualization/RouterGate'
import { ServerRack } from './visualization/ServerRack'

interface IsometricNodeProps {
  id: string
  label: string
  sublabel?: string
  type: NodeType
  x: number
  y: number
  state: NodeVisualState
  badge?: NodeBadge
  typedText?: string
  screenText?: string
  isSelected?: boolean
  onClick?: () => void
  reducedMotion?: boolean
}

const STATE_PALETTE: Record<
  NodeVisualState,
  {
    accent: string
    slabTop: string
    slabLeft: string
    slabRight: string
    pedestalTop: string
    pedestalLeft: string
    pedestalRight: string
    glow: string
  }
> = {
  idle: {
    accent: '#E7C86E',
    slabTop: '#EFE4D8',
    slabLeft: '#CBBDAE',
    slabRight: '#AE9F92',
    pedestalTop: '#352E2A',
    pedestalLeft: '#26201D',
    pedestalRight: '#1D1816',
    glow: 'transparent',
  },
  active: {
    accent: '#F6E39C',
    slabTop: '#F5ECE2',
    slabLeft: '#D6C7B8',
    slabRight: '#B8A798',
    pedestalTop: '#3F342D',
    pedestalLeft: '#2E2520',
    pedestalRight: '#211B17',
    glow: 'rgba(231, 200, 110, 0.34)',
  },
  processing: {
    accent: '#F6E39C',
    slabTop: '#F7EFE6',
    slabLeft: '#DBCBB9',
    slabRight: '#C0AE9B',
    pedestalTop: '#45352C',
    pedestalLeft: '#32261E',
    pedestalRight: '#241B16',
    glow: 'rgba(246, 227, 156, 0.42)',
  },
  success: {
    accent: '#65B995',
    slabTop: '#E9F3EE',
    slabLeft: '#BED6C9',
    slabRight: '#9DB9AA',
    pedestalTop: '#263831',
    pedestalLeft: '#1D2B25',
    pedestalRight: '#16211C',
    glow: 'rgba(101, 185, 149, 0.38)',
  },
  error: {
    accent: '#E16C66',
    slabTop: '#F5E1DF',
    slabLeft: '#D9B1AD',
    slabRight: '#BA8E8A',
    pedestalTop: '#422524',
    pedestalLeft: '#321B1B',
    pedestalRight: '#261414',
    glow: 'rgba(225, 108, 102, 0.46)',
  },
  async: {
    accent: '#AD8DF0',
    slabTop: '#ECE7F7',
    slabLeft: '#C6BBE2',
    slabRight: '#A69AC6',
    pedestalTop: '#302A40',
    pedestalLeft: '#231E30',
    pedestalRight: '#1B1726',
    glow: 'rgba(173, 141, 240, 0.38)',
  },
  dimmed: {
    accent: '#5E554E',
    slabTop: '#7D736B',
    slabLeft: '#615852',
    slabRight: '#4C4540',
    pedestalTop: '#26221F',
    pedestalLeft: '#1E1B18',
    pedestalRight: '#171513',
    glow: 'transparent',
  },
  hidden: {
    accent: 'transparent',
    slabTop: 'transparent',
    slabLeft: 'transparent',
    slabRight: 'transparent',
    pedestalTop: 'transparent',
    pedestalLeft: 'transparent',
    pedestalRight: 'transparent',
    glow: 'transparent',
  },
}

const ROLE_ACCENT: Partial<Record<NodeType, { main: string; light: string }>> = {
  database: { main: '#38A89E', light: '#6FD8CF' },
  monitor: { main: '#38A89E', light: '#6FD8CF' },
  cache: { main: '#43A37B', light: '#65B995' },
  queue: { main: '#8C6BD9', light: '#AD8DF0' },
  worker: { main: '#8C6BD9', light: '#AD8DF0' },
  cdn: { main: '#4CA7D6', light: '#87CEFA' },
  dns: { main: '#4CA7D6', light: '#87CEFA' },
  network: { main: '#4CA7D6', light: '#87CEFA' },
}

export const IsometricNode: React.FC<IsometricNodeProps> = ({
  label,
  sublabel,
  type,
  x,
  y,
  state,
  badge,
  typedText,
  screenText,
  isSelected,
  onClick,
  reducedMotion,
}) => {
  if (state === 'hidden') return null

  const palette = STATE_PALETTE[state]
  const opacity = state === 'dimmed' ? 0.35 : 1
  const roleTone = ROLE_ACCENT[type]
  const copper =
    state === 'error'
      ? '#E16C66'
      : state === 'success'
      ? '#43A37B'
      : state === 'async'
      ? '#8C6BD9'
      : roleTone?.main ?? '#E7C86E'
  const copperLight =
    state === 'error'
      ? '#F4ACA8'
      : state === 'success'
      ? '#65B995'
      : state === 'async'
      ? '#AD8DF0'
      : roleTone?.light ?? '#F6E39C'
  const effectiveAccent =
    state === 'error' || state === 'success' || state === 'async' || state === 'dimmed'
      ? palette.accent
      : roleTone?.light ?? palette.accent

  const renderHardware = () => {
    switch (type) {
      case 'browser':
      case 'client':
        return (
          <Laptop
            topFace={palette.slabTop}
            leftFace={palette.slabLeft}
            rightFace={palette.slabRight}
            copper={copper}
            copperLight={copperLight}
            accent={palette.accent}
            typedText={typedText}
            screenText={screenText}
            reducedMotion={reducedMotion}
          />
        )
      case 'server':
        return (
          <ServerRack
            topFace={palette.slabTop}
            leftFace={palette.slabLeft}
            rightFace={palette.slabRight}
            copper={copper}
            accent={effectiveAccent}
            isProcessing={state === 'processing'}
            reducedMotion={reducedMotion}
          />
        )
      case 'database':
        return (
          <Database
            topFace={palette.slabTop}
            leftFace={palette.slabLeft}
            copper={copper}
            copperLight={copperLight}
            reducedMotion={reducedMotion}
          />
        )
      case 'gateway':
      case 'loadbalancer':
        return (
          <RouterGate
            topFace={palette.slabTop}
            leftFace={palette.slabLeft}
            rightFace={palette.slabRight}
            copper={copper}
            accent={effectiveAccent}
            isLoadBalancer={type === 'loadbalancer'}
          />
        )
      default:
        return (
          <HardwareVariants
            type={type}
            topFace={palette.slabTop}
            leftFace={palette.slabLeft}
            rightFace={palette.slabRight}
            copper={copper}
            copperLight={copperLight}
          />
        )
    }
  }

  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : undefined}
    >
      <motion.g
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
        initial={reducedMotion ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity, scale: isSelected ? 1.07 : 1 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
      >
        <GlowIndicator
          state={state}
          accentColor={effectiveAccent}
          glowColor={palette.glow}
          reducedMotion={reducedMotion}
        />

        <IsometricPlatform
          topColor={palette.pedestalTop}
          leftColor={palette.pedestalLeft}
          rightColor={palette.pedestalRight}
          accentColor={effectiveAccent}
          isSelected={isSelected}
        />

        {/* Floating hardware object */}
        <motion.g
          animate={
            !reducedMotion &&
            (state === 'active' || state === 'processing' || state === 'success')
              ? { y: [0, -4, 0] }
              : { y: 0 }
          }
          transition={{ repeat: Infinity, duration: 3.1, ease: 'easeInOut' }}
        >
          {renderHardware()}
        </motion.g>

        <ComponentLabel label={label} sublabel={sublabel} badge={badge} />
      </motion.g>
    </g>
  )
}
