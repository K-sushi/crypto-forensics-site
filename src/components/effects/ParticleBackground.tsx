import { useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PointMaterial, Points } from '@react-three/drei'
import * as THREE from 'three'

function createParticlePositions() {
  const positions = new Float32Array(500 * 3)
  for (let index = 0; index < 500; index++) {
    positions[index * 3] = (Math.random() - 0.5) * 400
    positions[index * 3 + 1] = (Math.random() - 0.5) * 400
    positions[index * 3 + 2] = (Math.random() - 0.5) * 400
  }
  return positions
}

const PARTICLE_POSITIONS = createParticlePositions()

function Particles() {
  const ref = useRef<THREE.Points>(null)
  const { pointer } = useThree()

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.y += 0.0002
    ref.current.rotation.x = pointer.y * 0.05
    ref.current.rotation.z = pointer.x * 0.05
  })

  return (
    <Points ref={ref} positions={PARTICLE_POSITIONS} stride={3}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={1.5}
        sizeAttenuation
        depthWrite={false}
        opacity={0.3}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  )
}

export default function ParticleBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 120], fov: 75 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Particles />
      </Canvas>
    </div>
  )
}
