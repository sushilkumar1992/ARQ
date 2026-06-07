/**
 * Navbar — sticky premium navigation. Transparent over the dark hero, then
 * switches to a glassmorphism bar once the user scrolls. Logo left, centered
 * menu, and Search / WhatsApp / Book Consultation on the right. Collapses to a
 * full-screen drawer on mobile. In-page links scroll smoothly via Lenis.
 */
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav, brand } from '../data/site.js'
import { getLenis } from '../lib/SmoothScroll.jsx'
import { subscribe } from '../lib/scrollStore.js'

function IconSearch(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" strokeLinecap="round" />
    </svg>
  )
}
function IconWhats(props) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.16 0 4.18.84 5.71 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.09-8.09 8.09a8.1 8.1 0 0 1-4.12-1.13l-.3-.18-3.12.82.83-3.04-.19-.31a8.05 8.05 0 0 1-1.24-4.32c0-4.46 3.63-8.08 8.06-8.08Zm-2.5 4.06c-.18-.4-.37-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2.01s.86 2.33.98 2.49c.12.16 1.68 2.66 4.15 3.62 2.05.81 2.47.65 2.92.61.45-.04 1.45-.59 1.66-1.17.2-.57.2-1.06.14-1.17-.06-.1-.22-.16-.46-.28-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.78.96-.14.16-.29.18-.53.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.1-.49.11-.11.24-.29.36-.43.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.34-.76-1.83Z" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const unsub = subscribe((s) => setScrolled(s.y > 40))
    return unsub
  }, [])

  useEffect(() => {
    const lenis = getLenis()
    if (open) lenis?.stop()
    else lenis?.start()
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const target = document.querySelector(href)
    const lenis = getLenis()
    if (target && lenis) lenis.scrollTo(target, { duration: 1.4 })
    else target?.scrollIntoView({ behavior: 'smooth' })
  }

  const dark = !scrolled && !open

  return (
    <>
      <motion.header
        initial={{ y: -120 }}
        animate={{ y: 0 }}
        transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled ? 'glass shadow-glass' : 'bg-transparent'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between py-4">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => go(e, '#hero')}
            className={`font-display text-2xl font-semibold tracking-wider2 transition-colors ${
              dark ? 'text-white' : 'text-ink'
            }`}
          >
            {brand.name}
          </a>

          {/* Center menu */}
          <ul className="hidden items-center gap-8 lg:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className={`group relative text-xs font-medium uppercase tracking-luxe transition-colors ${
                    dark ? 'text-white/80 hover:text-white' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className={`hidden h-10 w-10 items-center justify-center rounded-full border transition-all md:flex ${
                dark ? 'border-white/25 text-white hover:bg-white hover:text-ink' : 'border-ink/15 text-ink hover:bg-ink hover:text-white'
              }`}
            >
              <IconSearch />
            </button>
            <a
              href={`https://wa.me/${brand.whatsapp.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={`hidden h-10 w-10 items-center justify-center rounded-full border transition-all md:flex ${
                dark ? 'border-white/25 text-white hover:bg-white hover:text-ink' : 'border-ink/15 text-ink hover:bg-ink hover:text-white'
              }`}
            >
              <IconWhats />
            </a>
            <a
              href="#contact"
              onClick={(e) => go(e, '#contact')}
              className="hidden rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-luxe text-white transition-all duration-500 hover:bg-ink md:inline-flex"
            >
              Book Consultation
            </a>

            {/* Burger */}
            <button
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border lg:hidden ${
                dark ? 'border-white/25 text-white' : 'border-ink/15 text-ink'
              }`}
            >
              <span className={`h-px w-5 bg-current transition-all ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`h-px w-5 bg-current transition-all ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 lg:hidden"
          >
            <ul className="space-y-2">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => go(e, item.href)}
                    className="font-display text-4xl font-medium text-white/90 hover:text-primary"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12 space-y-2 text-sm text-white/60">
              <p>{brand.phone}</p>
              <p>{brand.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
