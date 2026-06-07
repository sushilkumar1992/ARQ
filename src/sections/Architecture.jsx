/**
 * Architectural Excellence — a tall, cinematic section. A sticky editorial column
 * sits beside three large feature panels that scale/parallax through the
 * viewport, conveying design philosophy, sustainability, and smart living.
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { architecture } from '../data/site.js'

function Panel({ f, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.1])
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%'])

  return (
    <div ref={ref} className="relative h-[80vh] overflow-hidden rounded-sm">
      <motion.img
        src={f.image}
        alt={f.title}
        loading="lazy"
        style={{ scale }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
      <motion.div style={{ y }} className="absolute inset-x-0 bottom-0 p-10 text-white">
        <span className="font-display text-5xl text-primary/90">{String(i + 1).padStart(2, '0')}</span>
        <h3 className="mt-3 font-display text-3xl font-medium md:text-4xl">{f.title}</h3>
        <p className="mt-3 max-w-md leading-relaxed text-white/75">{f.text}</p>
      </motion.div>
    </div>
  )
}

export default function Architecture() {
  return (
    <section id="architecture" className="relative z-10 bg-soft py-28 md:py-36">
      <div className="container-luxe grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Sticky editorial column */}
        <div className="lg:sticky lg:top-28 lg:h-fit">
          <Reveal variant="up">
            <p className="eyebrow mb-6">{architecture.eyebrow}</p>
          </Reveal>
          <TextReveal
            text={architecture.title.split(' ').reduce((acc, w, idx) => {
              const line = Math.floor(idx / 3)
              acc[line] = acc[line] ? `${acc[line]} ${w}` : w
              return acc
            }, [])}
            className="heading-display text-3xl md:text-4xl lg:text-5xl"
          />
          <Reveal variant="up" delay={0.15}>
            <p className="mt-8 max-w-md leading-relaxed text-muted">{architecture.lead}</p>
          </Reveal>
          <Reveal variant="up" delay={0.25}>
            <div className="mt-10 h-px w-full bg-ink/10" />
            <p className="mt-6 font-display text-2xl italic text-ink/80">
              “Design that feels inevitable.”
            </p>
          </Reveal>
        </div>

        {/* Panels */}
        <div className="space-y-6 md:space-y-8">
          {architecture.features.map((f, i) => (
            <Panel key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
