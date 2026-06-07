/**
 * Villa — a modern luxury waterfront residence, generated procedurally but
 * composed to read as an architectural visualisation:
 *
 *   • Two-storey massing with a cantilevered upper floor and deep eaves.
 *   • Floor-to-ceiling glass curtain walls with a fine mullion grid (instanced),
 *     warm interior glow, and a timber entrance.
 *   • Travertine podium that meets the sea, an infinity pool with a real
 *     reflective surface (MeshReflectorMaterial), loungers, hedges and trees.
 *
 * The villa stays still — the camera does the cinematic work (see HeroCanvas).
 * An `intro` ref (0..1) drives a one-time reveal: the house rises into place,
 * scales up subtly, and the interior lights warm on.
 */
import { useRef, useMemo, useLayoutEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshReflectorMaterial } from '@react-three/drei'
import * as THREE from 'three'

const dummy = new THREE.Object3D()

/* ----------------------------------------------------------------- helpers */

// Build mullion bars for a flat glass wall centred at the origin in its local
// XY plane, facing +Z. Returned as instance transforms.
function buildMullions(w, h, colStep = 0.62, rowStep = 0.72) {
  const bars = []
  const BAR = 0.04
  const depth = 0.07
  const nC = Math.max(1, Math.round(w / colStep))
  const cw = w / nC
  const nR = Math.max(1, Math.round(h / rowStep))
  const rh = h / nR
  for (let i = 0; i <= nC; i++) {
    bars.push({ p: [-w / 2 + i * cw, 0, 0.04], s: [BAR, h, depth] })
  }
  for (let j = 0; j <= nR; j++) {
    bars.push({ p: [0, -h / 2 + j * rh, 0.04], s: [w, BAR, depth] })
  }
  return bars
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
    <instancedMesh ref={ref} args={[undefined, undefined, data.length]} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      {material}
    </instancedMesh>
  )
}

/** A glass curtain wall (tinted reflective glass + mullion grid). */
function GlassWall({ w, h, position = [0, 0, 0], rotation = [0, 0, 0] }) {
  const bars = useMemo(() => buildMullions(w, h), [w, h])
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[w, h, 0.05]} />
        <meshPhysicalMaterial
          color={'#0d1922'}
          metalness={0.2}
          roughness={0.05}
          transparent
          opacity={0.55}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.6}
          ior={1.45}
        />
      </mesh>
      <Bars
        data={bars}
        material={
          <meshStandardMaterial color={'#26231d'} metalness={0.85} roughness={0.4} envMapIntensity={1.2} />
        }
      />
    </group>
  )
}

/** Stylised manicured tree — trunk + clustered organic canopy. */
function Tree({ position = [0, 0, 0], scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh castShadow position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 2.2, 8]} />
        <meshStandardMaterial color={'#5b4632'} roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 2.5, 0]}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial color={'#33502c'} roughness={0.85} flatShading />
      </mesh>
      <mesh castShadow position={[0.5, 3.05, 0.2]}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial color={'#3c5a32'} roughness={0.85} flatShading />
      </mesh>
      <mesh castShadow position={[-0.4, 2.95, -0.2]}>
        <icosahedronGeometry args={[0.75, 1]} />
        <meshStandardMaterial color={'#2e4a28'} roughness={0.85} flatShading />
      </mesh>
    </group>
  )
}

/** Minimalist sun lounger by the pool. */
function Lounger({ position = [0, 0, 0], rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow position={[0, 0.28, 0]}>
        <boxGeometry args={[0.72, 0.12, 1.9]} />
        <meshStandardMaterial color={'#ece6da'} roughness={0.7} />
      </mesh>
      <mesh castShadow position={[0, 0.55, -0.72]} rotation={[-0.55, 0, 0]}>
        <boxGeometry args={[0.72, 0.12, 0.8]} />
        <meshStandardMaterial color={'#ece6da'} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.64, 0.22, 1.82]} />
        <meshStandardMaterial color={'#cfc6b6'} roughness={0.85} />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------- villa */

