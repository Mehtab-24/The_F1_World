import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import PitGarage from './PitGarage'
import PitLaneRoad from './PitLaneRoad'
import CarModel from './CarModel'

interface GarageCanvasProps {
  scrollProgress: number
}

export function getSceneState(p: number) {
  const clampP = Math.max(0, Math.min(1, p))

  let carZ = 32
  let camX = 0
  let camY = 2.4
  let camZ = 44
  let targetX = 0
  let targetY = 1.2
  let targetZ = 20

  if (clampP <= 0.30) {
    // Phase A — Drive: Car drives down pit lane from Z=32 to Z=7
    const t = clampP / 0.30
    carZ = 32 - t * 25 // 32 -> 7
    camX = 0
    camY = 2.4 - t * 0.4 // 2.4 -> 2.0
    camZ = carZ + 12 // 44 -> 19 (fixed comfortable chase distance)
    targetX = 0
    targetY = 1.2
    targetZ = carZ - 6 // looking ahead of car
  } else if (clampP <= 0.45) {
    // Phase B — Turn & dive into garage bay at Z=0
    const t = (clampP - 0.30) / 0.15
    carZ = 7 - t * 7 // 7 -> 0
    camX = 0
    camY = 2.0 - t * 0.4 // 2.0 -> 1.6
    camZ = 19 - t * 16.5 // 19 -> 2.5 (inside bay behind car at Z=0)
    targetX = 0
    targetY = 1.4
    targetZ = -4.95 // facing back wall
  } else if (clampP <= 0.60) {
    // Phase C.1 — Face Left Wall: Projects
    const t = (clampP - 0.45) / 0.15
    carZ = 0
    camX = 0
    camY = 1.6
    camZ = 2.5
    targetX = -3.95 * t
    targetY = 1.4
    targetZ = -4.95 * (1 - t) + 0.0 * t
  } else if (clampP <= 0.75) {
    // Phase C.2 — Face Front Wall: Work
    const t = (clampP - 0.60) / 0.15
    carZ = 0
    camX = 0
    camY = 1.6
    camZ = 2.5
    targetX = -3.95 * (1 - t)
    targetY = 1.4
    targetZ = 0.0 * (1 - t) - 4.95 * t
  } else if (clampP <= 0.88) {
    // Phase C.3 — Face Right Wall: Contact
    const t = (clampP - 0.75) / 0.13
    carZ = 0
    camX = 0
    camY = 1.6
    camZ = 2.5
    targetX = 3.95 * t
    targetY = 1.4
    targetZ = -4.95 * (1 - t) + 0.0 * t
  } else {
    // Phase D — Pull Out: CAR AND CAMERA EXIT TOGETHER IN LOCKSTEP!
    const t = (clampP - 0.88) / 0.12
    carZ = t * 25 // car accelerates backward out 0 -> 25
    camX = 0
    camY = 1.6 + t * 0.8 // 1.6 -> 2.4
    camZ = 2.5 + t * 34.5 // camera accelerates backward out 2.5 -> 37 (carZ + 12)
    targetX = 0
    targetY = 1.2
    targetZ = carZ - 5 // camera target stays locked on car as both exit together
  }

  return {
    carZ,
    camPos: new THREE.Vector3(camX, camY, camZ),
    target: new THREE.Vector3(targetX, targetY, targetZ),
  }
}

function CameraAndCarController({ scrollProgress }: { scrollProgress: number }) {
  const currentCamPos = useRef(new THREE.Vector3(0, 2.4, 44))
  const currentTarget = useRef(new THREE.Vector3(0, 1.2, 20))
  const currentCarZ = useRef(32)

  useFrame(({ camera }, delta) => {
    const state = getSceneState(scrollProgress)

    // Smooth lerp for camera position and target
    const lerpFactor = Math.min(1, delta * 7)
    currentCamPos.current.lerp(state.camPos, lerpFactor)
    currentTarget.current.lerp(state.target, lerpFactor)
    currentCarZ.current += (state.carZ - currentCarZ.current) * lerpFactor

    camera.position.copy(currentCamPos.current)
    camera.lookAt(currentTarget.current)
  })

  return (
    <Suspense fallback={null}>
      <CarModel position={[0, 0, currentCarZ.current]} rotation={[0, Math.PI, 0]} scale={1} />
    </Suspense>
  )
}

export default function GarageCanvas({ scrollProgress }: GarageCanvasProps) {
  return (
    <div style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 2.4, 44], fov: 48, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: false }}
        style={{ width: '100%', height: '100%', backgroundColor: '#0A0B10' }}
      >
        {/* World Background & Fog */}
        <color attach="background" args={['#0A0B10']} />
        <fog attach="fog" args={['#0A0B10', 10, 50]} />

        {/* Lighting setup */}
        <ambientLight color="#FFF4E0" intensity={0.6} />
        <directionalLight position={[12, 18, 10]} intensity={0.8} color="#FFFFFF" castShadow={false} />

        {/* Environment & Road */}
        <PitLaneRoad />
        <PitGarage />

        {/* Animated Camera & Car Controller */}
        <CameraAndCarController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  )
}
