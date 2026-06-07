/**
 * App — composition root. Orchestrates the loader, smooth scroll, navigation,
 * all ten sections, and the footer. The hero renders the photoreal villa image
 * directly (see Hero.jsx).
 */
import { useState } from 'react'
import SmoothScroll from './lib/SmoothScroll.jsx'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Developments from './sections/Developments.jsx'
import Communities from './sections/Communities.jsx'
import Investment from './sections/Investment.jsx'
import Architecture from './sections/Architecture.jsx'
import Lifestyle from './sections/Lifestyle.jsx'
import Testimonials from './sections/Testimonials.jsx'
import Partners from './sections/Partners.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <SmoothScroll>
      <Loader onComplete={() => setReady(true)} />

      <Navbar />

      <main className="relative">
        <Hero ready={ready} />
        <About />
        <Developments />
        <Communities />
        <Investment />
        <Architecture />
        <Lifestyle />
        <Testimonials />
        <Partners />
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  )
}
