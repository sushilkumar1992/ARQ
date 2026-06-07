# ARQ — Architecting Extraordinary Living

A flagship, Awwwards-grade luxury real estate developer website for the (fictional) Dubai brand **ARQ**. A single-page cinematic scroll experience: a procedural 3D glass skyscraper hero, Lenis smooth scrolling, and a Framer Motion reveal system, telling a luxury developer story from vision → developments → communities → investment → lifestyle → consultation.

> Information architecture and storytelling tone are inspired by premium developer sites (Peninsula, Emaar, Sobha, DAMAC, Ellington). The visual design is original.

## Tech Stack

- **React 18 + Vite** — app & build
- **Tailwind CSS v3** — styling / design tokens
- **Framer Motion** — animation system
- **React Three Fiber + drei + three** — the fixed 3D hero scene
- **Lenis** — smooth scrolling

## Getting Started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

> The 3D hero and imagery use online assets (drei's `sunset` environment map + Unsplash photos), so the first load needs an internet connection.

## Architecture Highlights

- **No re-renders on scroll.** Scroll values live in a mutable singleton (`src/lib/scrollStore.js`). Lenis writes to it each frame; the 3D scene reads it inside `useFrame`. Scrolling never triggers React state updates.
- **One fixed Canvas.** A single full-viewport `<Canvas>` (`src/three/HeroCanvas.jsx`) sits behind all content with `pointer-events: none`. It is lazy-mounted only after the loader finishes.
- **Procedural 3D.** The skyscraper, skyline, and atmosphere are generated in code (no GLB required) — `src/three/{Skyscraper,Skyline,Atmosphere}.jsx`.
- **Reusable motion primitives** — `src/components/motion/`:
  - `Reveal` (fade / slide / scale / rotate on scroll)
  - `TextReveal` (word / character staggered headline entrance)
  - `Parallax` (scroll-linked transform)
  - `Counter` (animated count-up metrics)
  - `MagneticButton` (cursor-reactive CTA + Lenis anchor scrolling)

## Project Structure

```
src/
  data/        site.js (all copy/content) · images.js (all image URLs)
  lib/         scrollStore.js · SmoothScroll.jsx
  three/       HeroCanvas · Skyscraper · Skyline · Atmosphere
  components/  Loader · Navbar · Footer · motion/*
  sections/    Hero · About · Developments · Communities · Investment
               Architecture · Lifestyle · Testimonials · Partners · Contact
  App.jsx      composition root
```

## Editing Content & Images

- **All copy** (headlines, metrics, properties, communities, testimonials, etc.) lives in **`src/data/site.js`**.
- **All images** are referenced from **`src/data/images.js`** — the single swap point. They currently point at Unsplash. To use your own licensed photography, drop files in `/public` and replace the URLs, e.g.:

  ```js
  dev1: '/assets/aurora-bay.jpg',
  ```

## Customisation

- **Brand colours & type** — `tailwind.config.js` (`primary`, `accent`, `ink`, `muted`, fonts). Orange (`#FF6B00`) is used sparingly as a premium accent.
- **Contact form** — `src/sections/Contact.jsx` currently handles submission client-side (demo). Wire the `submit()` handler to your CRM / email service.
- **3D performance** — `HeroCanvas.jsx` caps DPR and uses `AdaptiveDpr`. Reduce `Atmosphere` particle count or skyline instance counts on lower-end targets.

## Accessibility & Performance

- Respects `prefers-reduced-motion` (disables smoothing and heavy motion).
- Semantic landmarks, `aria-label`s on icon controls, alt text on imagery.
- Lazy-loaded images and a code-split 3D bundle (loaded after the intro).
- SEO meta + Open Graph + JSON-LD `RealEstateAgent` schema in `index.html`.
