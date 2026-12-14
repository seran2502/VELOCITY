# VELOCITY — Electric Hypercar Concept

A responsive, single-page campaign site for VELOCITY, a fictional luxury electric hypercar concept. Its scroll-led narrative follows one persistent vehicle-image stage through design, engineering, performance, technology, interior, and a full-car reveal. The approved palette moves from warm umber to deep green, with ivory, mint, lime, and burnt-orange accents.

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

All ten concept visuals are bundled as optimized WebP files in `public/assets/images/`; the runtime does not depend on Manus-hosted storage.

## Story, motion, and accessibility

- The page retains its hero, section anchor IDs, navigation, contact actions, footer, and legal-information dialog.
- The hero leads into one persistent image stage with seven story chapters: brand, exterior design, engineering, performance, technology, interior, and full-vehicle reveal. The performance values are revealed one at a time as text within the same visual scene; they do not introduce separate specification images.
- Scroll-triggered crossfades and short perspective, scale, and lateral transforms create a 2.5D impression from the existing still artwork. This is not a real-time 3D vehicle model.
- During engineering, the shared stage moves from the assembled vehicle to the illustrative exploded-architecture artwork as the chapter scrolls, then reverses on scroll-up.
- Desktop wheel motion is smoothed through Lenis and synchronized with GSAP/ScrollTrigger; touch devices retain native touch scrolling. The shared stage is sticky while the story is in view and returns to normal flow when reduced motion is requested.
- Keyboard focus remains visible; the page has a skip link, semantic headings, labeled controls, and 44px-or-larger primary touch targets. `prefers-reduced-motion: reduce` disables JS scroll choreography and Lenis inertia while leaving all copy and chapter information readable with a static opening-stage image.

## Concept-brand setup before production

This is a fictional concept, not a production-vehicle launch. The 0–100 km/h in 1.9 s, 350+ km/h top speed, 1,200 hp, and 800V figures are visibly labelled concept specifications; they are illustrative only and are not verified vehicle performance.

The contact address is `experiences@velocity.example`; social destinations currently point to generic Instagram and YouTube homepages. Replace these with real VELOCITY contact and account links before production. The legal notice is a concept placeholder; use approved privacy and terms copy before collecting customer information. Pushing source to GitHub does not itself confirm that a hosting deployment has completed.

## Project map

- `src/App.jsx` — page assembly, reading-progress rail, animation lifecycle.
- `src/components/` — navigation, hero, shared story, final CTA, and footer.
- `src/animations/` — Lenis setup and GSAP/ScrollTrigger choreography.
- `src/assets/media.js` — local media manifest.
- `public/assets/images/` — generated concept imagery and local wordmark assets.
- `architecture.md`, `requirements.md`, `brand-spec.md` — current design and product decisions.
- `reference-scroll-observations.md` — brief source notes for the Mathiverse-inspired pacing reference.