export default function Villa({ position = [0, 0, 0], intro }) {
  const group = useRef()
  const lightG = useRef()
  const lightU = useRef()
  const glowG = useRef()
  const glowU = useRef()

  useFrame(() => {
    if (!group.current) return
    const e = intro ? intro.current : 1
    // One-time reveal: rise into place + subtle scale-up
    group.current.position.y = position[1] + (1 - e) * -2.4
    group.current.scale.setScalar(0.96 + e * 0.04)
    // Interior lights warm on
    if (lightG.current) lightG.current.intensity = e * 2.4
    if (lightU.current) lightU.current.intensity = e * 1.8
    if (glowG.current) glowG.current.material.emissiveIntensity = e * 1.0
    if (glowU.current) glowU.current.material.emissiveIntensity = e * 0.9
  })

  // Material colours
  const stucco = '#efe9df'
  const stone = '#ddd5c6'
  const stoneDark = '#b9b0a0'
  const wood = '#6b4a2b'

  return (
    <group ref={group} position={position}>
      {/* Travertine podium that meets the sea */}
      <mesh position={[0, -1.25, 1.5]} receiveShadow castShadow>
        <boxGeometry args={[12, 2.5, 11]} />
        <meshStandardMaterial color={stoneDark} metalness={0.1} roughness={0.85} envMapIntensity={0.9} />
      </mesh>
      {/* Deck surface */}
      <mesh position={[0, 0.01, 1.5]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 11]} />
        <meshStandardMaterial color={stone} metalness={0.1} roughness={0.8} envMapIntensity={1} />
      </mesh>

      {/* ---------- GROUND FLOOR ---------- */}
      {/* Back + side stucco walls */}
      <mesh castShadow receiveShadow position={[0, 1.5, -2.5]}>
        <boxGeometry args={[8, 3.0, 0.2]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.9, 1.5, 0]}>
        <boxGeometry args={[0.2, 3.0, 5]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[3.9, 1.5, 0]}>
        <boxGeometry args={[0.2, 3.0, 5]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      {/* Front glass curtain wall */}
      <GlassWall w={4.6} h={2.8} position={[1.3, 1.5, 2.45]} />
      {/* Timber entrance */}
      <mesh castShadow position={[-2.4, 1.4, 2.46]}>
        <boxGeometry args={[2.0, 2.8, 0.12]} />
        <meshStandardMaterial color={wood} roughness={0.6} metalness={0.05} />
      </mesh>
      <mesh castShadow position={[-2.4, 0.08, 3.0]}>
        <boxGeometry args={[2.4, 0.16, 1.0]} />
        <meshStandardMaterial color={stone} roughness={0.8} />
      </mesh>
      {/* Warm interior glow (ground) */}
      <mesh ref={glowG} position={[0, 1.5, 2.0]}>
        <planeGeometry args={[7.2, 2.5]} />
        <meshStandardMaterial color={'#ffdcae'} emissive={'#ff9d52'} emissiveIntensity={0} toneMapped={false} />
      </mesh>
      <pointLight ref={lightG} position={[0, 1.6, 0.6]} color={'#ffb066'} intensity={0} distance={9} />

      {/* ---------- CANTILEVER FLOOR SLAB ---------- */}
      <mesh castShadow receiveShadow position={[0, 3.12, 0.4]}>
        <boxGeometry args={[9, 0.25, 6]} />
        <meshStandardMaterial color={stone} metalness={0.1} roughness={0.7} envMapIntensity={1} />
      </mesh>
      {/* Glass terrace balustrade on the cantilever */}
      <mesh position={[0, 3.65, 3.32]}>
        <boxGeometry args={[8.4, 0.85, 0.05]} />
        <meshPhysicalMaterial
          color={'#9fc4d6'}
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.28}
          clearcoat={1}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* ---------- UPPER FLOOR (cantilevered, set toward the view) ---------- */}
      <mesh castShadow receiveShadow position={[0, 4.55, -1.7]}>
        <boxGeometry args={[8, 2.6, 0.2]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[-3.9, 4.55, 0.4]}>
        <boxGeometry args={[0.2, 2.6, 5]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      <mesh castShadow receiveShadow position={[3.9, 4.55, 0.4]}>
        <boxGeometry args={[0.2, 2.6, 5]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      {/* Solid stucco accent panel + full glass on the upper front */}
      <mesh castShadow position={[3.0, 4.55, 2.86]}>
        <boxGeometry args={[1.6, 2.5, 0.12]} />
        <meshStandardMaterial color={stucco} roughness={0.92} />
      </mesh>
      <GlassWall w={5.6} h={2.4} position={[-0.6, 4.55, 2.86]} />
      {/* Warm interior glow (upper) */}
      <mesh ref={glowU} position={[0, 4.55, 2.45]}>
        <planeGeometry args={[7.0, 2.2]} />
        <meshStandardMaterial color={'#ffdcae'} emissive={'#ff9d52'} emissiveIntensity={0} toneMapped={false} />
      </mesh>
      <pointLight ref={lightU} position={[0, 4.6, 0.8]} color={'#ffb066'} intensity={0} distance={9} />

      {/* ---------- ROOF (deep eave) ---------- */}
      <mesh castShadow receiveShadow position={[0, 5.95, 0.4]}>
        <boxGeometry args={[9, 0.22, 6]} />
        <meshStandardMaterial color={stoneDark} metalness={0.1} roughness={0.75} />
      </mesh>
      {/* Rooftop mechanical screen */}
      <mesh castShadow position={[2.6, 6.35, -0.8]}>
        <boxGeometry args={[1.4, 0.7, 1.4]} />
        <meshStandardMaterial color={stoneDark} roughness={0.8} />
      </mesh>

      {/* ---------- INFINITY POOL ---------- */}
      {/* Coping */}
      <mesh position={[0, 0.05, 6.6]} receiveShadow>
        <boxGeometry args={[9.2, 0.12, 4.8]} />
        <meshStandardMaterial color={stone} roughness={0.8} />
      </mesh>
      {/* Reflective water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.13, 6.6]}>
        <planeGeometry args={[8.4, 4.0]} />
        <MeshReflectorMaterial
          resolution={512}
          mirror={0.75}
          blur={[300, 90]}
          mixBlur={1.4}
          mixStrength={3.2}
          roughness={0.85}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.3}
          color={'#15323f'}
          metalness={0.55}
        />
      </mesh>

      {/* ---------- LANDSCAPING ---------- */}
      <Tree position={[-5.4, 0, -1.5]} scale={1.1} />
      <Tree position={[5.4, 0, -2.0]} scale={0.95} />
      <Tree position={[5.0, 0, 4.6]} scale={0.7} />
      {/* Low hedges flanking the deck front */}
      {[-4.5, -3.2, 3.2, 4.5].map((x, i) => (
        <mesh key={i} castShadow position={[x, 0.35, 6.9]}>
          <boxGeometry args={[1.1, 0.7, 0.55]} />
          <meshStandardMaterial color={'#33502c'} roughness={0.9} flatShading />
        </mesh>
      ))}
      {/* Loungers */}
      <Lounger position={[-2.6, 0, 5.0]} />
      <Lounger position={[2.6, 0, 5.0]} />
    </group>
  )
}
