# AVVICAN — Tu Vivienda Vacacional en Gran Canaria

An immersive, Awwwards-calibre booking experience for **AVVICAN**, a vacation-rental
and real-estate agency in Gran Canaria (Canary Islands). Built as a single
continuous scroll narrative — ultra-luxury dark theme, champagne-gold accents,
editorial serif typography, glassmorphism, and motion in every section.
Spanish-language UI, EUR pricing, real properties and contact details sourced
from [avvican.com](https://www.avvican.com/).

> Concept: **"La Llegada."** Scrolling is the journey across the island — the
> arrival, Las Canteras beach, your vivienda, the Maspalomas dunes, Canarian
> cuisine, and the island's interior.

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first `@theme` design tokens) |
| Smooth scroll | Lenis (driven through GSAP's ticker) |
| Scroll timelines | GSAP + ScrollTrigger |
| Component motion | Framer Motion |
| 3D / particles | Three.js + React Three Fiber + drei |
| Fonts | Cormorant Garamond (display) · Inter (body) |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Animation Architecture

Three motion languages, used deliberately:

- **GSAP / ScrollTrigger** — scroll-scrubbed cinematic timelines, synced to Lenis
  via a single `gsap.ticker` RAF loop (`src/components/providers/SmoothScroll.tsx`).
- **Framer Motion** — discrete UI state: hover, modals, staggered reveals,
  layout, the magnetic cursor, marquee velocity, drag carousels.
- **R3F / Three.js** — the ambient gold particle field in the hero, reacting to
  the cursor (`src/components/hero/ParticleField.tsx`).

Everything is eased with a custom luxury curve `cubic-bezier(0.65,0.05,0,1)` and
fully honors `prefers-reduced-motion`.

## Section Map (scroll order)

1. **Hero** — Ken-Burns backdrop, parallax, cursor-driven light, gold particle
   field, word-by-word headline, floating glass booking widget.
2. **Manifesto** — line-mask reveal + drawing gold hairline.
3. **Story Rail** — six pinned scenes that slide from depth with parallax
   captions (arrival → Las Canteras → vivienda → Maspalomas → cuisine → interior).
4. **Room Showcase** — pointer-tracked 3D tilt cards with glare, hover amenity
   reveals, animated pricing.
5. **Gallery** — dual marquee rows reacting to scroll velocity → shared-layout
   lightbox.
6. **Amenities** — interactive water-ripple canvas (pool), breathing orb (spa),
   energy bars (gym), floating particles (concierge), curtain reveal (dining).
7. **Statistics** — count-up animated counters with gold glow.
8. **Testimonials** — draggable, auto-advancing stacked card deck.
9. **Booking** — 3-step animated flow with live price recomputation.
10. **Footer** — newsletter, columns, giant wordmark.

## Design System

Tokens live in `src/app/globals.css` under `@theme`
(`obsidian`, `charcoal`, `champagne`, `ivory`, `mist`, …) plus utilities:
`.glass`, `.glass-dark`, `.text-gold`, `.text-gold-shimmer`, `.gold-hairline`,
`.grain`, `.vignette`, `.ken-burns`, `.tracking-luxury`.

## Customizing

- **Imagery** — all photography is sourced from Unsplash via `src/lib/data.ts`.
  Swap the photo IDs (or point `unsplash()` in `src/lib/utils.ts` at your own
  CDN). Remote hosts are whitelisted in `next.config.ts`.
- **Live hero video** — the hero uses a Ken-Burns image layer for a bulletproof,
  always-loading cinematic backdrop. To use real footage, drop a `<video>`
  (with the current image as its `poster`) into the backdrop layer in
  `src/components/hero/Hero.tsx`.
- **Content** — rooms, scenes, amenities, stats, testimonials and nav are all
  data-driven from `src/lib/data.ts`.

## Notes

- The custom cursor and particle field activate only on fine-pointer devices and
  are disabled for reduced-motion users.
- Detection of client/media state uses `useSyncExternalStore` hooks
  (`src/lib/hooks.ts`) — SSR-safe and React-19-compiler clean.
