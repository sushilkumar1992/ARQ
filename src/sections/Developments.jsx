/**
 * Featured Developments — large immersive cards. Each reveals extra detail
 * (highlights + CTA) on hover, with an image zoom and border glow.
 */
import { motion } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { developments } from '../data/site.js'

function Card({ d, i }) {
  return (
    <Reveal variant="up" delay={(i % 2) * 0.12}>
      <motion.article
        whileHover="hover"
        initial="rest"
        animate="rest"
        className="group relative overflow-hidden rounded-sm bg-ink"
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <motion.img
            src={d.image}
            alt={d.name}
            loading="lazy"
            variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />

          {/* Status pill */}
          <span className="absolute left-5 top-5 rounded-full bg-primary/95 px-4 py-1.5 text-[0.6rem] font-semibold uppercase tracking-luxe text-white">
            {d.status}
          </span>

          {/* Content */}
          <div className="absolute inset-x-0 bottom-0 p-7 text-white">
            <p className="text-[0.65rem] uppercase tracking-luxe text-white/60">{d.location}</p>
            <h3 className="mt-2 font-display text-2xl font-medium md:text-3xl">{d.name}</h3>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-white/70">{d.type}</span>
              <span className="font-display text-lg text-primary">{d.price}</span>
            </div>

            {/* Hover reveal */}
            <motion.div
              variants={{
                rest: { height: 0, opacity: 0 },
                hover: { height: 'auto', opacity: 1 },
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-5 space-y-2 border-t border-white/15 pt-5">
                {d.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-white/80">
                    <span className="h-1 w-1 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-luxe text-primary"
              >
                Enquire Now
                <span aria-hidden>→</span>
              </a>
            </motion.div>
          </div>

          {/* Border glow */}
          <span className="pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset ring-transparent transition-all duration-500 group-hover:ring-primary/60" />
        </div>
      </motion.article>
    </Reveal>
  )
}

export default function Developments() {
  return (
    <section id="developments" className="relative z-10 bg-soft py-28 md:py-36">
      <div className="container-luxe">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal variant="up">
              <p className="eyebrow mb-6">Featured Developments</p>
            </Reveal>
            <TextReveal
              text={['A portfolio of', 'landmark addresses.']}
              className="heading-display text-4xl md:text-5xl lg:text-6xl"
            />
          </div>
          <Reveal variant="up" delay={0.15}>
            <p className="max-w-sm text-muted">
              Each ARQ development is conceived as a singular statement — rare, considered, and built to endure.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {developments.map((d, i) => (
            <Card key={d.name} d={d} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
