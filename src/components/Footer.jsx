/**
 * Footer — a corporate, listed-company style footer: oversized brand mark, link
 * columns, contact block, social row, and legal strip.
 */
import { footer, brand, nav } from '../data/site.js'
import { getLenis } from '../lib/SmoothScroll.jsx'

export default function Footer() {
  const go = (e, href) => {
    if (!href?.startsWith('#')) return
    e.preventDefault()
    const target = document.querySelector(href)
    getLenis()?.scrollTo(target, { duration: 1.4 })
  }

  return (
    <footer className="relative z-10 bg-ink text-white">
      <div className="container-luxe py-20">
        {/* Top */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <a href="#hero" onClick={(e) => go(e, '#hero')} className="font-display text-4xl font-semibold tracking-wider2">
              {brand.name}
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/55">{footer.about}</p>
            <div className="mt-8 space-y-1 text-sm text-white/70">
              <p>{brand.address}</p>
              <p>{brand.phone}</p>
              <a href={`mailto:${brand.email}`} className="text-primary hover:underline">
                {brand.email}
              </a>
            </div>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[0.7rem] font-semibold uppercase tracking-luxe text-white/40">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-white/70 transition-colors hover:text-primary">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Socials */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-8">
          <div className="flex gap-4">
            {footer.socials.map((s) => (
              <a
                key={s}
                href="#"
                className="rounded-full border border-white/15 px-4 py-2 text-[0.65rem] uppercase tracking-luxe text-white/70 transition-all hover:border-primary hover:text-primary"
              >
                {s}
              </a>
            ))}
          </div>
          <ul className="flex flex-wrap gap-6">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => go(e, n.href)}
                  className="text-[0.7rem] uppercase tracking-luxe text-white/50 hover:text-white"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal strip */}
      <div className="border-t border-white/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-4 py-6 text-[0.7rem] text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} {brand.name} Real Estate Development LLC. All rights reserved.</p>
          <ul className="flex flex-wrap gap-5">
            {footer.legal.map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-white/70">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
