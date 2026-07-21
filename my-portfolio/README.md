# My Portfolio

A neo-brutalist editorial portfolio — white / near-black / acid-lime, with
Space Grotesk display type, Instrument Serif italic accents, IBM Plex Mono
labels, and smooth GSAP + Lenis scroll choreography.

Design direction lives in `../Design/theme.md`. The animation/interaction
approach is adapted (with permission) from a friend's portfolio, rebuilt with
this theme and **no video** — the hero and interludes are animated full-black
typographic scenes instead of scrubbed clips.

## Stack

- Astro 4 + React 18 islands
- GSAP + ScrollTrigger
- Lenis (smooth scroll)
- Playwright (smoke tests)

## Develop

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # serve the built site
npm run test:e2e  # Playwright smoke tests
```

## Make it yours

All copy is placeholder — search for `Your Name`, `Your Role`, `Reference`,
`Project One/Two`, `you@example.com`, and the `[ … ]` markers:

- **Text & data:** `src/lib/portfolioContent.ts` (work, projects, reading, links)
- **Hero + interludes:** props in `src/pages/index.astro`
- **About headline (pyramid):** `src/components/PyramidFlip.tsx`
- **About role line:** `src/components/RoleSlide.tsx`
- **Name, title, meta:** `src/layouts/Base.astro`
- **Focus images:** replace the PNGs in `public/assets/` (kept as placeholders)

## Structure

- `src/pages/` page entrypoints
- `src/components/` React motion + UI components
- `src/layouts/` shared Astro layout
- `src/lib/` content data + scroll helpers
- `src/styles/global.css` full theme (base sheet + theme override block at the end)
- `public/assets/` static images
