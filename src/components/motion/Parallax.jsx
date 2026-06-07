/**
 * Parallax — translates children on the Y axis as the element scrolls through
 * the viewport, using Framer Motion's useScroll/useTransform (transform-only,
 * GPU-friendly). `speed` is the total px travel across the scroll range.
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Parallax({
  children,
  speed = 80,
  className = '',
  axis = 'y',
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const value = useTransform(scrollYProgress, [0, 1], [speed, -speed])

  return (
    <motion.div
      ref={ref}
      style={axis === 'y' ? { y: value } : { x: value }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
