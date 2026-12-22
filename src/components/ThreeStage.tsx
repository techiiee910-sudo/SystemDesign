import React, { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { RotateCcw } from 'lucide-react'
import type {
  LessonData,
  NodeType,
  NodeVisualState,
  StepVisualSnapshot,
} from '../types/lesson'
import { LESSON_VISUAL_META } from '../data/lessonVisuals'
import { SIGNAL_META } from '../utils/signals'

interface ThreeStageProps {
  lesson: LessonData
  snapshot: StepVisualSnapshot
  isPlaying: boolean
  playbackSpeed: 0.5 | 1 | 1.5 | 2
  replayNonce: number
}

interface ProjectedLabel {
  id: string
  x: number
  y: number
  badgeX: number
  badgeY: number
  label: string
  sublabel?: string
  badgeText?: string
  state: NodeVisualState
}

interface ProjectedPacket {
  id: string
  x: number
  y: number
  label: string
  color: string
  visible: boolean
}

const STATE_HEX: Record<NodeVisualState, number> = {
  idle: 0xdfbc5e,
  active: 0xf6e39c,
  processing: 0xf6e39c,
  success: 0x65b995,
  error: 0xe16c66,
  async: 0xad8df0,
  dimmed: 0x4e4740,
  hidden: 0x000000,
}

function to3DCoords(x: number, y: number): THREE.Vector3 {
  const wx = ((x - 450) / 450) * 6.0
  const wz = ((y - 240) / 240) * 3.3
  return new THREE.Vector3(wx, 0, wz)
}

/** Creates a chamfered rounded-square ExtrudeGeometry for sleek studio pedestals */
function createRoundedSlabGeo(
  size: number,
  height: number,
  radius: number,
  bevel = 0.035
): THREE.ExtrudeGeometry {
  const half = size / 2 - radius
  const shape = new THREE.Shape()
  shape.moveTo(-half, -size / 2)
  shape.lineTo(half, -size / 2)
  shape.quadraticCurveTo(size / 2, -size / 2, size / 2, -half)
  shape.lineTo(size / 2, half)
  shape.quadraticCurveTo(size / 2, size / 2, half, size / 2)
  shape.lineTo(-half, size / 2)
  shape.quadraticCurveTo(-size / 2, size / 2, -size / 2, half)
  shape.lineTo(-size / 2, -half)
  shape.quadraticCurveTo(-size / 2, -size / 2, -half, -size / 2)

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
  })
  geo.rotateX(-Math.PI / 2)
  return geo
}

