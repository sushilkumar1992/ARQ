/**
 * Signature Communities — interactive showcase of community types with parallax
 * imagery inside each card and a smooth content lift on hover.
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { communities } from '../data/site.js'

function CommunityCard({ c, i }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <Reveal variant="up" delay={(i % 3) * 0.1}>
      <article
        ref={ref}
        className="group relative h-[58vh] min-h-[420px] overflow-hidden rounded-sm"
      >
        <motion.img
          src={c.image}
          alt={c.name}
          loading="lazy"
          style={{ y }}
          className="absolute inset-0 h-[125%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent transition-opacity duration-500 group-hover:from-ink" />

        <div className="absolute inset-x-0 bottom-0 p-7 text-white">
          <span className="text-[0.6rem] uppercase tracking-luxe text-primary">{c.tag}</span>
          <h3 className="mt-2 font-display text-2xl font-medium md:text-3xl">{c.name}</h3>
          <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr]">
            <p className="overflow-hidden text-sm leading-relaxed text-white/75">
              <span className="block pt-3">{c.text}</span>
            </p>
          </div>
          <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-luxe text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            Discover <span aria-hidden>→</span>
          </span>
        </div>
      </article>
    </Reveal>
  )
}

export default function Communities() {
  return (
    <section id="communities" className="relative z-10 bg-bg py-28 md:py-36">
      <div className="container-luxe">
        <div className="mb-16 max-w-2xl">
          <Reveal variant="up">
            <p className="eyebrow mb-6">Signature Communities</p>
          </Reveal>
          <TextReveal
            text={['Worlds designed', 'around how you live.']}
            className="heading-display text-4xl md:text-5xl lg:text-6xl"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {communities.map((c, i) => (
            <CommunityCard key={c.name} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
