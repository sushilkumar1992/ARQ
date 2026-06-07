/**
 * Contact & Consultation — high-converting lead capture. A glassmorphism form
 * over a cinematic backdrop, with budget/interest selects and a strong CTA.
 * Submission is handled client-side (demo) with a success state.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { brand, budgetOptions, interestOptions } from '../data/site.js'
import images from '../data/images.js'

const fields = [
  { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Your name' },
  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com' },
  { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+971 ...' },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    budget: '',
    interest: '',
  })
  const [sent, setSent] = useState(false)

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    // Demo handler — wire to your CRM / email service here.
    setSent(true)
  }

  return (
    <section id="contact" className="relative z-10 overflow-hidden bg-ink py-28 text-white md:py-36">
      {/* Backdrop */}
      <img
        src={images.heroFallback}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/95 to-ink/80" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[34rem] w-[34rem] rounded-full bg-primary/20 blur-[150px]" />

      <div className="container-luxe relative grid gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left: invitation */}
        <div className="flex flex-col justify-center">
          <Reveal variant="up">
            <p className="eyebrow mb-6 text-white/60 [&::before]:bg-primary">Private Consultation</p>
          </Reveal>
          <TextReveal
            text={['Begin your', 'ARQ journey.']}
            className="heading-display text-4xl md:text-5xl lg:text-6xl"
          />
          <Reveal variant="up" delay={0.15}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-white/70">
              Speak with an ARQ investment advisor for a tailored portfolio of opportunities,
              exclusive pre-launch access, and bespoke payment plans.
            </p>
          </Reveal>

          <div className="mt-12 space-y-5">
            {[
              ['Call', brand.phone],
              ['Email', brand.email],
              ['Visit', brand.address],
            ].map(([k, v]) => (
              <Reveal key={k} variant="up" delay={0.2}>
                <div className="flex items-center gap-5 border-b border-white/10 pb-5">
                  <span className="w-16 text-[0.65rem] uppercase tracking-luxe text-primary">{k}</span>
                  <span className="text-white/85">{v}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right: glass form */}
        <Reveal variant="scale" delay={0.1}>
          <div className="glass-dark rounded-md p-8 shadow-glass md:p-10">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[28rem] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl">✓</div>
                <h3 className="mt-6 font-display text-3xl font-medium">Thank you, {form.name || 'guest'}.</h3>
                <p className="mt-3 max-w-xs text-white/70">
                  Your request has been received. An ARQ advisor will contact you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setSent(false)
                    setForm({ name: '', email: '', phone: '', budget: '', interest: '' })
                  }}
                  className="mt-8 text-xs uppercase tracking-luxe text-primary hover:underline"
                >
                  Submit another enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                {fields.map((f) => (
                  <div key={f.name}>
                    <label className="mb-2 block text-[0.65rem] uppercase tracking-luxe text-white/50">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      required
                      value={form[f.name]}
                      onChange={update(f.name)}
                      placeholder={f.placeholder}
                      className="w-full border-b border-white/20 bg-transparent pb-3 text-white outline-none transition-colors placeholder:text-white/30 focus:border-primary"
                    />
                  </div>
                ))}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[0.65rem] uppercase tracking-luxe text-white/50">
                      Investment Budget
                    </label>
                    <select
                      required
                      value={form.budget}
                      onChange={update('budget')}
                      className="w-full border-b border-white/20 bg-transparent pb-3 text-white outline-none transition-colors focus:border-primary [&>option]:text-ink"
                    >
                      <option value="" disabled>Select range</option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-[0.65rem] uppercase tracking-luxe text-white/50">
                      Property Interest
                    </label>
                    <select
                      required
                      value={form.interest}
                      onChange={update('interest')}
                      className="w-full border-b border-white/20 bg-transparent pb-3 text-white outline-none transition-colors focus:border-primary [&>option]:text-ink"
                    >
                      <option value="" disabled>Select type</option>
                      {interestOptions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="group relative mt-4 w-full overflow-hidden rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-luxe text-white"
                >
                  <span className="absolute inset-0 -translate-x-full bg-white transition-transform duration-500 group-hover:translate-x-0" />
                  <span className="relative transition-colors duration-500 group-hover:text-ink">
                    Schedule Your Private Consultation
                  </span>
                </button>
                <p className="text-center text-[0.65rem] text-white/40">
                  By submitting, you agree to be contacted by ARQ. We respect your privacy.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
