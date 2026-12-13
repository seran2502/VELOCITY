# VELOCITY — Architecture and Design

## Design Read

- **Artifact:** responsive, single-page cinematic hypercar campaign website.
- **Audience:** luxury-performance enthusiasts and prospective experience-booking visitors.
- **Visual language:** dark automotive editorial campaign, kinetic type, precise red light, immersive scroll sequences.
- **Mode:** greenfield concept identity and landing-page implementation.
- **Dial settings:** visual variance 8/10; motion intensity 9/10; information density 4/10; asset dependence 9/10; brand fidelity 8/10.

## Positioning

- **Narrative role:** open with impact, move through design/engineering proof, build to a full vehicle reveal, and close with a conversion-focused invitation.
- **Viewing distance:** desktop-first cinematic composition, scaled for comfortable mobile reading.
- **Visual temperature:** powerful, restrained, premium, and futuristic.
- **Capacity:** one visual idea per screen, sparse editorial copy, oversized type, and large product imagery.

## Approved Design Decisions

- **Design movement:** cinematic automotive editorial with motion-design craft.
- **Core principles:** sculptural product imagery; deliberate negative space; high contrast; restrained use of red; every scroll scene advances the story.
- **Color philosophy:** the near-black environment lets the silhouette and materials emerge; warm near-white protects legibility; racing red acts as light, motion cue, and action color rather than a broad fill.
- **Palette:** background `#08090B`; secondary surface `#111216`; primary text `#F4F4F2`; secondary text `#92949B`; accent `#D71932`; border `#292A30`.
- **Typography:** DM Sans, using regular supporting lines and strong uppercase display weights. Headlines use tight line-height, fluid `clamp()` sizing, and deliberate tracking. Navigation and eyebrow labels use small uppercase type with expanded letter spacing.
- **Layout paradigm:** full-bleed scene changes, asymmetric editorial alignments, one sticky desktop image stage for the exterior story, and restrained metric groupings.
- **Spacing:** 8px base rhythm; fluid section padding with responsive clamp values.
- **Radius:** section imagery and editorial layouts remain sharp; primary action buttons use a rounded pill silhouette for clearer, friendlier affordance.
- **Shadows:** minimal; use cinematic light, contrast, and gradient scrims instead of card elevation.
- **Signature elements:** hairline red light motif; tiny section indices; a custom VELOCITY vector wordmark with a forward-cut V symbol.
- **Interaction philosophy:** navigation and calls to action stay minimal, discoverable, keyboard reachable, and clearly responsive.
- **Animation:** Lenis smooths desktop wheel scrolling and updates ScrollTrigger via the GSAP ticker; tablet and mobile keep native touch scrolling. Hero/type entrances use staged reveals; section headings use SplitText masks; copy/features stagger in; existing vehicle images receive restrained clipped reveals and 2.5D scroll drift; four metrics count up. The engineering view scroll-scrubs from the assembled car into an illustrative exploded architecture image, with a matching progress cue and no pinning. The exterior's desktop image stage is CSS-sticky and tracks four detail chapters, returning to normal document flow on smaller screens. There are no extended pinned sections. `prefers-reduced-motion` disables inertia, animated reveals, counters, and parallax while preserving a static exploded engineering view.
- **Brand essence:** a fictional electric hypercar concept for drivers seeking uncompromising performance; **precise, daring, engineered**.
- **Brand voice:** concise, assertive, no generic filler. Example lines: “THE FUTURE DOESN’T WAIT.” / “POWER IS NOTHING WITHOUT PRECISION.”
- **Wordmark/logo:** original concept mark created for this fictional brand as vector and raster assets, subject to replacement if official brand files are provided.
- **Signature brand color:** `#D71932` racing red.

## Implementation Architecture

- React + Vite + JavaScript with GSAP, ScrollTrigger, SplitText, and Lenis.
- One route, semantic section IDs, and a responsive navigation with anchor links.
- Components grouped by requested sections in `src/components/`; shared smooth-scroll and scroll-animation lifecycle in `src/animations/`.
- Public, browser-safe images are bundled as WebP in `public/assets/images/` and referenced through `src/assets/media.js`.
- Performance values are explicitly identified as concept specifications; no backend or database is required.
- `public/manus-routes.json` lists the homepage route.
- Vite dev server listens on the project-configured port 3000. Static Vite build output is `dist/`; `vercel.json` provides SPA routing.

## Brand Assets

See `brand-spec.md` for the concept mark and local image inventory. All vehicle artwork is original generated concept imagery; no third-party stock image is used as page artwork.