/** Procedural crisp OLED screen texture for 3D laptops, phones & monitors */
function createScreenTexture(
  accentCss: string,
  screenText?: string,
  isMonitor?: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 160
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = '#141210'
    ctx.fillRect(0, 0, 256, 160)

    // Subtle UI header bar
    ctx.fillStyle = '#24201C'
    ctx.fillRect(10, 10, 236, 26)
    ctx.fillStyle = '#E16C66'
    ctx.beginPath()
    ctx.arc(22, 23, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#E7C86E'
    ctx.beginPath()
    ctx.arc(34, 23, 4, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#65B995'
    ctx.beginPath()
    ctx.arc(46, 23, 4, 0, Math.PI * 2)
    ctx.fill()

    // Address bar pill
    ctx.fillStyle = '#171513'
    ctx.fillRect(62, 15, 174, 16)
    ctx.fillStyle = accentCss
    ctx.font = 'bold 11px monospace'
    ctx.fillText(screenText || (isMonitor ? 'TELEMETRY LIVE' : 'app.system.dev'), 70, 27)

    if (isMonitor) {
      // Waveform & bar chart lines
      const bars = [45, 78, 60, 95, 70, 88, 52]
      bars.forEach((h, i) => {
        ctx.fillStyle = i % 2 === 0 ? accentCss : '#65B995'
        ctx.fillRect(22 + i * 31, 140 - h, 18, h)
      })
    } else {
      // Mini skeleton UI cards
      ctx.fillStyle = '#26211D'
      ctx.fillRect(14, 48, 140, 44)
      ctx.fillRect(164, 48, 78, 96)
      ctx.fillRect(14, 102, 140, 42)
      ctx.fillStyle = accentCss
      ctx.fillRect(24, 58, 86, 8)
      ctx.fillStyle = '#8F877F'
      ctx.fillRect(24, 74, 112, 6)
    }
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

function createDesignedHardwareMesh(
  type: NodeType,
  state: NodeVisualState,
  screenLabel?: string
): {
  group: THREE.Group
  spinTargets: THREE.Object3D[]
  pulseRing?: THREE.Mesh
  haloRing?: THREE.Mesh
  queueCrates?: THREE.Mesh[]
  textures: THREE.Texture[]
} {
  const group = new THREE.Group()
  const accentHex = STATE_HEX[state]
  const accentCss = `#${accentHex.toString(16).padStart(6, '0')}`
  const isDim = state === 'dimmed'

  const creamMat = new THREE.MeshStandardMaterial({
    color: isDim ? 0x5c534c : 0xf3eadf,
    roughness: 0.34,
    metalness: 0.14,
  })
  const warmStoneMat = new THREE.MeshStandardMaterial({
    color: isDim ? 0x453e38 : 0xd5c8b9,
    roughness: 0.48,
    metalness: 0.12,
  })
  const darkSlateMat = new THREE.MeshStandardMaterial({
    color: 0x1d1916,
    roughness: 0.58,
    metalness: 0.32,
  })
  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x26211d,
    roughness: 0.5,
    metalness: 0.25,
  })
  const metallicGoldMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity:
      state === 'error' || state === 'processing' || state === 'success' || state === 'async'
        ? 0.58
        : 0.22,
    roughness: 0.24,
    metalness: 0.52,
  })

  // Beveled chamfered studio pedestal + recessed inner pad + 4 corner brass pins
  const baseGeo = createRoundedSlabGeo(1.5, 0.2, 0.16, 0.03)
  const base = new THREE.Mesh(baseGeo, pedestalMat)
  base.position.y = 0.03
  base.castShadow = true
  base.receiveShadow = true
  group.add(base)

  const trimGeo = createRoundedSlabGeo(1.42, 0.04, 0.14, 0.015)
  const trim = new THREE.Mesh(trimGeo, metallicGoldMat)
  trim.position.y = 0.25
  trim.castShadow = true
  group.add(trim)

  const topDeckGeo = createRoundedSlabGeo(1.28, 0.03, 0.12, 0.01)
  const topDeck = new THREE.Mesh(topDeckGeo, darkSlateMat)
  topDeck.position.y = 0.29
  topDeck.receiveShadow = true
  group.add(topDeck)

  const corners = [
    [-0.58, -0.58],
    [0.58, -0.58],
    [-0.58, 0.58],
    [0.58, 0.58],
  ]
  for (const [cx, cz] of corners) {
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.06, 12),
      metallicGoldMat
    )
    pin.position.set(cx, 0.31, cz)
    group.add(pin)
  }

  let pulseRing: THREE.Mesh | undefined
  let haloRing: THREE.Mesh | undefined
  if (state !== 'idle' && state !== 'dimmed') {
    const ringGeo = new THREE.RingGeometry(0.86, 1.0, 40)
    const ringMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    })
    pulseRing = new THREE.Mesh(ringGeo, ringMat)
    pulseRing.rotation.x = -Math.PI / 2
    pulseRing.position.y = 0.02
    group.add(pulseRing)

    const hGeo = new THREE.TorusGeometry(0.64, 0.018, 10, 40)
    const hMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      transparent: true,
      opacity: 0.52,
    })
    haloRing = new THREE.Mesh(hGeo, hMat)
    haloRing.rotation.x = Math.PI / 2
    haloRing.position.y = 1.44
    group.add(haloRing)
  }

  const spinTargets: THREE.Object3D[] = []
  const queueCrates: THREE.Mesh[] = []
  const textures: THREE.Texture[] = []

  switch (type) {
    case 'database': {
      // Three-tier precision storage cylinder with side stabilizer rails & glass top
      for (let i = 0; i < 3; i++) {
        const y = 0.45 + i * 0.27
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.19, 32), creamMat)
        disc.position.y = y
        disc.castShadow = true
        const glowBand = new THREE.Mesh(
          new THREE.CylinderGeometry(0.48, 0.48, 0.045, 32),
          metallicGoldMat
        )
        glowBand.position.y = y + 0.115
        group.add(disc, glowBand)
      }
      // 3 vertical metallic side struts
      for (let a = 0; a < 3; a++) {
        const ang = (a * Math.PI * 2) / 3
        const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.8, 10), darkSlateMat)
        strut.position.set(Math.cos(ang) * 0.5, 0.72, Math.sin(ang) * 0.5)
        group.add(strut)
      }
      const platter = new THREE.Mesh(
        new THREE.TorusGeometry(0.3, 0.032, 10, 32),
        metallicGoldMat
      )
      platter.rotation.x = Math.PI / 2
      platter.position.y = 1.15
      group.add(platter)
      spinTargets.push(platter)
      break
    }

    case 'cache': {
      // Open-frame vault with 4 corner columns + spinning glowing diamond crystal
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 0), metallicGoldMat)
      core.position.y = 0.84
      core.castShadow = true
      const innerRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.44, 0.02, 8, 28),
        creamMat
      )
      innerRing.position.y = 0.84
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.84, 0.84),
        new THREE.MeshPhysicalMaterial({
          color: 0xf7efe4,
          transparent: true,
          opacity: 0.2,
          roughness: 0.1,
          metalness: 0.1,
        })
      )
      glass.position.y = 0.84
      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.86, 0.86, 0.86)),
        new THREE.LineBasicMaterial({ color: accentHex })
      )
      frame.position.y = 0.84
      group.add(core, innerRing, glass, frame)
      spinTargets.push(core, innerRing)
      break
    }

    case 'gateway':
    case 'loadbalancer': {
      // Hexagonal router hub with 6 radial port pins & spinning radar ring
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.62, 0.42, 6), metallicGoldMat)
      body.position.y = 0.54
      body.castShadow = true
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 0.14, 6), creamMat)
      cap.position.y = 0.82
      cap.castShadow = true
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3
        const port = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.08), warmStoneMat)
        port.position.set(Math.cos(ang) * 0.6, 0.52, Math.sin(ang) * 0.6)
        port.rotation.y = -ang
        group.add(port)
      }
      const radar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.028, 10, 28), darkSlateMat)
      radar.rotation.x = Math.PI / 2
      radar.position.y = 0.94
      group.add(body, cap, radar)
      spinTargets.push(radar)
      break
    }

    case 'cdn':
    case 'dns':
    case 'network': {
      const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 2), creamMat)
      globe.position.y = 0.84
      globe.castShadow = true
      const wire = new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.435, 1)),
        new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.72 })
      )
      wire.position.y = 0.84
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.026, 10, 36), metallicGoldMat)
      ring1.rotation.x = Math.PI / 3
      ring1.position.y = 0.84
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.02, 10, 36), metallicGoldMat)
      ring2.rotation.y = Math.PI / 4
      ring2.rotation.x = -Math.PI / 4
      ring2.position.y = 0.84
      group.add(globe, wire, ring1, ring2)
      spinTargets.push(globe, wire, ring1)
      break
    }

    case 'queue':
    case 'worker': {
      // Industrial conveyor trough with 3 animated sliding 3D message crates
      const trough = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.28, 0.62), darkSlateMat)
      trough.position.y = 0.45
      trough.castShadow = true
      const railL = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.06), creamMat)
      railL.position.set(0, 0.65, 0.29)
      const railR = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 0.06), creamMat)
      railR.position.set(0, 0.65, -0.29)
      group.add(trough, railL, railR)
      for (let i = 0; i < 3; i++) {
        const crate = new THREE.Mesh(
          new THREE.BoxGeometry(0.24, 0.24, 0.34),
          i % 2 === 0 ? metallicGoldMat : creamMat
        )
        crate.position.set(-0.36 + i * 0.36, 0.72, 0)
        crate.castShadow = true
        group.add(crate)
        queueCrates.push(crate)
      }
      break
    }

    case 'browser':
    case 'client': {
      const deck = new THREE.Mesh(createRoundedSlabGeo(0.96, 0.05, 0.07, 0.015), creamMat)
      deck.position.set(0, 0.32, 0.12)
      deck.scale.set(1, 1, 0.68)
      deck.castShadow = true
      const keys = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.02, 0.34), darkSlateMat)
      keys.position.set(0, 0.39, 0.07)
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.64, 0.06), creamMat)
      lid.position.set(0, 0.71, -0.19)
      lid.rotation.x = -0.18
      lid.castShadow = true
      const tex = createScreenTexture(accentCss, screenLabel)
      textures.push(tex)
      const display = new THREE.Mesh(
        new THREE.PlaneGeometry(0.86, 0.54),
        new THREE.MeshBasicMaterial({ map: tex })
      )
      display.position.set(0, 0.71, -0.155)
      display.rotation.x = -0.18
      group.add(deck, keys, lid, display)
      break
    }

    case 'phone': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.88, 0.08), creamMat)
      body.position.set(0, 0.76, 0)
      body.castShadow = true
      const tex = createScreenTexture(accentCss, screenLabel)
      textures.push(tex)
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.38, 0.74),
        new THREE.MeshBasicMaterial({ map: tex })
      )
      screen.position.set(0, 0.76, 0.044)
      group.add(body, screen)
      break
    }

    case 'tv': {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.72, 0.07), creamMat)
      frame.position.set(0, 0.78, 0)
      frame.castShadow = true
      const tex = createScreenTexture(accentCss, screenLabel || '4K STREAM ▶')
      textures.push(tex)
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.04, 0.6),
        new THREE.MeshBasicMaterial({ map: tex })
      )
      screen.position.set(0, 0.78, 0.04)
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.2, 0.12), darkSlateMat)
      stand.position.set(0, 0.38, 0)
      group.add(frame, screen, stand)
      break
    }

    case 'monitor': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.7, 0.1), creamMat)
      body.position.set(0, 0.74, 0)
      body.castShadow = true
      const tex = createScreenTexture(accentCss, screenLabel, true)
      textures.push(tex)
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.58),
        new THREE.MeshBasicMaterial({ map: tex })
      )
      screen.position.set(0, 0.74, 0.055)
      group.add(body, screen)
      break
    }

    case 'server':
    default: {
      // Chamfered cream rack cabinet with recessed blade bays & illuminated LEDs
      const rack = new THREE.Mesh(createRoundedSlabGeo(0.76, 0.9, 0.09, 0.02), creamMat)
      rack.position.y = 0.34
      rack.castShadow = true
      rack.receiveShadow = true
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.04), darkSlateMat)
      bezel.position.set(0, 0.8, 0.37)
      for (let i = 0; i < 4; i++) {
        const blade = new THREE.Mesh(
          new THREE.BoxGeometry(0.5, 0.09, 0.03),
          i < 2 ? metallicGoldMat : warmStoneMat
        )
        blade.position.set(0, 1.08 - i * 0.18, 0.39)
        const led = new THREE.Mesh(
          new THREE.SphereGeometry(0.028, 10, 10),
          i === 0 ? metallicGoldMat : creamMat
        )
        led.position.set(0.2, 1.08 - i * 0.18, 0.41)
        group.add(blade, led)
      }
      const capRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.02, 8, 24),
        darkSlateMat
      )
      capRing.rotation.x = Math.PI / 2
      capRing.position.y = 1.28
      group.add(rack, bezel, capRing)
      break
    }
  }

  return { group, spinTargets, pulseRing, haloRing, queueCrates, textures }
}

