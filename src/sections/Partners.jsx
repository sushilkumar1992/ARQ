/**
 * Awards & Partners — an elegant infinite marquee of partner names plus a grid
 * of industry recognitions.
 */
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { partners, awards } from '../data/site.js'

function Marquee() {
  const row = [...partners, ...partners]
  return (
    <div className="group relative flex overflow-hidden border-y border-ink/10 py-10">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-bg to-transparent" />
      <div className="flex shrink-0 animate-marquee items-center gap-16 pr-16 group-hover:[animation-play-state:paused]">
        {row.map((p, i) => (
          <span
            key={i}
            className="whitespace-nowrap font-display text-2xl font-medium text-ink/40 transition-colors hover:text-ink md:text-3xl"
          >
            {p}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Partners() {
  return (
    <section id="partners" className="relative z-10 bg-bg py-28 md:py-36">
      <div className="container-luxe">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <p className="eyebrow mb-6 justify-center">Awards & Partners</p>
          </Reveal>
          <TextReveal
            text={['Recognised. Trusted. Endorsed.']}
            className="heading-display text-3xl md:text-4xl lg:text-5xl"
          />
        </div>
      </div>

      <Marquee />

      <div className="container-luxe">
        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {awards.map((a, i) => (
            <Reveal key={a.title} variant="up" delay={(i % 4) * 0.08} className="bg-bg">
              <div className="group h-full p-8 transition-colors duration-500 hover:bg-soft">
                <p className="font-display text-4xl text-primary">{a.year}</p>
                <h3 className="mt-5 font-display text-lg font-medium leading-snug">{a.title}</h3>
                <p className="mt-2 text-xs uppercase tracking-luxe text-muted">{a.org}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
