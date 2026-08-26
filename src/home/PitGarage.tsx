import { useMemo } from 'react'
import * as THREE from 'three'

// Generate procedural floor texture with worn grime, tire skid marks & gold pit box markings (optimized 512x512)
function useFloorTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    if (ctx) {
      // Base floor color
      ctx.fillStyle = '#0E121E'
      ctx.fillRect(0, 0, 512, 512)

      // Worn pavement grime / noise variation
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)'
      for (let i = 0; i < 200; i++) {
        const rx = Math.random() * 512
        const ry = Math.random() * 512
        const rw = 10 + Math.random() * 40
        const rh = 5 + Math.random() * 20
        ctx.fillRect(rx, ry, rw, rh)
      }

      // Tire skid marks inside pit box
      ctx.strokeStyle = 'rgba(10, 12, 18, 0.7)'
      ctx.lineWidth = 18
      ctx.beginPath()
      ctx.moveTo(190, 512)
      ctx.quadraticCurveTo(195, 300, 200, 150)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(320, 512)
      ctx.quadraticCurveTo(315, 300, 310, 150)
      ctx.stroke()

      // Subtle grid pattern
      ctx.strokeStyle = '#182033'
      ctx.lineWidth = 1
      const gridSize = 32
      for (let x = 0; x <= 512; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke()
      }
      for (let y = 0; y <= 512; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke()
      }

      // Gold pit box boundary line (#E0A33C)
      ctx.strokeStyle = '#E0A33C'
      ctx.lineWidth = 6
      ctx.strokeRect(64, 64, 384, 384)

      // Corner accent brackets
      ctx.lineWidth = 12
      const cornerLen = 40
      ctx.beginPath(); ctx.moveTo(64, 64 + cornerLen); ctx.lineTo(64, 64); ctx.lineTo(64 + cornerLen, 64); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(448 - cornerLen, 64); ctx.lineTo(448, 64); ctx.lineTo(448, 64 + cornerLen); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(64, 448 - cornerLen); ctx.lineTo(64, 448); ctx.lineTo(64 + cornerLen, 448); ctx.stroke()
      ctx.beginPath(); ctx.moveTo(448 - cornerLen, 448); ctx.lineTo(448, 448); ctx.lineTo(448, 448 - cornerLen); ctx.stroke()

      // Center stop indicator line
      ctx.fillStyle = '#E0A33C'
      ctx.fillRect(224, 248, 64, 16)
    }

    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = THREE.ClampToEdgeWrapping
    texture.wrapT = THREE.ClampToEdgeWrapping
    return texture
  }, [])
}

// Procedural texture for Code-Bhasha physical screen (optimized 512x256)
function useCodeBhashaScreenTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#0B0F19'
      ctx.fillRect(0, 0, 512, 256)
      ctx.fillStyle = '#131A2B'
      ctx.fillRect(0, 0, 512, 24)
      ctx.fillStyle = '#E0A33C'
      ctx.font = 'bold 10px "IBM Plex Mono", monospace'
      ctx.fillText('CODE-BHASHA // MULTI-LINGUAL COMPILER IDE v2.4', 12, 16)
      ctx.fillStyle = '#FF5F56'; ctx.beginPath(); ctx.arc(470, 12, 4, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#FFBD2E'; ctx.beginPath(); ctx.arc(485, 12, 4, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#27C93F'; ctx.beginPath(); ctx.arc(500, 12, 4, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#172036'; ctx.fillRect(0, 24, 110, 232)

      ctx.font = '9px "IBM Plex Mono", monospace'
      const codeLines = [
        { num: '01', text: 'import { Compiler } from "@code-bhasha/core"', color: '#E0A33C' },
        { num: '02', text: 'async function executeCode(source: string) {', color: '#F4F2EC' },
        { num: '03', text: '  const ast = await Compiler.parse(source)', color: '#8AB4F8' },
        { num: '04', text: '  return await Compiler.run(ast)', color: '#34A853' },
        { num: '05', text: '}', color: '#F4F2EC' },
      ]
      codeLines.forEach((line, idx) => {
        const y = 48 + idx * 18
        ctx.fillStyle = '#6E7080'; ctx.fillText(line.num, 120, y)
        ctx.fillStyle = line.color; ctx.fillText(line.text, 140, y)
      })
    }
    return new THREE.CanvasTexture(canvas)
  }, [])
}

