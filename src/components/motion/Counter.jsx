/**
 * Counter — animated count-up when scrolled into view. Handles decimals and
 * large numbers (e.g. 14000 -> "14,000"). prefix/suffix wrap the value.
 */
import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'

function format(n, decimals) {
  const fixed = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString()
  const [int, dec] = fixed.split('.')
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return dec ? `${withCommas}.${dec}` : withCommas
}

export default function Counter({
  value,
  prefix = '',
  suffix = '',
  duration = 2,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const decimals = String(value).includes('.') ? String(value).split('.')[1].length : 0
  const [display, setDisplay] = useState(format(0, decimals))

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(format(v, decimals)),
    })
    return () => controls.stop()
  }, [inView, value, duration, decimals])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
