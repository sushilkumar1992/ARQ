/**
 * SMOOTH SCROLL PROVIDER
 * ----------------------------------------------------------------------------
 * Initializes Lenis, runs a single RAF loop, and pushes scroll values into the
 * mutable scrollStore. Also exposes Lenis on window so anchor links / the
 * navbar can call lenis.scrollTo() for buttery in-page navigation.
 *
 * Respects prefers-reduced-motion by disabling smoothing.
 */
import { useEffect } from 'react'
import Lenis from 'lenis'
import { setScroll } from './scrollStore.js'

let lenisInstance = null
export const getLenis = () => lenisInstance

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const lenis = new Lenis({
      duration: reduce ? 0 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
    })
    lenisInstance = lenis
    window.__lenis = lenis

    lenis.on('scroll', ({ scroll, progress, velocity }) => {
      setScroll({ scroll, progress, velocity })
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisInstance = null
    }
  }, [])

  return children
}
