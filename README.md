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

- Lenis is enabled for desktop wheel scrolling only and synchronized to GSAP's ticker and ScrollTrigger; tablet and mobile retain native touch scrolling.
- The exterior section tells a four-chapter design story. Its image stage stays sticky beside the chapters on desktop and returns to normal document flow on tablet and mobile.
- The engineering image crossfades from the assembled car to the illustrative exploded architecture as the section scrolls; its red progress line follows the same transition without pinning the page.
- Shared clipped reveals and restrained 2.5D parallax add depth to the existing vehicle imagery; SplitText headings, staggered copy, and concept-metric counters complete the scroll-led motion.
- Action buttons use rounded corners, visible keyboard focus, and clear hover/press feedback. When `prefers-reduced-motion: reduce` is enabled, the engineering scene shows its static exploded view; smooth inertia, SplitText, counters, other animated image treatments, and parallax are disabled.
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
