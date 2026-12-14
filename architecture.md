# VELOCITY — Architecture and Design

## Design Read

- **Artifact:** responsive, single-page cinematic automotive campaign site.
- **Audience:** performance-car enthusiasts and prospective concept-experience visitors.
- **Visual language:** warm-dark automotive editorial, oversized typography, sculptural local imagery, and sequential scroll-led reveals.
- **Mode:** redesign overhaul, preserving the existing information architecture, major section anchors, navigation, contact paths, logo, footer, and legal-dialog behavior.
- **Dial settings:** visual variance 8/10; motion intensity 8/10; information density 4/10; asset dependence 9/10; brand fidelity 8/10.

## Before / After Plan

- **Preserve:** local concept imagery, VELOCITY mark, concise editorial voice, contact and footer behavior, anchor IDs, accessible skip/focus behavior, and the concept-spec disclaimer.
- **Improve:** consolidate the separate section visuals into one shared story stage; make scroll pacing quicker and smoother; ensure desktop and touch layouts remain clear; apply the user-provided color system consistently.
- **Remove:** the previous red-and-black palette, per-specification visual beats, legacy multi-section animation choreography, and temporary v0 review markup.
- **Protected contracts:** `#hero`, `#brand`, `#design`, `#engineering`, `#performance`, `#technology`, `#interior`, `#vehicle-reveal`, `#contact`, navigation labels, contact links, footer/legal interactions, and concept-figure qualification.
- **Highest-risk change:** a persistent sticky visual stage can obstruct story copy at short viewports; verify mobile and tablet at actual viewport sizes and keep the stage responsive.
- **Fallback:** every chapter and label is rendered as readable HTML; reduced motion keeps the stage static and does not hide its explanatory copy.

## Approved Design Decisions

- **Narrative:** the hero establishes the point of view, followed by seven linked beats—brand, design, engineering, performance, technology, interior, and full reveal—then contact.
- **Reference pacing:** the user-selected Mathiverse reference informed the use of individual scroll beats, visual pauses, and staged reveals. VELOCITY keeps its own content, art, layout, and identity.
- **Color palette:** primary umber `#241705`; deep-green surface `#0C342C`; supporting green `#076653`; ivory text `#FFFDEE`; mint secondary text `#E2FBCE`; lime accent `#E3EF26`; burnt-orange accent `#BC430D`. The palette uses the four supplied color-pair relationships. Ivory on umber is 17.12:1, ivory on deep green is 13.31:1, and umber on lime is 13.87:1.
- **Typography:** DM Sans; fluid, tightly tracked uppercase display headings and readable body copy.
- **Layout:** large cinematic hero; desktop two-column story with a CSS-sticky shared stage; single-column stage-first layout at narrower widths; rounded pill actions; uncluttered footer.
- **Motion:** Lenis smooths desktop wheel input only; mobile touch scrolling remains native. GSAP/ScrollTrigger switches the shared stage among locally bundled still images using opacity plus restrained scale, x-offset, and Y rotation. These transforms provide a 2.5D effect; there is no live 3D model. Performance specifications appear sequentially as text against one performance scene. The engineering scene crossfades from the assembled car to an illustrative exploded-view concept image as scroll progresses and reverses on scroll-up. Short reveals favor opacity/transform and complete within a few tenths of a second; the motion system targets fluid browser output but cannot guarantee a device-independent frame rate.
- **Reduced motion:** disables GSAP scroll choreography and Lenis inertia; all story copy remains in the document and the shared stage holds its opening image. The stage returns to normal document flow.
- **Brand voice:** concise, assertive, precise, daring, engineered. The brand and vehicle remain fictional concepts.

## Implementation Architecture

- React 19 + Vite + JavaScript with GSAP/ScrollTrigger and Lenis.
- One route, semantic chapter IDs, responsive navigation, a skip link, and keyboard-visible focus.
- `src/components/VehicleStory.jsx` owns the single shared image stage and seven story chapters; chapter data attributes connect stage images, labels, and alt descriptions.
- `src/animations/scrollAnimations.js` handles the hero entrance, stage transitions, sequential performance reveals, engineering normal/exploded progress, and lifecycle cleanup.
- `src/animations/smoothScroll.js` enables Lenis for reduced-motion-safe desktop wheel input; touch scrolling remains native.
- Public-safe vehicle imagery is bundled as WebP in `public/assets/images/` and referenced through `src/assets/media.js`.
- Performance figures remain labeled as illustrative concept specifications. No backend or database is required.
- `public/manus-routes.json` lists the homepage route. Vite builds static output to `dist/`; `vercel.json` supplies SPA fallback routing.

## Brand Assets

See `brand-spec.md` for the concept mark and local imagery inventory. All vehicle artwork is generated concept imagery, not a production vehicle or third-party stock.