// Procedural texture for Work Telemetry Timing Board (optimized 512x256)
function useTimingBoardTexture() {
  return useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.fillStyle = '#080C14'
      ctx.fillRect(0, 0, 512, 256)
      ctx.fillStyle = '#E0A33C'
      ctx.fillRect(0, 0, 512, 28)
      ctx.fillStyle = '#0A0B10'
      ctx.font = 'bold 12px "IBM Plex Mono", monospace'
      ctx.fillText('PADDOCK TELEMETRY BOARD // REAL-TIME PERFORMANCE METRICS', 12, 18)

      const metrics = [
        { label: 'API LATENCY', val: '450ms → 300ms', delta: '-33.3%' },
        { label: 'LOAD SPEED', val: '30% IMPROVEMENT', delta: 'OPTIMIZED' },
        { label: 'UPTIME', val: '99.9% RELIABILITY', delta: 'PROD READY' },
        { label: 'PADDOCK SECTOR', val: 'LEADERSHIP', delta: 'SECTOR 01' },
      ]
      metrics.forEach((m, idx) => {
        const col = idx % 2
        const row = Math.floor(idx / 2)
        const x = 16 + col * 242
        const y = 42 + row * 100
        ctx.fillStyle = '#101626'; ctx.fillRect(x, y, 230, 90)
        ctx.strokeStyle = '#E0A33C'; ctx.lineWidth = 1; ctx.strokeRect(x, y, 230, 90)
        ctx.fillStyle = '#6E7080'; ctx.font = '9px "IBM Plex Mono", monospace'; ctx.fillText(m.label, x + 12, y + 20)
        ctx.fillStyle = '#E0A33C'; ctx.font = 'bold 16px "IBM Plex Mono", monospace'; ctx.fillText(m.val, x + 12, y + 48)
        ctx.fillStyle = '#34A853'; ctx.font = 'bold 9px "IBM Plex Mono", monospace'; ctx.fillText(`▶ ${m.delta}`, x + 12, y + 74)
      })
    }
    return new THREE.CanvasTexture(canvas)
  }, [])
}

// 3D Physical Trophy Mesh Component
function GoldTrophyProp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.15, 16]} />
        <meshStandardMaterial color="#101420" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 0.35, 16]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.15} metalness={0.95} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.3, 0.12, 0.45, 16]} />
        <meshStandardMaterial color="#E0A33C" emissive="#7A5210" emissiveIntensity={0.2} roughness={0.1} metalness={0.98} />
      </mesh>
      <mesh position={[-0.32, 0.4, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.18, 0.03, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.1} metalness={0.98} />
      </mesh>
      <mesh position={[0.32, 0.4, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.18, 0.03, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.1} metalness={0.98} />
      </mesh>
      <mesh position={[0, 0.72, 0]}>
        <octahedronGeometry args={[0.12]} />
        <meshStandardMaterial color="#FFF4E0" emissive="#E0A33C" emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

// Low-Poly Clutter Props: Stacked Racing Slick Tires
function StackedTiresProp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {[0, 0.28, 0.56].map((yOffset, idx) => (
        <group key={idx} position={[0, yOffset, 0]}>
          <mesh>
            <cylinderGeometry args={[0.42, 0.42, 0.26, 20]} />
            <meshStandardMaterial color="#12141C" roughness={0.9} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.131, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.01, 16]} />
            <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.8} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

// Low-Poly Clutter Props: Telemetry Tool Cart Cabinet
function ToolCartProp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.8, 0.9, 0.6]} />
        <meshStandardMaterial color="#182338" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0.42, 0.85, 0]}>
        <boxGeometry args={[0.04, 0.1, 0.4]} />
        <meshStandardMaterial color="#E0A33C" metalness={0.9} />
      </mesh>
    </group>
  )
}

