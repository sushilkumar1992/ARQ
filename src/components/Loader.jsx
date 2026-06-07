/**
 * Loader — the opening sequence. An animated skyline draws itself in, the ARQ
 * monogram reveals, a percentage counter races to 100, a light sweep crosses
 * the screen, and the curtain lifts to reveal the hero. Calls onComplete when
 * finished so the hero text reveal can begin.
 */
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ onComplete }) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let raf
    const start = performance.now()
    const DURATION = 2200
    const tick = (now) => {
      const t = Math.min(1, (now - start) / DURATION)
      const eased = 1 - Math.pow(1 - t, 3)
      setCount(Math.round(eased * 100))
      if (t < 1) raf = requestAnimationFrame(tick)
      else setTimeout(() => setDone(true), 350)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (done) {
      const id = setTimeout(() => onComplete?.(), 1000)
      return () => clearTimeout(id)
    }
  }, [done, onComplete])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink text-white"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
        >
          {/* Light sweep */}
          <motion.div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, transparent 35%, rgba(255,107,0,0.18) 50%, transparent 65%)',
              backgroundSize: '300% 100%',
            }}
            initial={{ backgroundPosition: '150% 0' }}
            animate={{ backgroundPosition: '-150% 0' }}
            transition={{ duration: 2.4, ease: 'easeInOut', repeat: Infinity }}
          />

          {/* Drawn skyline */}
          <svg
            width="280"
            height="90"
            viewBox="0 0 280 90"
            fill="none"
            className="mb-8 opacity-80"
          >
            <motion.path
              d="M0 90 L0 60 L18 60 L18 40 L34 40 L34 55 L52 55 L52 22 L62 12 L72 22 L72 55 L92 55 L92 35 L108 35 L108 48 L126 48 L126 18 L140 6 L154 18 L154 48 L172 48 L172 38 L188 38 L188 55 L208 55 L208 30 L224 30 L224 50 L242 50 L242 42 L262 42 L262 60 L280 60 L280 90 Z"
              stroke="#FF6B00"
              strokeWidth="1.2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />
          </svg>

          {/* Monogram */}
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.6em', y: 10 }}
            animate={{ opacity: 1, letterSpacing: '0.28em', y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-6xl font-semibold tracking-wider2 md:text-7xl"
          >
            ARQ
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-4 text-[0.65rem] uppercase tracking-luxe text-white/60"
          >
            Architecting Extraordinary Living
          </motion.p>

          {/* Counter + progress line */}
          <div className="absolute bottom-10 left-0 right-0 px-8 md:px-16">
            <div className="mx-auto flex max-w-[1400px] items-end justify-between">
              <span className="font-display text-5xl font-light text-white/90 md:text-7xl">
                {count}
                <span className="text-primary">%</span>
              </span>
              <span className="mb-2 text-[0.65rem] uppercase tracking-luxe text-white/40">
                Loading Experience
              </span>
            </div>
            <div className="mx-auto mt-4 h-px max-w-[1400px] bg-white/15">
              <motion.div
                className="h-full bg-primary"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
