/**
 * About ARQ — editorial vision/philosophy spread with layered imagery, pillars,
 * and animated metrics.
 */
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import Parallax from '../components/motion/Parallax.jsx'
import Counter from '../components/motion/Counter.jsx'
import { about, metrics } from '../data/site.js'

export default function About() {
  return (
    <section id="about" className="relative z-10 bg-bg py-28 md:py-36">
      <div className="container-luxe">
        {/* Header */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal variant="up">
              <p className="eyebrow mb-7">{about.eyebrow}</p>
            </Reveal>
            <TextReveal
              text={about.title.split('\n')}
              as="h2"
              className="heading-display text-4xl md:text-5xl lg:text-6xl"
            />
          </div>
          <div className="flex flex-col justify-end">
            <Reveal variant="up" delay={0.1}>
              <p className="text-lg leading-relaxed text-ink/80">{about.lead}</p>
            </Reveal>
            <div className="mt-8 space-y-5">
              {about.body.map((p, i) => (
                <Reveal key={i} variant="up" delay={0.15 + i * 0.1}>
                  <p className="leading-relaxed text-muted">{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Imagery */}
        <div className="mt-20 grid items-center gap-6 md:grid-cols-12">
          <Reveal variant="scale" className="md:col-span-8">
            <div className="overflow-hidden rounded-sm">
              <Parallax speed={40}>
                <img
                  src={about.images.primary}
                  alt="ARQ architectural landmark"
                  loading="lazy"
                  className="h-[60vh] w-full scale-110 object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
          <Reveal variant="left" delay={0.15} className="md:col-span-4">
            <div className="overflow-hidden rounded-sm">
              <Parallax speed={70}>
                <img
                  src={about.images.secondary}
                  alt="ARQ interior craftsmanship"
                  loading="lazy"
                  className="h-[44vh] w-full scale-110 object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
        </div>

        {/* Pillars */}
        <div className="mt-20 grid gap-px overflow-hidden rounded-sm bg-ink/10 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal key={p.title} variant="up" delay={i * 0.1} className="bg-bg">
              <div className="group h-full p-8 transition-colors duration-500 hover:bg-soft">
                <span className="font-display text-3xl text-primary">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-medium">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Metrics */}
        <div className="mt-24 grid grid-cols-2 gap-y-12 border-t border-ink/10 pt-16 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} variant="up" delay={i * 0.1} className="text-center lg:text-left">
              <div className="font-display text-5xl font-medium tracking-tight text-ink md:text-6xl">
                <Counter value={m.value} prefix={m.prefix || ''} suffix={m.suffix || ''} />
              </div>
              <p className="mt-3 text-xs uppercase tracking-luxe text-muted">{m.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
