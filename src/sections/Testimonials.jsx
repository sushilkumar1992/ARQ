/**
 * Testimonials — a luxury carousel of client success stories with smooth
 * crossfade/slide transitions, autoplay, and manual controls.
 */
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { testimonials } from '../data/site.js'

export default function Testimonials() {
  const [[index, dir], setState] = useState([0, 0])
  const count = testimonials.length

  const paginate = useCallback(
    (d) => setState(([i]) => [(i + d + count) % count, d]),
    [count],
  )

  useEffect(() => {
    const id = setInterval(() => paginate(1), 7000)
    return () => clearInterval(id)
  }, [paginate])

  const t = testimonials[index]

  const variants = {
    enter: (d) => ({ opacity: 0, x: d > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d > 0 ? -60 : 60 }),
  }

  return (
    <section id="testimonials" className="relative z-10 bg-soft py-28 md:py-36">
      <div className="container-luxe">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal variant="up">
              <p className="eyebrow mb-6">Success Stories</p>
            </Reveal>
            <TextReveal
              text={['Trusted by those', 'who expect more.']}
              className="heading-display text-4xl md:text-5xl lg:text-6xl"
            />
          </div>
          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => paginate(-1)}
              aria-label="Previous"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all hover:bg-ink hover:text-white"
            >
              ←
            </button>
            <button
              onClick={() => paginate(1)}
              aria-label="Next"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 text-ink transition-all hover:bg-ink hover:text-white"
            >
              →
            </button>
          </div>
        </div>

        <div className="relative min-h-[24rem] overflow-hidden rounded-sm bg-bg p-8 shadow-luxe md:p-16">
          <span className="pointer-events-none absolute right-10 top-0 font-display text-[12rem] leading-none text-primary/10 md:text-[18rem]">
            ”
          </span>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={index}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative grid gap-10 md:grid-cols-[auto_1fr] md:items-center"
            >
              <div className="flex items-center gap-5 md:flex-col md:items-start">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/40 md:h-28 md:w-28"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-light leading-snug text-ink md:text-3xl lg:text-[2.1rem]">
                  {t.quote}
                </p>
                <div className="mt-8">
                  <p className="font-display text-lg font-medium">{t.name}</p>
                  <p className="text-sm uppercase tracking-luxe text-muted">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="mt-8 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setState([i, i > index ? 1 : -1])}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? 'w-8 bg-primary' : 'w-2 bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
