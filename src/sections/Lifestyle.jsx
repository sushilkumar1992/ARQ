/**
 * Lifestyle Experience — emotional, full-width storytelling. A pinned cinematic
 * banner with oversized type, followed by alternating scene rows.
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import Parallax from '../components/motion/Parallax.jsx'
import { lifestyle } from '../data/site.js'

export default function Lifestyle() {
  const bannerRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: bannerRef, offset: ['start start', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const overlay = useTransform(scrollYProgress, [0, 1], [0.45, 0.8])

  return (
    <section id="lifestyle" className="relative z-10 bg-bg">
      {/* Cinematic banner */}
      <div ref={bannerRef} className="relative h-[100svh] overflow-hidden">
        <motion.img
          src={lifestyle.hero}
          alt="ARQ lifestyle"
          style={{ scale: imgScale }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <motion.div className="absolute inset-0 bg-ink" style={{ opacity: overlay }} />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
          <Reveal variant="fade">
            <p className="eyebrow mb-7 justify-center text-white/70 [&::before]:bg-primary">{lifestyle.eyebrow}</p>
          </Reveal>
          <TextReveal
            text={lifestyle.title.split('\n')}
            as="h2"
            mode="word"
            className="heading-display text-5xl text-white md:text-7xl lg:text-8xl"
          />
          <Reveal variant="up" delay={0.2}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/75">{lifestyle.lead}</p>
          </Reveal>
        </div>
      </div>

      {/* Scene rows */}
      <div className="container-luxe py-28 md:py-36">
        <div className="space-y-24 md:space-y-32">
          {lifestyle.scenes.map((s, i) => {
            const reverse = i % 2 === 1
            return (
              <div
                key={s.title}
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                  reverse ? 'md:[&>*:first-child]:order-2' : ''
                }`}
              >
                <Reveal variant={reverse ? 'left' : 'right'}>
                  <div className="overflow-hidden rounded-sm">
                    <Parallax speed={50}>
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        className="h-[60vh] w-full scale-110 object-cover"
                      />
                    </Parallax>
                  </div>
                </Reveal>
                <div>
                  <Reveal variant="up">
                    <span className="font-display text-5xl text-primary/30">{String(i + 1).padStart(2, '0')}</span>
                  </Reveal>
                  <Reveal variant="up" delay={0.1}>
                    <h3 className="mt-4 font-display text-3xl font-medium md:text-4xl">{s.title}</h3>
                  </Reveal>
                  <Reveal variant="up" delay={0.2}>
                    <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">{s.text}</p>
                  </Reveal>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
