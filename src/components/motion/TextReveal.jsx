/**
 * TextReveal — cinematic headline entrance.
 * Splits text into words (and optionally characters) and staggers them in with
 * a mask-style upward slide. Accepts an array of lines or a single string.
 *
 * mode: 'word' (default) | 'char'
 */
import { motion } from 'framer-motion'

const container = (stagger, delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
})

const child = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

export default function TextReveal({
  text,
  mode = 'word',
  as: Tag = 'h2',
  className = '',
  stagger = 0.045,
  delay = 0,
  once = true,
}) {
  const lines = Array.isArray(text) ? text : [text]
  const MotionTag = motion[Tag] || motion.h2

  let runningIndex = 0

  return (
    <MotionTag
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.5 }}
      aria-label={lines.join(' ')}
    >
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden pb-[0.12em]" aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden align-bottom">
              {mode === 'char' ? (
                word.split('').map((ch, ci) => (
                  <motion.span
                    key={ci}
                    variants={child}
                    className="inline-block"
                    style={{ willChange: 'transform' }}
                  >
                    {ch}
                  </motion.span>
                ))
              ) : (
                <motion.span
                  key={runningIndex++}
                  variants={child}
                  className="inline-block"
                  style={{ willChange: 'transform' }}
                >
                  {word}
                </motion.span>
              )}
              {wi < line.split(' ').length - 1 && <span>&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </MotionTag>
  )
}
