/**
 * Reveal — scroll-triggered entrance for any block.
 * variants: 'fade' | 'up' | 'down' | 'left' | 'right' | 'scale' | 'rotate'
 */
import { motion } from 'framer-motion'

const presets = {
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  up: { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -60 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: 80 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -80 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  rotate: { hidden: { opacity: 0, rotate: -6, y: 40 }, show: { opacity: 1, rotate: 0, y: 0 } },
}

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.9,
  amount = 0.25,
  once = true,
  className,
  as = 'div',
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={presets[variant] || presets.up}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
