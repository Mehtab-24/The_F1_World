import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import PitGarage from './PitGarage'
import PitLaneRoad from './PitLaneRoad'
import CarModel from './CarModel'

export interface TelemetryData {
  camPos: [number, number, number]
  target: [number, number, number]
  carZ: number
  phase: string
}

interface GarageCanvasProps {
  scrollProgress: number
  isOrbitEnabled?: boolean
  onStateUpdate?: (data: TelemetryData) => void
}

export function getSceneState(p: number) {
  const clampP = Math.max(0, Math.min(1, p))

  let carZ = 32
  let camX = 0
  let camY = 2.4
  let camZ = 44
  let targetX = 0
  let targetY = 1.4
  let targetZ = 20
  let phase = 'PHASE A — DRIVE APPROACH'

  if (clampP <= 0.15) {
    phase = 'PHASE A — DRIVE APPROACH'
    const t = clampP / 0.15
    carZ = 32 - t * 25 // 32 -> 7
    camX = 0
    camY = 2.4 - t * 0.4 // 2.4 -> 2.0
    camZ = carZ + 12 // 44 -> 19
    targetX = 0
    targetY = 1.2
    targetZ = carZ - 6
  } else if (clampP <= 0.28) {
    phase = 'PHASE B — TURN & DIVE IN'
    const t = (clampP - 0.15) / 0.13
    carZ = 7 - t * 7.4 // 7 -> -0.4
    camX = 0
    camY = 2.0 - t * 0.4 // 2.0 -> 1.6
    camZ = 19 - t * 18.5 // 19 -> 0.5
    targetX = 0
    targetY = 1.4
    targetZ = -4.95
  } else if (clampP <= 0.35) {
    phase = 'PHASE C.1 — ROTATE TO LEFT WALL'
    const t = (clampP - 0.28) / 0.07
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = -3.95 * t
    targetY = 1.4
    targetZ = -4.95 * (1 - t)
  } else if (clampP <= 0.48) {
    phase = 'PHASE C.1 — HOLD LEFT WALL (PROJECTS)'
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = -3.95
    targetY = 1.4
    targetZ = 0.0
  } else if (clampP <= 0.55) {
    phase = 'PHASE C.2 — ROTATE TO FRONT WALL'
    const t = (clampP - 0.48) / 0.07
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = -3.95 * (1 - t)
    targetY = 1.4
    targetZ = -4.95 * t
  } else if (clampP <= 0.68) {
    phase = 'PHASE C.2 — HOLD FRONT WALL (WORK)'
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = 0.0
    targetY = 1.4
    targetZ = -4.95
  } else if (clampP <= 0.75) {
    phase = 'PHASE C.3 — ROTATE TO RIGHT WALL'
    const t = (clampP - 0.68) / 0.07
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = 3.95 * t
    targetY = 1.4
    targetZ = -4.95 * (1 - t)
  } else if (clampP <= 0.88) {
    phase = 'PHASE C.3 — HOLD RIGHT WALL (CONTACT)'
    carZ = -0.4
    camX = 0
    camY = 1.6
    camZ = 0.5
    targetX = 3.95
    targetY = 1.4
    targetZ = 0.0
  } else {
    phase = 'PHASE D — PULL OUT TOGETHER'
    const t = (clampP - 0.88) / 0.12
    carZ = -0.4 + t * 25.4
    camX = 0
    camY = 1.6 + t * 0.8
    camZ = 0.5 + t * 36.5
    targetX = 0
    targetY = 1.2
    targetZ = carZ - 5
  }

  return {
    carZ,
    camPos: new THREE.Vector3(camX, camY, camZ),
    target: new THREE.Vector3(targetX, targetY, targetZ),
    phase,
  }
}

function CameraAndCarController({
  scrollProgress,
  isOrbitEnabled,
  onStateUpdate,
}: {
  scrollProgress: number
  isOrbitEnabled?: boolean
  onStateUpdate?: (data: TelemetryData) => void
}) {
  // Fix 2: Damped continuous scroll progress ref for 60fps/120fps fluid motion
  const smoothScrollP = useRef(scrollProgress)
  const currentCarZ = useRef(32)

  useFrame(({ camera }, delta) => {
    // Frame-rate independent smooth damping of scroll progress
    const damping = Math.min(1, delta * 10)
    smoothScrollP.current += (scrollProgress - smoothScrollP.current) * damping

    // Evaluate exact scene state on the damped continuous curve
    const state = getSceneState(smoothScrollP.current)

    if (!isOrbitEnabled) {
      camera.position.copy(state.camPos)
      camera.lookAt(state.target)
    }

    currentCarZ.current = state.carZ

    // Send live telemetry to parent (for debug readout)
    onStateUpdate?.({
      camPos: [
        Number(camera.position.x.toFixed(2)),
        Number(camera.position.y.toFixed(2)),
        Number(camera.position.z.toFixed(2)),
      ],
      target: [
        Number(state.target.x.toFixed(2)),
        Number(state.target.y.toFixed(2)),
        Number(state.target.z.toFixed(2)),
      ],
      carZ: Number(state.carZ.toFixed(2)),
      phase: state.phase,
    })
  })

  return (
    <Suspense fallback={null}>
      <CarModel position={[0, 0, currentCarZ.current]} rotation={[0, Math.PI, 0]} scale={1} />
    </Suspense>
  )
}

export default function GarageCanvas({
  scrollProgress,
  isOrbitEnabled = false,
  onStateUpdate,
}: GarageCanvasProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 2.4, 44], fov: 48, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', backgroundColor: '#0A0B10' }}
      >
        {/* World Background & Soft Atmospheric Fog */}
        <color attach="background" args={['#0A0B10']} />
        <fog attach="fog" args={['#0A0B10', 18, 60]} />

        {/* Ambient & Exterior Sun Key Lighting */}
        <ambientLight color="#1E2638" intensity={1.8} />
        <directionalLight position={[14, 20, 15]} intensity={1.2} color="#FFFFFF" castShadow={false} />
        <directionalLight position={[-10, 12, 10]} intensity={0.6} color="#E0A33C" castShadow={false} />

        {/* Environment & Road */}
        <PitLaneRoad />
        <PitGarage />

        {/* Debug Free OrbitControls */}
        {isOrbitEnabled && <OrbitControls makeDefault enableDamping />}

        {/* Animated Camera & Car Controller */}
        <CameraAndCarController
          scrollProgress={scrollProgress}
          isOrbitEnabled={isOrbitEnabled}
          onStateUpdate={onStateUpdate}
        />
      </Canvas>
    </div>
  )
}
