/**
 * Skyscraper — a modern luxury residential tower, generated procedurally but
 * built to read as a real architectural visualisation rather than a game prop:
 *
 *   • Rectangular massing with elegant setbacks (slim, taller-than-wide).
 *   • A true curtain-wall facade — a fine grid of champagne-metal mullions
 *     (instanced for near-zero cost) over reflective PBR glass.
 *   • Protruding stone floor slabs that give the tower its horizontal rhythm
 *     and catch the golden-hour light.
 *   • Limestone podium, parapet caps, and a crowning spire with a beacon.
 *
 * Reflections come from the scene's sunset HDRI (see HeroCanvas). No GLB needed.
 */
import { useRef, useMemo, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import scroll from '../lib/scrollStore.js'

const dummy = new THREE.Object3D()

// Tapered setback massing — slim luxury residential proportions.
const SECTIONS = [
  { w: 3.0, d: 2.4, h: 6.05, y: 0.0 },
  { w: 2.5, d: 2.0, h: 4.95, y: 6.05 },
  { w: 2.0, d: 1.6, h: 3.85, y: 11.0 },
  { w: 1.45, d: 1.2, h: 1.65, y: 14.85 },
]
const TOP_Y = SECTIONS[SECTIONS.length - 1].y + SECTIONS[SECTIONS.length - 1].h

const FLOOR_H = 0.55 // vertical floor-to-floor rhythm
const COL_W = 0.5 // curtain-wall column spacing
const BAR = 0.035 // mullion cross-section

/** Build instance transforms for the mullion grid and the floor slabs. */
function buildFacade() {
  const mullions = [] // thin champagne-metal bars
  const slabs = [] // protruding stone floor bands

  for (const s of SECTIONS) {
    const { w, d, h, y } = s
    const hw = w / 2
    const hd = d / 2
    const cy = y + h / 2

    const nFloors = Math.max(2, Math.round(h / FLOOR_H))
    const fh = h / nFloors
    const nColX = Math.max(2, Math.round(w / COL_W))
    const cwx = w / nColX
    const nColZ = Math.max(2, Math.round(d / COL_W))
    const cwz = d / nColZ

    // Vertical mullions on front/back faces
    for (let j = 0; j <= nColX; j++) {
      const x = -hw + j * cwx
      mullions.push({ p: [x, cy, hd], s: [BAR, h, BAR] })
      mullions.push({ p: [x, cy, -hd], s: [BAR, h, BAR] })
    }
    // Vertical mullions on left/right faces
    for (let j = 0; j <= nColZ; j++) {
      const z = -hd + j * cwz
      mullions.push({ p: [hw, cy, z], s: [BAR, h, BAR] })
      mullions.push({ p: [-hw, cy, z], s: [BAR, h, BAR] })
    }
    // Horizontal mullions + protruding floor slabs at every floor line
    for (let i = 0; i <= nFloors; i++) {
      const yy = y + i * fh
      mullions.push({ p: [0, yy, hd], s: [w, BAR, BAR] })
      mullions.push({ p: [0, yy, -hd], s: [w, BAR, BAR] })
      mullions.push({ p: [hw, yy, 0], s: [BAR, BAR, d] })
      mullions.push({ p: [-hw, yy, 0], s: [BAR, BAR, d] })

      // Floor slab ring (slightly proud of the glass) — 4 bands per floor
      const ov = 0.07 // overhang
      const sh = 0.06 // slab thickness
      slabs.push({ p: [0, yy, hd + ov / 2], s: [w + ov * 2, sh, ov] })
      slabs.push({ p: [0, yy, -hd - ov / 2], s: [w + ov * 2, sh, ov] })
      slabs.push({ p: [hw + ov / 2, yy, 0], s: [ov, sh, d] })
      slabs.push({ p: [-hw - ov / 2, yy, 0], s: [ov, sh, d] })
    }
  }
  return { mullions, slabs }
}

/** One InstancedMesh of unit boxes positioned/scaled from `data`. */
function Bars({ data, material }) {
  const ref = useRef()
  useLayoutEffect(() => {
    data.forEach((b, i) => {
      dummy.position.set(b.p[0], b.p[1], b.p[2])
      dummy.scale.set(b.s[0], b.s[1], b.s[2])
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [data])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, data.length]} castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      {material}
    </instancedMesh>
  )
}

export default function Skyscraper({ position = [0, 0, 0] }) {
  const group = useRef()
  const { mullions, slabs } = useMemo(buildFacade, [])

  useFrame((state, delta) => {
    if (!group.current) return
    // Elegant slow turntable + gentle scroll-reactive lean
    group.current.rotation.y += delta * 0.05
    const targetTilt = -0.03 + scroll.progress * 0.1
    group.current.rotation.x += (targetTilt - group.current.rotation.x) * 0.05
    // Almost imperceptible breathing float
    group.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.4) * 0.05
  })

  return (
    <group ref={group} position={position}>
      {/* Limestone podium (two tiers) */}
      <mesh position={[0, -0.6, 0]} receiveShadow castShadow>
        <boxGeometry args={[3.7, 1.2, 3.1]} />
        <meshStandardMaterial color={'#cdc4b5'} metalness={0.1} roughness={0.78} envMapIntensity={1} />
      </mesh>
      <mesh position={[0, -1.45, 0]} receiveShadow castShadow>
        <boxGeometry args={[4.6, 0.5, 4.0]} />
        <meshStandardMaterial color={'#b3a994'} metalness={0.1} roughness={0.85} envMapIntensity={0.9} />
      </mesh>
      {/* Warm lobby glow band atop the podium */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[3.5, 0.18, 2.9]} />
        <meshStandardMaterial color={'#ffd9b0'} emissive={'#ff9d52'} emissiveIntensity={0.9} toneMapped={false} />
      </mesh>

      {/* Reflective glass curtain wall per section */}
      {SECTIONS.map((s, i) => (
        <mesh key={i} position={[0, s.y + s.h / 2, 0]} castShadow>
          <boxGeometry args={[s.w - 0.04, s.h - 0.02, s.d - 0.04]} />
          <meshPhysicalMaterial
            color={'#11202e'}
            metalness={0.55}
            roughness={0.06}
            clearcoat={1}
            clearcoatRoughness={0.06}
            envMapIntensity={1.9}
            reflectivity={1}
            ior={1.45}
          />
        </mesh>
      ))}

      {/* Parapet caps at each setback */}
      {SECTIONS.map((s, i) => (
        <mesh key={`cap${i}`} position={[0, s.y + s.h, 0]} castShadow>
          <boxGeometry args={[s.w + 0.1, 0.14, s.d + 0.1]} />
          <meshStandardMaterial color={'#d6cdbd'} metalness={0.15} roughness={0.7} envMapIntensity={1} />
        </mesh>
      ))}

      {/* Protruding stone floor slabs */}
      <Bars
        data={slabs}
        material={
          <meshStandardMaterial color={'#d8cfc0'} metalness={0.12} roughness={0.72} envMapIntensity={1} />
        }
      />

      {/* Champagne-metal mullion grid */}
      <Bars
        data={mullions}
        material={
          <meshStandardMaterial color={'#c2ad84'} metalness={0.9} roughness={0.32} envMapIntensity={1.6} />
        }
      />

      {/* Crown + spire + beacon */}
      <mesh position={[0, TOP_Y + 0.45, 0]} castShadow>
        <coneGeometry args={[0.3, 0.9, 4]} />
        <meshPhysicalMaterial color={'#3a4452'} metalness={1} roughness={0.12} envMapIntensity={2} />
      </mesh>
      <mesh position={[0, TOP_Y + 1.4, 0]}>
        <cylinderGeometry args={[0.014, 0.014, 1.3, 6]} />
        <meshStandardMaterial color={'#ffd9b0'} emissive={'#ff8a3d'} emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <mesh position={[0, TOP_Y + 2.1, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshStandardMaterial color={'#fff'} emissive={'#ff6b00'} emissiveIntensity={3} toneMapped={false} />
      </mesh>
      <pointLight position={[0, TOP_Y + 2.1, 0]} color={'#ff8a3d'} intensity={5} distance={9} />
    </group>
  )
}
