/**
 * Atmosphere — floating luxury particles + soft volumetric light rays. The
 * particles drift slowly upward and recycle; the rays are large additive planes
 * that shimmer with the golden-hour light. Cheap, GPU-friendly, all transform/
 * opacity driven.
 */
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Particles({ count = 600 }) {
  const ref = useRef()
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 60
      positions[i * 3 + 1] = Math.random() * 40 - 6
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40 - 6
      speeds[i] = 0.2 + Math.random() * 0.6
    }
    return { positions, speeds }
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current) return
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * delta * 0.6
      arr[i * 3 + 0] += Math.sin(state.clock.elapsedTime * 0.2 + i) * delta * 0.05
      if (arr[i * 3 + 1] > 34) arr[i * 3 + 1] = -6
    }
    ref.current.geometry.attributes.position.needsUpdate = true
    ref.current.rotation.y = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color={'#ffd9b0'}
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function LightRays() {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    group.current.children.forEach((m, i) => {
      m.material.opacity = 0.05 + Math.abs(Math.sin(state.clock.elapsedTime * 0.3 + i)) * 0.06
    })
  })
  return (
    <group ref={group} position={[-10, 6, -14]} rotation={[0, 0, 0.3]}>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[i * 2.2, 0, 0]} rotation={[0, 0, 0.08 * i]}>
          <planeGeometry args={[1.4, 44]} />
          <meshBasicMaterial
            color={'#ffb066'}
            transparent
            opacity={0.08}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

export default function Atmosphere() {
  return (
    <group>
      <Particles />
      <LightRays />
    </group>
  )
}
