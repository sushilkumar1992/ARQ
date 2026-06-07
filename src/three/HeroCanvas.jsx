/**
 * HeroCanvas — the single, fixed, full-viewport WebGL canvas for the whole site.
 * It sits behind all content (z-0) with pointer-events disabled so the page
 * scrolls normally.
 *
 * The hero is a clean, corporate "studio product shot" of a luxury villa: a calm
 * gradient backdrop (CSS, behind a transparent canvas), neutral daylight, and a
 * single soft grounded shadow — no skyline, particles or haze competing for
 * attention. A one-time cinematic intro sweeps the camera from a wide
 * establishing shot into the framed hero angle (driven by `intro`, an eased
 * 0..1 ref shared with the villa so its reveal stays in sync). After settling,
 * the camera responds to the pointer for subtle parallax and lifts away as the
 * hero scrolls out — all in useFrame, without ever triggering a re-render.
 */
import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import * as THREE from 'three'
import Villa from './Villa.jsx'
import scroll from '../lib/scrollStore.js'

function Rig({ intro }) {
  const { camera } = useThree()
  const start = useRef(0)

  useFrame((state) => {
    // Intro timeline — eased 0..1 over ~2.8s from first frame
    if (!start.current) start.current = state.clock.elapsedTime
    const t = Math.min(1, (state.clock.elapsedTime - start.current) / 2.8)
    const e = 1 - Math.pow(1 - t, 3) // easeOutCubic
    intro.current = e

    const heroP = Math.min(1, scroll.progress / 0.14) // hero ~ first 14% of doc
    const mx = state.pointer.x
    const my = state.pointer.y

    // Settle pose — calm, framed 3/4 view across the pool, gentle parallax;
    // lifts and pulls back as the hero scrolls away.
    const tx = 6.0 + mx * 0.9 + Math.sin(state.clock.elapsedTime * 0.06) * 0.2
    const ty = 3.1 + my * 0.5 + heroP * 5
    const tz = 14 - heroP * 3.5

    // Establishing pose — wide, high, far.
    const ix = -10
    const iy = 9
    const iz = 22

    const px = THREE.MathUtils.lerp(ix, tx, e)
    const py = THREE.MathUtils.lerp(iy, ty, e)
    const pz = THREE.MathUtils.lerp(iz, tz, e)

    camera.position.x += (px - camera.position.x) * 0.08
    camera.position.y += (py - camera.position.y) * 0.08
    camera.position.z += (pz - camera.position.z) * 0.08

    const ly = THREE.MathUtils.lerp(3.4, 2.0 + heroP * 2, e)
    camera.lookAt(0, ly, 0.8)
  })
  return null
}

function Scene() {
  const intro = useRef(0)
  return (
    <>
      {/* Subtle haze so the floor melts into the backdrop — no visible horizon */}
      <fog attach="fog" args={['#0c121a', 30, 96]} />

      {/* Neutral daylight — soft, even, corporate (not golden-hour) */}
      <ambientLight intensity={0.65} color={'#eef2f8'} />
      <directionalLight
        position={[-9, 13, 7]}
        intensity={2.6}
        color={'#fff4e8'}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-near={0.5}
        shadow-camera-far={70}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
      />
      <directionalLight position={[10, 6, -6]} intensity={0.5} color={'#bcd2f0'} />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      {/* Studio floor — blends into the haze/backdrop, just catches the shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.5, 0]} receiveShadow>
        <planeGeometry args={[400, 400]} />
        <meshStandardMaterial color={'#0c121a'} roughness={1} metalness={0} />
      </mesh>

      <Villa position={[0, 0, 0]} intro={intro} />

      <Rig intro={intro} />
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  )
}

export default function HeroCanvas() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
      style={{
        background:
          'radial-gradient(125% 95% at 70% 32%, #1d2935 0%, #121a24 46%, #080c12 100%)',
      }}
    >
      <Canvas
        shadows
        dpr={[1, 1.8]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        camera={{ position: [-10, 9, 22], fov: 40, near: 0.1, far: 200 }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