export const ThreeStage: React.FC<ThreeStageProps> = ({
  lesson,
  snapshot,
  isPlaying,
  playbackSpeed,
  replayNonce,
}) => {
  const mountRef = useRef<HTMLDivElement>(null)
  const cameraResetRef = useRef<(() => void) | null>(null)
  const [labels, setLabels] = useState<ProjectedLabel[]>([])
  const [packetLabels, setPacketLabels] = useState<ProjectedPacket[]>([])
  const [webglError, setWebglError] = useState(false)

  const nodeMap = useMemo(
    () => Object.fromEntries(lesson.nodes.map((n) => [n.id, n])),
    [lesson.nodes]
  )

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setWebglError(true)
      return
    }

    const width = container.clientWidth || 720
    const height = container.clientHeight || 420
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08
    container.innerHTML = ''
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x171514, 0.018)
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 120)

    // Warm 3-Point Engineering Studio Lighting
    const ambient = new THREE.AmbientLight(0xfff4e6, 0.88)
    const keyLight = new THREE.DirectionalLight(0xffe9cc, 1.6)
    keyLight.position.set(7, 14, 9)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.width = 1024
    keyLight.shadow.mapSize.height = 1024
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 38
    keyLight.shadow.camera.left = -12
    keyLight.shadow.camera.right = 12
    keyLight.shadow.camera.top = 10
    keyLight.shadow.camera.bottom = -10
    const yellowRim = new THREE.PointLight(0xe7c86e, 1.5, 34)
    yellowRim.position.set(-7, 5.5, -5)
    const tealFill = new THREE.PointLight(0x4ec0b6, 0.7, 30)
    tealFill.position.set(7, 4, -5)
    scene.add(ambient, keyLight, yellowRim, tealFill)

    // Matte architectural studio floor + grid fading seamlessly into fog
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x171514,
      roughness: 0.94,
      metalness: 0.05,
    })
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(54, 54), floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.receiveShadow = true
    scene.add(floor)

    const grid = new THREE.GridHelper(34, 38, 0x453e34, 0x26221c)
    grid.position.y = 0.008
    scene.add(grid)

    // Subtle floating ambient golden dust motes
    const moteCount = 45
    const motePos = new Float32Array(moteCount * 3)
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.5) * 14
      motePos[i * 3 + 1] = 0.4 + Math.random() * 3.5
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    const moteGeo = new THREE.BufferGeometry()
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3))
    const motePoints = new THREE.Points(
      moteGeo,
      new THREE.PointsMaterial({
        color: 0xf6e39c,
        size: 0.05,
        transparent: true,
        opacity: 0.45,
      })
    )
    scene.add(motePoints)

    const worldGroup = new THREE.Group()
    scene.add(worldGroup)

    // Build 3D Hardware Nodes
    const allTextures: THREE.Texture[] = []
    const nodeEntries: {
      id: string
      label: string
      sublabel?: string
      badgeText?: string
      state: NodeVisualState
      pos: THREE.Vector3
      group: THREE.Group
      spinTargets: THREE.Object3D[]
      pulseRing?: THREE.Mesh
      haloRing?: THREE.Mesh
      queueCrates?: THREE.Mesh[]
    }[] = []

    const boxMin = new THREE.Vector3(Infinity, 0, Infinity)
    const boxMax = new THREE.Vector3(-Infinity, 0, -Infinity)

    for (const node of lesson.nodes) {
      const state = snapshot.nodeStates?.[node.id] ?? 'idle'
      if (state === 'hidden') continue
      const pos = to3DCoords(node.x, node.y)
      boxMin.min(pos)
      boxMax.max(pos)
      const screenLabel =
        snapshot.typedScreenTexts?.[node.id] ?? snapshot.nodeScreenTexts?.[node.id]
      const { group, spinTargets, pulseRing, haloRing, queueCrates, textures } =
        createDesignedHardwareMesh(node.type, state, screenLabel)
      allTextures.push(...textures)
      group.position.copy(pos)
      worldGroup.add(group)
      nodeEntries.push({
        id: node.id,
        label: node.label,
        sublabel: node.sublabel,
        badgeText: snapshot.nodeBadges?.[node.id]?.text,
        state,
        pos,
        group,
        spinTargets,
        pulseRing,
        haloRing,
        queueCrates,
      })
    }

    const lookCenter =
      nodeEntries.length > 0
        ? new THREE.Vector3(
            (boxMin.x + boxMax.x) / 2,
            0.5,
            (boxMin.z + boxMax.z) / 2
          )
        : new THREE.Vector3(0, 0.5, 0)

    const spanX = nodeEntries.length > 1 ? boxMax.x - boxMin.x : 2.0
    const spanZ = nodeEntries.length > 1 ? boxMax.z - boxMin.z : 2.0
    const computeDefaultRadius = (w: number, h: number) => {
      const aspect = Math.max(0.75, w / Math.max(1, h))
      const tanHalfV = Math.tan((36 * Math.PI) / 360)
      const tanHalfH = tanHalfV * aspect
      const distX = (spanX + 2.8) / 2 / tanHalfH
      const distZ = (spanZ + 3.0) / 2 / tanHalfV
      const fitScale = w < 560 ? 1.14 : 1.04
      return Math.max(6.2, Math.min(22.5, Math.max(distX, distZ) * fitScale))
    }
    let defaultRadius = computeDefaultRadius(width, height)

    // Render 3D Floor Zones when 3+ nodes are visible
    if (nodeEntries.length >= 3) {
      const zones = LESSON_VISUAL_META[lesson.id]?.zones ?? []
      for (const z of zones) {
        const topLeft = to3DCoords(z.x, z.y)
        const botRight = to3DCoords(z.x + z.w, z.y + z.h)
        const zw = Math.abs(botRight.x - topLeft.x)
        const zd = Math.abs(botRight.z - topLeft.z)
        const cx = (topLeft.x + botRight.x) / 2
        const cz = (topLeft.z + botRight.z) / 2
        const zColor = Number(SIGNAL_META[z.tone].hex.replace('#', '0x')) || 0xe7c86e

        const zonePlane = new THREE.Mesh(
          new THREE.PlaneGeometry(zw, zd),
          new THREE.MeshBasicMaterial({
            color: zColor,
            transparent: true,
            opacity: 0.065,
            side: THREE.DoubleSide,
          })
        )
        zonePlane.rotation.x = -Math.PI / 2
        zonePlane.position.set(cx, 0.014, cz)

        const zoneBorder = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(zw, 0.02, zd)),
          new THREE.LineBasicMaterial({ color: zColor, transparent: true, opacity: 0.48 })
        )
        zoneBorder.position.set(cx, 0.02, cz)
        worldGroup.add(zonePlane, zoneBorder)
      }
    }

    // Build 3D Curved Tubes + Animated Conduit Energy Rings
    const curveMap: Record<string, THREE.QuadraticBezierCurve3> = {}
    const conduitRings: {
      ring: THREE.Mesh
      curve: THREE.QuadraticBezierCurve3
      offset: number
    }[] = []

    for (const conn of lesson.connections) {
      const cState = snapshot.connectionStates?.[conn.id] ?? 'idle'
      if (cState === 'hidden') continue
      const fromNode = nodeMap[conn.from]
      const toNode = nodeMap[conn.to]
      if (!fromNode || !toNode) continue

      const start = to3DCoords(fromNode.x, fromNode.y).add(new THREE.Vector3(0, 0.36, 0))
      const end = to3DCoords(toNode.x, toNode.y).add(new THREE.Vector3(0, 0.36, 0))
      const mid = start.clone().lerp(end, 0.5)
      mid.y += 0.44
      if (conn.curveOffset) {
        mid.z += (conn.curveOffset / 40) * 0.72
      }

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
      curveMap[conn.id] = curve

      const tubeGeo = new THREE.TubeGeometry(
        curve,
        34,
        cState === 'active' || cState === 'error' ? 0.046 : 0.026,
        10,
        false
      )
      const tubeColor =
        cState === 'error' ? 0xe16c66 : cState === 'active' ? 0xe7c86e : 0x5c524a
      const tubeMat = new THREE.MeshStandardMaterial({
        color: tubeColor,
        emissive: tubeColor,
        emissiveIntensity: cState === 'active' || cState === 'error' ? 0.55 : 0.12,
        transparent: cState === 'dimmed',
        opacity: cState === 'dimmed' ? 0.3 : 1,
      })
      worldGroup.add(new THREE.Mesh(tubeGeo, tubeMat))

      if (cState === 'active') {
        const pulseGeo = new THREE.TorusGeometry(0.088, 0.018, 8, 20)
        const pulseMat = new THREE.MeshBasicMaterial({
          color: 0xf6e39c,
          transparent: true,
          opacity: 0.88,
        })
        const ring = new THREE.Mesh(pulseGeo, pulseMat)
        worldGroup.add(ring)
        conduitRings.push({ ring, curve, offset: Math.random() })
      }
    }

    // Build Comet-Tail 3D Packets
    const animatedPackets: {
      id: string
      label: string
      colorHex: string
      forward: boolean
      core: THREE.Mesh
      aura: THREE.Mesh
      trail: THREE.Mesh[]
      curve: THREE.QuadraticBezierCurve3
      duration: number
      delay: number
      bounceBack: boolean
    }[] = []

    for (const pkt of snapshot.packets ?? []) {
      const curve = curveMap[pkt.connectionId]
      if (!curve) continue
      const colorHex = SIGNAL_META[pkt.signal].hex
      const col = Number(colorHex.replace('#', '0x')) || 0xf6e39c

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.155, 16, 16),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 1.0,
        })
      )
      const aura = new THREE.Mesh(
        new THREE.SphereGeometry(0.26, 16, 16),
        new THREE.MeshBasicMaterial({
          color: col,
          transparent: true,
          opacity: 0.28,
        })
      )
      const trail = [0.105, 0.075, 0.05].map(
        (r, i) =>
          new THREE.Mesh(
            new THREE.SphereGeometry(r, 10, 10),
            new THREE.MeshBasicMaterial({
              color: col,
              transparent: true,
              opacity: 0.62 - i * 0.16,
            })
          )
      )

      worldGroup.add(core, aura, ...trail)
      animatedPackets.push({
        id: pkt.id,
        label: pkt.bounceBack ? `${pkt.label} → ${pkt.bounceLabel ?? 'Err'}` : pkt.label,
        colorHex,
        forward: pkt.direction === 'forward',
        core,
        aura,
        trail,
        curve,
        duration: (pkt.durationSec ?? 1.6) / playbackSpeed,
        delay: (pkt.delaySec ?? 0) / playbackSpeed,
        bounceBack: !!pkt.bounceBack,
      })
    }

    // Smooth Spherical Camera Orbit around `lookCenter` (1-finger orbit + 2-finger pinch zoom)
    const activePointers = new Map<number, { x: number; y: number }>()
    let isDragging = false
    let prevX = 0
    let prevY = 0
    let prevPinchDist: number | null = null
    let targetTheta = 0.08
    let targetPhi = 0.92
    let targetRadius = defaultRadius
    let curTheta = targetTheta
    let curPhi = targetPhi
    let curRadius = targetRadius

    cameraResetRef.current = () => {
      targetTheta = 0.08
      targetPhi = 0.92
      targetRadius = defaultRadius
    }

    const getPinchDist = () => {
      const pts = Array.from(activePointers.values())
      if (pts.length < 2) return null
      return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y)
    }

    const onDown = (e: PointerEvent) => {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      if (activePointers.size === 1) {
        isDragging = true
        prevX = e.clientX
        prevY = e.clientY
        prevPinchDist = null
      } else if (activePointers.size === 2) {
        isDragging = false
        prevPinchDist = getPinchDist()
      }
    }
    const onMove = (e: PointerEvent) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
      }
      if (activePointers.size >= 2) {
        const dist = getPinchDist()
        if (dist !== null && prevPinchDist !== null) {
          const delta = prevPinchDist - dist
          const maxR = Math.max(20, defaultRadius * 1.65)
          targetRadius = Math.max(5.0, Math.min(maxR, targetRadius + delta * 0.035))
        }
        prevPinchDist = dist
        return
      }
      if (!isDragging) return
      const dx = e.clientX - prevX
      const dy = e.clientY - prevY
      prevX = e.clientX
      prevY = e.clientY
      targetTheta -= dx * 0.0075
      targetPhi = Math.max(0.45, Math.min(1.32, targetPhi - dy * 0.0055))
    }
    const onUp = (e: PointerEvent) => {
      activePointers.delete(e.pointerId)
      if (activePointers.size < 2) prevPinchDist = null
      if (activePointers.size === 1) {
        const [remaining] = Array.from(activePointers.values())
        prevX = remaining.x
        prevY = remaining.y
        isDragging = true
      } else if (activePointers.size === 0) {
        isDragging = false
      }
    }
    const onWheel = (e: WheelEvent) => {
      if (!container.contains(e.target as Node)) return
      e.preventDefault()
      const maxR = Math.max(20, defaultRadius * 1.65)
      targetRadius = Math.max(5.0, Math.min(maxR, targetRadius + e.deltaY * 0.0055))
    }

    const dom = renderer.domElement
    dom.addEventListener('pointerdown', onDown)
    dom.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)

    const clock = new THREE.Clock()
    let rafId = 0
    let frameCount = 0

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      const autoOrbitOffset = !isDragging && isPlaying ? Math.sin(elapsed * 0.35) * 0.14 : 0
      curTheta += (targetTheta + autoOrbitOffset - curTheta) * 0.08
      curPhi += (targetPhi - curPhi) * 0.08
      curRadius += (targetRadius - curRadius) * 0.1

      camera.position.set(
        lookCenter.x + curRadius * Math.sin(curPhi) * Math.sin(curTheta),
        lookCenter.y + curRadius * Math.cos(curPhi),
        lookCenter.z + curRadius * Math.sin(curPhi) * Math.cos(curTheta)
      )
      camera.lookAt(lookCenter)

      if (isPlaying) {
        motePoints.rotation.y = elapsed * 0.03
      }

      for (const entry of nodeEntries) {
        if (
          isPlaying &&
          (entry.state === 'active' || entry.state === 'processing' || entry.state === 'success')
        ) {
          entry.group.position.y = Math.sin(elapsed * 2.4 + entry.pos.x) * 0.065
        }
        if (isPlaying) {
          for (const sp of entry.spinTargets) {
            sp.rotation.y += 0.018 * playbackSpeed
          }
          if (entry.queueCrates) {
            entry.queueCrates.forEach((crate, idx) => {
              const phase = ((elapsed * 0.45 * playbackSpeed + idx * 0.33) % 1) - 0.5
              crate.position.x = phase * 0.85
            })
          }
        }
        if (entry.pulseRing && isPlaying) {
          const s = 1 + ((elapsed * 0.9) % 1) * 0.38
          entry.pulseRing.scale.set(s, s, 1)
          const mat = entry.pulseRing.material as THREE.MeshBasicMaterial
          mat.opacity = 0.6 * (1 - ((elapsed * 0.9) % 1))
        }
        if (entry.haloRing && isPlaying) {
          entry.haloRing.position.y = 1.42 + Math.sin(elapsed * 2.2 + entry.pos.z) * 0.05
        }
      }

      for (const cr of conduitRings) {
        if (!isPlaying) continue
        const u = (elapsed * 0.42 * playbackSpeed + cr.offset) % 1
        const pt = cr.curve.getPointAt(u)
        const tan = cr.curve.getTangentAt(u)
        cr.ring.position.copy(pt)
        cr.ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan)
      }

      for (const ap of animatedPackets) {
        const evalCurveU = (offsetSec: number) => {
          if (!isPlaying) return 0.5
          const tRaw = ((elapsed - ap.delay - offsetSec) % ap.duration + ap.duration) % ap.duration
          const norm = tRaw / ap.duration
          if (ap.bounceBack) {
            const b = norm < 0.5 ? norm * 2 : (1 - norm) * 2
            return ap.forward ? b * 0.85 : 1 - b * 0.85
          }
          return ap.forward ? norm : 1 - norm
        }

        const u0 = Math.max(0, Math.min(1, evalCurveU(0)))
        const pt = ap.curve.getPoint(u0)
        ap.core.position.copy(pt)
        ap.aura.position.copy(pt)
        ap.trail.forEach((tr, idx) => {
          const ut = Math.max(0, Math.min(1, evalCurveU((idx + 1) * 0.07)))
          tr.position.copy(ap.curve.getPoint(ut))
        })
      }

      renderer.render(scene, camera)

      frameCount += 1
      if (frameCount % 2 === 0) {
        const w = container.clientWidth || width
        const h = container.clientHeight || height

        const nextLabels: ProjectedLabel[] = nodeEntries.map((entry) => {
          const bottomPos = new THREE.Vector3(
            entry.group.position.x,
            entry.group.position.y - 0.14,
            entry.group.position.z
          )
          bottomPos.project(camera)

          const topPos = new THREE.Vector3(
            entry.group.position.x,
            entry.group.position.y + 1.56,
            entry.group.position.z
          )
          topPos.project(camera)

          return {
            id: entry.id,
            x: ((bottomPos.x + 1) / 2) * w,
            y: ((-bottomPos.y + 1) / 2) * h + 12,
            badgeX: ((topPos.x + 1) / 2) * w,
            badgeY: ((-topPos.y + 1) / 2) * h,
            label: entry.label,
            sublabel: entry.sublabel,
            badgeText: entry.badgeText,
            state: entry.state,
          }
        })

        const nextPkts: ProjectedPacket[] = animatedPackets.map((ap) => {
          const v = ap.core.position.clone()
          v.project(camera)
          return {
            id: ap.id,
            x: ((v.x + 1) / 2) * w,
            y: ((-v.y + 1) / 2) * h + (ap.forward ? -18 : 20),
            label: ap.label,
            color: ap.colorHex,
            visible: v.z < 1,
          }
        })

        setLabels(nextLabels)
        setPacketLabels(nextPkts)
      }

      rafId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      if (!container) return
      const w = container.clientWidth || width
      const h = container.clientHeight || height
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      const prevDefault = defaultRadius
      defaultRadius = computeDefaultRadius(w, h)
      if (Math.abs(targetRadius - prevDefault) < 1.2) {
        targetRadius = defaultRadius
      }
    }
    window.addEventListener('resize', handleResize)
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null
    resizeObserver?.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', handleResize)
      dom.removeEventListener('pointerdown', onDown)
      dom.removeEventListener('wheel', onWheel)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      allTextures.forEach((t) => t.dispose())
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose()
        const mat = (obj as THREE.Mesh).material
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose())
        else if (mat) mat.dispose()
      })
      renderer.dispose()
    }
  }, [lesson, snapshot, isPlaying, playbackSpeed, replayNonce, nodeMap])

  if (webglError) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-xs text-[var(--text-secondary)]">
        WebGL 3D is unavailable in this browser; please switch to Isometric SVG mode.
      </div>
    )
  }

  return (
    <div className="relative h-full w-full select-none touch-none cursor-grab active:cursor-grabbing">
      <div ref={mountRef} className="h-full w-full" />

      {/* Projected Moving 3D Packet Labels + Split Top Badges & Bottom Name Plates */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {packetLabels.map(
          (p) =>
            p.visible && (
              <div
                key={p.id}
                style={{
                  left: `${p.x}px`,
                  top: `${p.y}px`,
                  transform: 'translate(-50%, -50%)',
                  borderColor: p.color,
                  color: p.color,
                }}
                className="absolute whitespace-nowrap rounded-full border bg-[#191817]/95 px-2 py-0.5 font-mono-code text-[9.5px] sm:text-[10.5px] font-bold shadow-md"
              >
                {p.label}
              </div>
            )
        )}

        {labels.map((lbl) => (
          <React.Fragment key={lbl.id}>
            {lbl.badgeText && (
              <div
                style={{
                  left: `${lbl.badgeX}px`,
                  top: `${lbl.badgeY}px`,
                  transform: 'translate(-50%, -100%)',
                  opacity: lbl.state === 'dimmed' ? 0.42 : 1,
                }}
                className="absolute whitespace-nowrap rounded-full border border-[var(--accent-border)] bg-[#292315]/95 px-2 py-0.5 font-mono-code text-[9px] sm:text-[10px] font-semibold text-[#F6E39C] shadow-md"
              >
                {lbl.badgeText}
              </div>
            )}

            <div
              style={{
                left: `${lbl.x}px`,
                top: `${lbl.y}px`,
                transform: 'translate(-50%, 0)',
                opacity: lbl.state === 'dimmed' ? 0.42 : 1,
              }}
              className="absolute text-center rounded-md border border-[var(--border-subtle)] bg-[#191817]/92 px-1.5 py-0.5 sm:px-2.5 sm:py-1 shadow-md"
            >
              <div className="whitespace-nowrap font-display text-[10.5px] sm:text-xs font-bold text-[#F5F0EA]">
                {lbl.label}
              </div>
              {lbl.sublabel && (
                <div className="hidden sm:block whitespace-nowrap font-mono-code text-[10px] text-[#C7C0B8]">
                  {lbl.sublabel}
                </div>
              )}
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Camera Reset + Drag/Zoom Hint */}
      <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={() => cameraResetRef.current?.()}
          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[#191817]/92 px-2.5 py-1 font-mono-code text-[10.5px] text-[#F5F0EA] hover:border-[var(--accent-primary)] transition cursor-pointer"
          title="Reset 3D Camera"
        >
          <RotateCcw className="h-3 w-3 text-[#F6E39C]" />
          <span>Reset Cam</span>
        </button>
        <span className="pointer-events-none hidden sm:inline-block rounded-md border border-[var(--border-subtle)] bg-[#191817]/90 px-2.5 py-1 font-mono-code text-[10.5px] text-[#AAA39B]">
          Drag to orbit · Scroll to zoom
        </span>
        <span className="pointer-events-none inline-block sm:hidden rounded-md border border-[var(--border-subtle)] bg-[#191817]/90 px-2 py-1 font-mono-code text-[9.5px] text-[#AAA39B]">
          Drag · Pinch zoom
        </span>
      </div>
    </div>
  )
}
