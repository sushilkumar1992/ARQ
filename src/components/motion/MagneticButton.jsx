/**
 * MagneticButton — a button/link that subtly leans toward the cursor on hover.
 * Renders an <a> when `href` is supplied (smooth-scrolls in-page anchors via
 * Lenis), otherwise a <button>. Disabled when prefers-reduced-motion.
 */
import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { getLenis } from '../../lib/SmoothScroll.jsx'

export default function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  strength = 0.4,
  ...rest
}) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const handleClick = (e) => {
    if (href && href.startsWith('#')) {
      e.preventDefault()
      const target = document.querySelector(href)
      const lenis = getLenis()
      if (target && lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 })
      else if (target) target.scrollIntoView({ behavior: 'smooth' })
    }
    onClick?.(e)
  }

  const Tag = href ? motion.a : motion.button
  return (
    <Tag
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={handleClick}
      style={{ x: sx, y: sy }}
      className={className}
      {...rest}
    >
      {children}
    </Tag>
  )
}
