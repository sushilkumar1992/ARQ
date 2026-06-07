/**
 * MUTABLE SCROLL STORE
 * ----------------------------------------------------------------------------
 * A plain mutable singleton — intentionally NOT React state. Lenis writes the
 * latest scroll values here on every frame; the R3F scene reads them inside
 * useFrame. Because nothing here triggers a setState, scrolling never causes a
 * React re-render. Components that genuinely need a re-render (rare) can
 * subscribe via `subscribe()`.
 */
export const scroll = {
  /** absolute scroll position in px */
  y: 0,
  /** 0..1 progress across the whole document */
  progress: 0,
  /** instantaneous velocity from Lenis */
  velocity: 0,
  /** viewport height cache */
  vh: typeof window !== 'undefined' ? window.innerHeight : 800,
}

const listeners = new Set()

export function setScroll({ scroll: y, progress, velocity }) {
  scroll.y = y
  scroll.progress = progress
  scroll.velocity = velocity
  for (const fn of listeners) fn(scroll)
}

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

if (typeof window !== 'undefined') {
  window.addEventListener('resize', () => {
    scroll.vh = window.innerHeight
  })
}

export default scroll
