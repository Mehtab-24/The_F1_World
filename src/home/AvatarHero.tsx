import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface AvatarModelProps {
  scrollProgress: number
}

// Procedural high-detail 3D F1 Driver Helmet & Pedestal Avatar
function DriverHelmetModel({ scrollProgress }: AvatarModelProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Calculate smooth scroll-scrubbed orbit rotation
  useFrame(() => {
    if (!groupRef.current) return

    // Step 1: Opening reveal orbit range (scrollProgress 0 -> 0.25)
    // Partial orbit scrub: yaws from -0.45 to +0.45 radians, slight pitch
    const orbitProgress = Math.min(1, scrollProgress / 0.25)
    const targetRotationY = -0.45 + orbitProgress * 0.9
    const targetRotationX = Math.sin(orbitProgress * Math.PI) * 0.12

    // Continuous smooth lerp
    groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.1
    groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.1

    // Gentle floating motion
    const floatY = Math.sin(Date.now() * 0.0015) * 0.05
    groupRef.current.position.y = floatY
  })

  // Pre-create canvas texture for driver badge & telemetry accents
  const badgeTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#131A2B'
      ctx.fillRect(0, 0, 512, 512)
      ctx.fillStyle = '#E0A33C'
      ctx.font = 'bold 180px "IBM Plex Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('44', 256, 256)
      ctx.strokeStyle = '#E0A33C'
      ctx.lineWidth = 12
      ctx.strokeRect(32, 32, 448, 448)
    }
    return new THREE.CanvasTexture(canvas)
  }, [])

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* 1. Main Helmet Dome */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.9, 64, 64, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
        <meshStandardMaterial
          color="#131A2B"
          roughness={0.25}
          metalness={0.7}
        />
      </mesh>

      {/* 2. Lower Helmet Jaw & Chin Guard */}
      <mesh position={[0, -0.3, 0.15]} rotation={[0.2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.88, 0.75, 0.65, 32]} />
        <meshStandardMaterial
          color="#0F1424"
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* 3. Gold Aero Visor */}
      <mesh position={[0, 0.15, 0.42]} rotation={[-0.15, 0, 0]} castShadow>
        <sphereGeometry args={[0.89, 32, 32, 0.65 * Math.PI, 0.7 * Math.PI, 0.25 * Math.PI, 0.38 * Math.PI]} />
        <meshStandardMaterial
          color="#E0A33C"
          emissive="#7A5210"
          emissiveIntensity={0.3}
          roughness={0.1}
          metalness={0.95}
        />
      </mesh>

      {/* Visor Top Rubber Seal */}
      <mesh position={[0, 0.42, 0.44]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[1.35, 0.06, 0.12]} />
        <meshStandardMaterial color="#0A0B10" roughness={0.9} />
      </mesh>

      {/* 4. Gold Aero Top Fins / Spoiler */}
      <mesh position={[0, 0.95, -0.2]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[0.4, 0.12, 0.5]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.85} />
      </mesh>
      <mesh position={[-0.35, 0.88, -0.15]} rotation={[-0.3, 0, -0.3]}>
        <boxGeometry args={[0.12, 0.08, 0.4]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.85} />
      </mesh>
      <mesh position={[0.35, 0.88, -0.15]} rotation={[-0.3, 0, 0.3]}>
        <boxGeometry args={[0.12, 0.08, 0.4]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.85} />
      </mesh>

      {/* 5. Side Driver Badges (#44) */}
      <mesh position={[-0.88, 0.1, 0.1]} rotation={[0, -Math.PI / 2 + 0.3, 0]}>
        <planeGeometry args={[0.4, 0.4]} />
        <meshBasicMaterial map={badgeTexture} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0.88, 0.1, 0.1]} rotation={[0, Math.PI / 2 - 0.3, 0]}>
        <planeGeometry args={[0.4, 0.4]} />
        <meshBasicMaterial map={badgeTexture} transparent opacity={0.9} />
      </mesh>

      {/* 6. Carbon Pedestal / Stand Base */}
      <mesh position={[0, -0.85, 0]}>
        <cylinderGeometry args={[0.7, 0.85, 0.35, 32]} />
        <meshStandardMaterial color="#0E121E" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Glowing Gold Pedestal Ring */}
      <mesh position={[0, -0.7, 0]}>
        <torusGeometry args={[0.72, 0.03, 16, 64]} />
        <meshStandardMaterial color="#E0A33C" emissive="#E0A33C" emissiveIntensity={1.2} />
      </mesh>
    </group>
  )
}

export default function AvatarHero({ scrollProgress }: { scrollProgress: number }) {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0.2, 3.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <ambientLight intensity={0.8} color="#F4F2EC" />
        <directionalLight position={[5, 8, 6]} intensity={1.5} color="#FFFFFF" />
        <directionalLight position={[-6, -2, -4]} intensity={0.6} color="#E0A33C" />
        <pointLight position={[0, 1.5, 2]} intensity={1.2} color="#FFF4E0" />

        <DriverHelmetModel scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  )
}
