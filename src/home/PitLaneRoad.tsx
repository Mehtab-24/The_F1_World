export default function PitLaneRoad() {
  return (
    <group position={[0, 0, 0]}>
      {/* 1. Large World Ground Plane (60m x 60m) extending past visible road */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#0A0B10" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* 2. Road / Pit Lane (6m wide x 30m long), leading from Z=5m to Z=35m */}
      <mesh position={[0, 0.001, 20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6, 30]} />
        <meshStandardMaterial color="#12141D" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* 3. Gold Centerline Stripe (0.15m wide x 30m long) */}
      <mesh position={[0, 0.002, 20]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.15, 30]} />
        <meshBasicMaterial color="#E0A33C" />
      </mesh>
    </group>
  )
}
