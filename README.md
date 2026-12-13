# VELOCITY — Electric Hypercar Concept

A complete, responsive, single-page concept site for VELOCITY, a fictional luxury electric hypercar brand. The experience uses a black-and-red editorial visual system, generated concept-vehicle imagery, section-based storytelling, and a reduced-motion-aware GSAP/Lenis animation system.

## Run locally

Requirements: Node.js 20.19+ or 22.12+, and pnpm 11.x.

```bash
corepack enable
pnpm install
pnpm dev
```

Vite serves the page at `http://localhost:3000`. Create and inspect a production build with:

```bash
pnpm build
pnpm preview
```

The production output is `dist/`.

## Deploy to Vercel

1. Import the project repository into Vercel.
2. Select the Vite framework preset.
3. Set the install command to `pnpm install --frozen-lockfile`, build command to `pnpm build`, and output directory to `dist`.
4. Deploy. `vercel.json` includes SPA fallback routing. No server, database, paid API key, or environment variable is required.

All ten concept visuals are bundled as optimized WebP files in `public/assets/images/`; they do not depend on Manus storage at runtime and will be included in Vercel deployments.

## Motion and accessibility

- Lenis smooth wheel scrolling is synchronized to GSAP's ticker and ScrollTrigger.
- SplitText headline reveals, clipped image masks, selected scrubbed pins, subtle parallax, staggered copy, and concept-metric counters provide the scroll-story layer.
- Pinned scenes are restricted to desktop widths above 900px. Mobile/tablet retains native, touch-friendly scrolling with simpler entrances.
- When `prefers-reduced-motion: reduce` is enabled, smooth inertia, SplitText, counters, parallax, and pinning are disabled; the page remains fully readable with its static content.
- Keyboard focus, a skip link, section navigation, and readable static metric labels are retained.

## Concept-brand setup before production

This is a fictional concept rather than a production-vehicle launch. All four performance values—0–100 km/h in 1.9 s, 350+ km/h, 1,200 hp, and 800V—are visibly labelled **concept specifications** and must not be presented as verified production performance.

The contact uses `experiences@velocity.example`; social destinations currently point to generic Instagram and YouTube homepages. Replace these with real VELOCITY contact and account links before production. The legal notice is a concept placeholder; use approved privacy and terms copy before collecting customer information. No site publication has been performed.

## Project map

- `src/App.jsx` — page assembly, progress rail, animation lifecycle.
- `src/components/` — navigation and all nine content sections plus footer.
- `src/animations/` — Lenis setup and GSAP/ScrollTrigger/SplitText choreography.
- `src/assets/media.js` — local media manifest.
- `public/assets/images/` — ten original generated concept WebPs and project wordmark.
- `architecture.md`, `requirements.md`, `brand-spec.md`, `reference-notes.md` — design and product decisions.
