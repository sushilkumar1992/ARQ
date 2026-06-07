/**
 * Skyline — an instanced field of silhouette towers receding into golden-hour
 * haze, framing the hero skyscraper. Uses a single InstancedMesh for hundreds
 * of buildings at near-zero cost. Two rows at different depths add layering.
 */
import { useRef, useMemo, useLayoutEffect } from 'react'
import * as THREE from 'three'

const dummy = new THREE.Object3D()

function makeRow({ count, zBase, zJitter, spread, minH, maxH, seed }) {
  const items = []
  let s = seed
  const rand = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  for (let i = 0; i < count; i++) {
    const x = (rand() - 0.5) * spread
    const z = zBase + (rand() - 0.5) * zJitter
    const h = minH + rand() * (maxH - minH)
    const w = 0.4 + rand() * 0.7
    items.push({ x, z, h, w, d: w * (0.8 + rand() * 0.6) })
  }
  return items
}

function Row({ data, color }) {
  const ref = useRef()
  useLayoutEffect(() => {
    data.forEach((b, i) => {
      dummy.position.set(b.x, b.h / 2 - 2.5, b.z)
      dummy.scale.set(b.w, b.h, b.d)
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [data])

  return (
    <instancedMesh ref={ref} args={[null, null, data.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.7} envMapIntensity={0.6} />
    </instancedMesh>
  )
}

export default function Skyline() {
  const back = useMemo(
    () => makeRow({ count: 90, zBase: -26, zJitter: 10, spread: 90, minH: 3, maxH: 13, seed: 7 }),
    [],
  )
  const mid = useMemo(
    () => makeRow({ count: 60, zBase: -15, zJitter: 6, spread: 64, minH: 2, maxH: 9, seed: 23 }),
    [],
  )

  return (
    <group>
      <Row data={back} color={'#161b22'} />
      <Row data={mid} color={'#1d242d'} />
      {/* Reflective ground / waterfront */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color={'#0b0e12'} metalness={0.9} roughness={0.25} envMapIntensity={1.2} />
      </mesh>
    </group>
  )
}
