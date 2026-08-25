import { useMemo } from 'react'
import * as THREE from 'three'

// Generate procedural floor texture with gold pit box markings
function useFloorTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 1024
    const ctx = canvas.getContext('2d')
    if (ctx) {
      // Base floor color
      ctx.fillStyle = '#0E121E'
      ctx.fillRect(0, 0, 1024, 1024)

      // Subtle grid pattern
      ctx.strokeStyle = '#182033'
      ctx.lineWidth = 1
      const gridSize = 64
      for (let x = 0; x <= 1024; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, 1024)
        ctx.stroke()
      }
      for (let y = 0; y <= 1024; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(1024, y)
        ctx.stroke()
      }

      // Gold pit box boundary line (#E0A33C)
      ctx.strokeStyle = '#E0A33C'
      ctx.lineWidth = 12
      ctx.strokeRect(128, 128, 768, 768)

      // Corner accent brackets
      ctx.lineWidth = 24
      const cornerLen = 80
      // Top-left corner
      ctx.beginPath()
      ctx.moveTo(128, 128 + cornerLen)
      ctx.lineTo(128, 128)
      ctx.lineTo(128 + cornerLen, 128)
      ctx.stroke()
      // Top-right corner
      ctx.beginPath()
      ctx.moveTo(896 - cornerLen, 128)
      ctx.lineTo(896, 128)
      ctx.lineTo(896, 128 + cornerLen)
      ctx.stroke()
      // Bottom-left corner
      ctx.beginPath()
      ctx.moveTo(128, 896 - cornerLen)
      ctx.lineTo(128, 896)
      ctx.lineTo(128 + cornerLen, 896)
      ctx.stroke()
      // Bottom-right corner
      ctx.beginPath()
      ctx.moveTo(896 - cornerLen, 896)
      ctx.lineTo(896, 896)
      ctx.lineTo(896, 896 - cornerLen)
      ctx.stroke()

      // Center stop indicator line
      ctx.fillStyle = '#E0A33C'
      ctx.fillRect(448, 496, 128, 32)
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.ClampToEdgeWrapping
    texture.wrapT = THREE.ClampToEdgeWrapping
    return texture
  }, [])
}

export default function PitGarage() {
  const floorTexture = useFloorTexture()

  return (
    <group position={[0, 0, 0]}>
      {/* ============================================================ */}
      {/* 1. EXTERIOR STRUCTURE (Phase A Approach View)               */}
      {/* ============================================================ */}

      {/* Ground floor main navy box wall structures (8m W x 10m D x 4m H) */}
      {/* Left Wall Box */}
      <mesh position={[-4.1, 2, 0]}>
        <boxGeometry args={[0.2, 4, 10]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Right Wall Box */}
      <mesh position={[4.1, 2, 0]}>
        <boxGeometry args={[0.2, 4, 10]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Back Exterior Wall Box */}
      <mesh position={[0, 2, -5.1]}>
        <boxGeometry args={[8.4, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Door Opening Front Face: Built as TWO separate wall segments + header */}
      {/* Left front door segment (2m wide x 4m tall, X from -4 to -2) */}
      <mesh position={[-3, 2, 5.05]}>
        <boxGeometry args={[2, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Right front door segment (2m wide x 4m tall, X from +2 to +4) */}
      <mesh position={[3, 2, 5.05]}>
        <boxGeometry args={[2, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Header beam over 4m door gap */}
      <mesh position={[0, 3.75, 5.05]}>
        <boxGeometry args={[4, 0.5, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Mezzanine (8m W x 10m D x 3m H), stacked at Y = 5.5m (4m to 7m) */}
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[8.2, 3, 10.2]} />
        <meshStandardMaterial
          color="#F4F2EC"
          transparent
          opacity={0.5}
          roughness={0.15}
          metalness={0.1}
        />
      </mesh>

      {/* Roofline Accent: Gold strip (8m W x 0.3m H x 0.3m D) at top front of ground floor */}
      <mesh position={[0, 4, 5.15]}>
        <boxGeometry args={[8.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* ============================================================ */}
      {/* 2. INTERIOR PANELS & SHELL (5 Planes)                         */}
      {/* ============================================================ */}

      {/* Interior Floor (8m x 10m plane facing +Y) */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial map={floorTexture} roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Back Wall — Work (8m x 4m plane at Z = -4.95, facing +Z) */}
      <group position={[0, 2, -4.95]}>
        <mesh>
          <planeGeometry args={[8, 4]} />
          <meshStandardMaterial color="#0F1424" roughness={0.6} />
        </mesh>
        {/* Telemetry/Stat Screen Representation Panel */}
        <mesh position={[0, 0.3, 0.02]}>
          <planeGeometry args={[4.5, 2.2]} />
          <meshStandardMaterial color="#172036" roughness={0.3} metalness={0.4} />
        </mesh>
        {/* Telemetry Screen Header */}
        <mesh position={[0, 1.15, 0.03]}>
          <planeGeometry args={[4.3, 0.3]} />
          <meshBasicMaterial color="#E0A33C" />
        </mesh>
      </group>

      {/* Left Wall — Projects (10m x 4m plane at X = -3.95, facing +X) */}
      <group position={[-3.95, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[10, 4]} />
          <meshStandardMaterial color="#0F1424" roughness={0.6} />
        </mesh>
        {/* Projects Display Panel */}
        <mesh position={[0, 0.2, 0.02]}>
          <planeGeometry args={[6, 2.4]} />
          <meshStandardMaterial color="#172036" roughness={0.3} metalness={0.4} />
        </mesh>
        <mesh position={[-2, 0.2, 0.03]}>
          <planeGeometry args={[1.5, 1.8]} />
          <meshStandardMaterial color="#1E2B47" />
        </mesh>
        <mesh position={[0, 0.2, 0.03]}>
          <planeGeometry args={[1.5, 1.8]} />
          <meshStandardMaterial color="#1E2B47" />
        </mesh>
        <mesh position={[2, 0.2, 0.03]}>
          <planeGeometry args={[1.5, 1.8]} />
          <meshStandardMaterial color="#1E2B47" />
        </mesh>
      </group>

      {/* Right Wall — Contact/Info (10m x 4m plane at X = 3.95, facing -X) */}
      <group position={[3.95, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[10, 4]} />
          <meshStandardMaterial color="#0F1424" roughness={0.6} />
        </mesh>
        {/* Contact Display Panel */}
        <mesh position={[0, 0.2, 0.02]}>
          <planeGeometry args={[4.5, 2.2]} />
          <meshStandardMaterial color="#172036" roughness={0.3} metalness={0.4} />
        </mesh>
      </group>

      {/* Roof / Ceiling (8m x 10m plane at Y = 3.95, facing -Y) */}
      <mesh position={[0, 3.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial color="#111625" roughness={0.7} />
      </mesh>

      {/* Suspended Light Fixture centered above parking spot */}
      {/* Light Stem Cylinder */}
      <mesh position={[0, 3.55, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
        <meshStandardMaterial color="#333846" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Emissive Disc Fixture */}
      <mesh position={[0, 3.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.08, 32]} />
        <meshStandardMaterial
          color="#FFF4E0"
          emissive="#FFE0B2"
          emissiveIntensity={1.8}
          roughness={0.2}
        />
      </mesh>

      {/* Point Light beneath suspended fixture */}
      <pointLight position={[0, 3.0, 0]} color="#FFF4E0" intensity={2.5} distance={12} decay={2} />
    </group>
  )
}
