import { useGLTF } from '@react-three/drei'
import { useMemo } from 'react'

interface CarModelProps {
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
}

export default function CarModel({
  position = [0, 0, 32],
  rotation = [0, Math.PI, 0],
  scale = 1,
}: CarModelProps) {
  const { scene } = useGLTF('/models/car/F1_car.glb')

  // Clone scene so multiple instances don't share mutations
  const clonedScene = useMemo(() => {
    const cloned = scene.clone(true)
    cloned.traverse((child) => {
      if ('isMesh' in child && child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return cloned
  }, [scene])

  return (
    <primitive
      object={clonedScene}
      position={position}
      rotation={rotation}
      scale={scale}
    />
  )
}

useGLTF.preload('/models/car/F1_car.glb')