export default function PitGarage() {
  const floorTexture = useFloorTexture()
  const codeBhashaTexture = useCodeBhashaScreenTexture()
  const timingBoardTexture = useTimingBoardTexture()

  return (
    <group position={[0, 0, 0]}>
      {/* ============================================================ */}
      {/* 1. INTERIOR LIGHTING (Consolidated 2 Point Lights for Performance) */}
      {/* ============================================================ */}

      {/* Overhead High-Power Central Light */}
      <pointLight position={[0, 3.2, 0]} color="#FFF4E0" intensity={26.0} distance={18} decay={2} castShadow={false} />

      {/* Interior Soft Fill Light */}
      <pointLight position={[0, 2.2, 0]} color="#FFE0B2" intensity={14.0} distance={12} decay={2} castShadow={false} />

      {/* ============================================================ */}
      {/* 2. EXTERIOR STRUCTURE & MATERIALS                             */}
      {/* ============================================================ */}

      {/* Ground Floor Main Body Box: Deep Navy (#131A2B) */}
      <mesh position={[-4.1, 2, 0]}>
        <boxGeometry args={[0.2, 4, 10]} />
        <meshStandardMaterial color="#131A2B" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[4.1, 2, 0]}>
        <boxGeometry args={[0.2, 4, 10]} />
        <meshStandardMaterial color="#131A2B" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[0, 2, -5.1]}>
        <boxGeometry args={[8.4, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.3} metalness={0.3} />
      </mesh>

      {/* Upper Mezzanine Level: Off-White Glazed Windows (#F4F2EC, Opacity 0.65) */}
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[8.2, 3, 10.2]} />
        <meshStandardMaterial
          color="#F4F2EC"
          transparent
          opacity={0.65}
          roughness={0.1}
          metalness={0.2}
        />
      </mesh>

      {/* Exterior Front Roofline Fascia Strip: Gold (#E0A33C) */}
      <mesh position={[0, 4.0, 5.15]}>
        <boxGeometry args={[8.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#E0A33C" emissive="#E0A33C" emissiveIntensity={0.6} roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Exterior Front Door Posts */}
      <mesh position={[-3, 2, 5.05]}>
        <boxGeometry args={[2, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[3, 2, 5.05]}>
        <boxGeometry args={[2, 4, 0.2]} />
        <meshStandardMaterial color="#131A2B" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Interior Roofline Gold Accent (Moved forward Z=5.8 to avoid frustum clip) */}
      <mesh position={[0, 4.2, 5.8]}>
        <boxGeometry args={[8.4, 0.3, 0.3]} />
        <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* ============================================================ */}
      {/* 3. INTERIOR ROOM PANELS & CEILING                             */}
      {/* ============================================================ */}

      {/* Worn Floor with Grime & Skid Marks */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial map={floorTexture} roughness={0.4} metalness={0.15} />
      </mesh>

      {/* Ceiling Plane */}
      <mesh position={[0, 3.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 10]} />
        <meshStandardMaterial color="#141A28" roughness={0.5} />
      </mesh>

      {/* Glowing Gold LED Accent Strips along Ceiling Margin */}
      <mesh position={[-3.9, 3.9, 0]}>
        <boxGeometry args={[0.06, 0.06, 9.8]} />
        <meshStandardMaterial color="#E0A33C" emissive="#E0A33C" emissiveIntensity={1.5} />
      </mesh>
      <mesh position={[3.9, 3.9, 0]}>
        <boxGeometry args={[0.06, 0.06, 9.8]} />
        <meshStandardMaterial color="#E0A33C" emissive="#E0A33C" emissiveIntensity={1.5} />
      </mesh>

      {/* Ceiling Overhead Light Fixture */}
      <mesh position={[0, 3.55, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.7, 16]} />
        <meshStandardMaterial color="#333846" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 3.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.08, 32]} />
        <meshStandardMaterial
          color="#FFF4E0"
          emissive="#FFE0B2"
          emissiveIntensity={3.5}
          roughness={0.1}
        />
      </mesh>

      {/* ============================================================ */}
      {/* 4. PHYSICAL 3D WALL CONTENT & CLUTTER PROPS                  */}
      {/* ============================================================ */}

      {/* --- LEFT WALL (PROJECTS) at X = -3.95 --- */}
      <group position={[-3.95, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[10, 4]} />
          <meshStandardMaterial color="#101524" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.2, 0.06]}>
          <boxGeometry args={[4.4, 2.3, 0.08]} />
          <meshStandardMaterial color="#172033" roughness={0.2} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.2, 0.11]}>
          <planeGeometry args={[4.2, 2.1]} />
          <meshStandardMaterial map={codeBhashaTexture} emissive="#8AB4F8" emissiveIntensity={0.2} roughness={0.2} />
        </mesh>
        <mesh position={[1.8, -0.8, 0.3]}>
          <boxGeometry args={[1.2, 0.08, 0.5]} />
          <meshStandardMaterial color="#131A2B" roughness={0.3} metalness={0.8} />
        </mesh>
        <GoldTrophyProp position={[1.8, -0.74, 0.3]} />
      </group>

      {/* --- FRONT WALL (WORK) at Z = -4.95 --- */}
      <group position={[0, 2, -4.95]}>
        <mesh>
          <planeGeometry args={[8, 4]} />
          <meshStandardMaterial color="#101524" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.2, 0.06]}>
          <boxGeometry args={[5.4, 2.7, 0.08]} />
          <meshStandardMaterial color="#172033" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0.2, 0.07]}>
          <boxGeometry args={[5.46, 2.76, 0.04]} />
          <meshStandardMaterial color="#E0A33C" roughness={0.2} metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.2, 0.11]}>
          <planeGeometry args={[5.2, 2.5]} />
          <meshStandardMaterial map={timingBoardTexture} emissive="#E0A33C" emissiveIntensity={0.25} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.6, 0.2]}>
          <boxGeometry args={[5.6, 0.1, 0.2]} />
          <meshStandardMaterial color="#FFF4E0" emissive="#FFF4E0" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* --- RIGHT WALL (CONTACT) at X = 3.95 --- */}
      <group position={[3.95, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[10, 4]} />
          <meshStandardMaterial color="#101524" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.2, 0.06]}>
          <boxGeometry args={[4.2, 2.3, 0.08]} />
          <meshStandardMaterial color="#161E30" roughness={0.3} metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.2, 0.09]}>
          <boxGeometry args={[4.0, 2.1, 0.04]} />
          <meshStandardMaterial color="#E0A33C" emissive="#E0A33C" emissiveIntensity={0.3} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.6, 0.3]} rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.18, 0.3, 16]} />
          <meshStandardMaterial color="#333846" metalness={0.9} />
        </mesh>
      </group>

      {/* --- INTERIOR CLUTTER PROPS --- */}
      <StackedTiresProp position={[-3.2, 0.14, -4.2]} />
      <ToolCartProp position={[3.2, 0.0, -4.2]} />
    </group>
  )
}
