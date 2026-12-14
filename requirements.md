# VELOCITY — Product Requirements

## Goal

Create a complete, responsive single-page landing page for VELOCITY, a fictional luxury electric hypercar concept. Use a scroll-led, Mathiverse-inspired sequence of visual and narrative beats, while retaining the established information architecture, contact paths, and local concept imagery. Deliver a static Vite site suitable for deployment; do not claim hosting deployment merely from a source push.

## Brand and Visual System

- Brand: VELOCITY. Tagline: “THE FUTURE DOESN’T WAIT.” Footer line: “ENGINEERED BEYOND LIMITS.”
- Approved colors: umber `#241705`, deep green `#0C342C`, supporting green `#076653`, ivory `#FFFDEE`, mint `#E2FBCE`, lime `#E3EF26`, and burnt orange `#BC430D`.
- DM Sans Variable for the initial concept; oversized editorial headlines and compact uppercase navigation and labels.
- Warm, premium, high-contrast automotive setting; lime is the primary action accent; use the approved dark surfaces and supporting colors rather than red-and-black styling.
- Rounded-corner action buttons, visible keyboard focus, native-feeling touch interactions.

## Information Architecture and Story

1. **Hero:** minimal navigation; “THE FUTURE / DOESN’T WAIT.”; subheadline and two actions; scroll invitation; local front-facing concept vehicle artwork.
2. **Brand introduction:** “NOT BUILT TO FOLLOW. / BUILT TO LEAD.”; editorial copy and shared-stage side-profile image.
3. **Exterior design:** one shared image stage follows the design beat, with silhouette/body/lighting/stance detail copy.
4. **Engineering:** the same stage moves from assembled car to illustrative exploded architecture through scroll progress, without a prolonged pinned section; include an illustrative-concept label.
5. **Performance:** 0–100 km/h 1.9 seconds, 350+ km/h top speed, 1,200 hp maximum power, and 800V architecture; reveal as sequential text beats against one shared track visual, not individual specification images; label all values illustrative concept specifications.
6. **Technology:** supplied concept description and four technology features, with the shared stage showing cockpit imagery.
7. **Interior experience:** supplied description, interior visual, and accessible cabin/cockpit view controls.
8. **Full vehicle reveal:** “MORE THAN A MACHINE. / A STATEMENT.”; supplied description and CTA, with the shared stage showing the complete car.
9. **Final CTA:** “YOUR NEXT CHAPTER / STARTS HERE.”; supplied description and three contact actions; local rear-view artwork.
10. **Footer:** VELOCITY, “ENGINEERED BEYOND LIMITS.”, internal/social/legal links, and © 2026 VELOCITY.

Preserve anchor IDs: `#hero`, `#brand`, `#design`, `#engineering`, `#performance`, `#technology`, `#interior`, `#vehicle-reveal`, and `#contact`.

## Motion and Interaction

- Use GSAP ScrollTrigger for the hero entrance, shared-stage image changes, short 2.5D-like perspective transforms from still artwork, sequential performance copy reveals, and the engineering assembly-to-exploded transition.
- The stage remains sticky while the desktop narrative is in view and changes to a stage-first responsive layout at smaller sizes. Avoid a long pinned scrolling sequence.
- Enable Lenis wheel smoothing on desktop only and preserve native touch scrolling on tablets/phones.
- Maintain active navigation indication, reading progress, anchor navigation, rounded buttons, hover feedback, and visible keyboard focus.
- Honor `prefers-reduced-motion`: disable smooth inertia and JS motion; retain all static copy and interactions, with a static opening image stage in normal flow.
- Mobile must avoid horizontal overflow, keep controls touch-accessible, and use the same single stage rather than one specification image per beat.

## Technical, Quality, and Delivery

- React, Vite, JavaScript, GSAP, ScrollTrigger, and Lenis; do not add Three.js without an actual model.
- Optimize local images, lazy-load non-hero assets, avoid layout shifts, and maintain semantic HTML/accessibility.
- Keep all major links/actions functional; preserve the final contact target, legal dialog, and footer navigation.
- Maintain README, `vercel.json`, and Vite static-build configuration.
- No backend, database, or paid API is required. Concept performance claims must not be presented as verified production specifications.
