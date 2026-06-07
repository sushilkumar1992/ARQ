/**
 * Hero — full-screen cinematic intro built around the photoreal villa render.
 * The image gets a slow Ken-Burns zoom plus scroll parallax for depth, with
 * legibility gradients over it. Content animates in once the loader finishes
 * (`ready`) with a staggered, masked reveal; a glass "featured residence" card
 * ties the copy to the residence on screen.
 */
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { hero, developments, metrics } from '../data/site.js'
import images from '../data/images.js'
import MagneticButton from '../components/motion/MagneticButton.jsx'

const featured = developments.find((d) => d.name.includes('Selene')) || developments[0]
const stats = metrics.slice(0, 3)

// Shared stagger orchestration once `ready` flips true.
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
}
const rise = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
}
const line = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  // Parallax: the render drifts up slower than the page for depth.
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const imgOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.5])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-[5vh] pt-[22vh] text-white"
    >
      {/* Photoreal villa render — Ken-Burns zoom + scroll parallax */}
      <motion.div className="absolute inset-0 overflow-hidden" style={{ y: imgY, opacity: imgOpacity }}>
        <motion.img
          src={images.heroVilla}
          alt="Luxury waterfront villa"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: 'easeOut' }}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Legibility gradients over the render */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-ink/10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate={ready ? 'show' : 'hidden'}
        className="container-luxe relative"
      >
        {/* Eyebrow + live status */}
        <motion.div variants={rise} className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="eyebrow text-white/70 [&::before]:bg-primary">{hero.eyebrow}</span>
          <span className="inline-flex items-center gap-2 text-[0.65rem] uppercase tracking-luxe text-white/55">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Now Selling · Palm Jebel Ali
          </span>
        </motion.div>

        {/* Headline — per-line mask reveal */}
        <h1 className="heading-display max-w-5xl text-[12vw] leading-[0.92] !text-white sm:text-[10vw] md:text-[7.5vw] lg:text-[6.2vw]">
          {hero.headline.map((text, li) => (
            <span key={li} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                variants={line}
                className="inline-block"
                transition={{ delay: 0.15 + li * 0.12 }}
              >
                {li === 1 ? <span className="text-gradient-luxe">{text}</span> : text}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          variants={rise}
          className="mt-8 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
        >
          {hero.subheadline}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
          <MagneticButton
            href={hero.ctaPrimary.href}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-9 py-4 text-xs font-semibold uppercase tracking-luxe text-white"
          >
            <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
            <span className="relative transition-colors duration-500 group-hover:text-ink">
              {hero.ctaPrimary.label}
            </span>
          </MagneticButton>

          <MagneticButton
            href={hero.ctaSecondary.href}
            className="inline-flex items-center gap-3 rounded-full border border-white/30 px-9 py-4 text-xs font-semibold uppercase tracking-luxe text-white transition-colors duration-500 hover:bg-white hover:text-ink"
          >
            {hero.ctaSecondary.label}
          </MagneticButton>
        </motion.div>

        {/* Bottom row — brand metrics + featured residence card */}
        <div className="mt-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.dl variants={rise} className="flex flex-wrap gap-x-10 gap-y-5">
            {stats.map((s) => (
              <div key={s.label} className="min-w-[7rem]">
                <dt className="font-display text-3xl font-light text-white md:text-4xl">
                  {s.prefix}
                  {s.value}
                  {s.suffix}
                </dt>
                <dd className="mt-1 text-[0.62rem] uppercase tracking-luxe text-white/50">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.a
            href="#developments"
            variants={rise}
            whileHover={{ y: -4 }}
            className="glass-dark group w-full max-w-sm rounded-2xl p-5 lg:w-[22rem]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[0.6rem] uppercase tracking-luxe text-primary">
                Featured Residence
              </span>
              <span className="rounded-full border border-white/20 px-3 py-1 text-[0.55rem] uppercase tracking-luxe text-white/60">
                {featured.status}
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl font-medium text-white">{featured.name}</h3>
            <p className="mt-1 text-xs text-white/60">
              {featured.location} · {featured.type}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-sm font-medium text-white">{featured.price}</span>
              <span className="inline-flex items-center gap-2 text-[0.62rem] uppercase tracking-luxe text-white/70 transition-colors group-hover:text-primary">
                Explore
                <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[0.6rem] uppercase tracking-luxe text-white/50">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-primary"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  )
}
