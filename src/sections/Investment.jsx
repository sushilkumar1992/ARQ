/**
 * Why Invest With ARQ — investor-focused section: animated headline stats (with
 * radial "infographic" rings) and a grid of reasons. Dark, confident treatment.
 */
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import Counter from '../components/motion/Counter.jsx'
import { investment } from '../data/site.js'

function StatRing({ s, i }) {
  // Use the numeric value to drive a ring fill (capped at 100).
  const pct = Math.min(100, s.value)
  return (
    <Reveal variant="scale" delay={i * 0.1}>
      <div className="flex flex-col items-center text-center">
        <div className="relative h-36 w-36">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="#FF6B00"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 44}
              strokeDashoffset={2 * Math.PI * 44 * (1 - pct / 100)}
              style={{ transition: 'stroke-dashoffset 1.8s cubic-bezier(0.16,1,0.3,1)' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-3xl font-medium text-white">
              <Counter value={s.value} suffix={s.suffix} />
            </span>
          </div>
        </div>
        <p className="mt-5 max-w-[12rem] text-xs uppercase tracking-luxe text-white/55">{s.label}</p>
      </div>
    </Reveal>
  )
}

export default function Investment() {
  return (
    <section id="investment" className="relative z-10 overflow-hidden bg-ink py-28 text-white md:py-36">
      {/* Ambient accent glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[36rem] w-[36rem] rounded-full bg-primary/20 blur-[140px]" />

      <div className="container-luxe relative">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal variant="up">
              <p className="eyebrow mb-6 text-white/60 [&::before]:bg-primary">{investment.eyebrow}</p>
            </Reveal>
            <TextReveal
              text={investment.title.split(' ').reduce((acc, w, idx) => {
                // keep it to two visual lines
                const line = idx < 3 ? 0 : 1
                acc[line] = acc[line] ? `${acc[line]} ${w}` : w
                return acc
              }, [])}
              className="heading-display text-4xl md:text-5xl lg:text-6xl"
            />
          </div>
          <Reveal variant="up" delay={0.15}>
            <p className="text-lg leading-relaxed text-white/70">{investment.lead}</p>
          </Reveal>
        </div>

        {/* Stat rings */}
        <div className="mt-20 grid grid-cols-2 gap-12 lg:grid-cols-4">
          {investment.stats.map((s, i) => (
            <StatRing key={s.label} s={s} i={i} />
          ))}
        </div>

        {/* Reasons grid */}
        <div className="mt-24 grid gap-px overflow-hidden rounded-sm bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {investment.reasons.map((r, i) => (
            <Reveal key={r.title} variant="up" delay={(i % 3) * 0.08} className="bg-ink">
              <div className="group h-full p-8 transition-colors duration-500 hover:bg-white/[0.04]">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-2xl text-primary">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-display text-xl font-medium">{r.title}</h3>
                </div>
                <p className="mt-3 pl-10 text-sm leading-relaxed text-white/55">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
