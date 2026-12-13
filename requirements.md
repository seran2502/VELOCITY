# VELOCITY — Product Requirements

## Goal
Create a complete, responsive cinematic landing page for the fictional luxury electric hypercar brand VELOCITY, with all requested sections, original consistent vehicle imagery, and scroll-led storytelling. Deliver source that can run locally and be deployed to Vercel. Do not publish the site unless separately requested.

## Brand and Visual System
- Brand: VELOCITY. Tagline: “THE FUTURE DOESN’T WAIT.” Footer line: “ENGINEERED BEYOND LIMITS.”
- Colors: `#08090B` primary background, `#111216` secondary background, `#F4F4F2` primary text, `#92949B` secondary text, `#D71932` accent red, `#292A30` border.
- Modern geometric sans-serif; DM Sans Variable selected for the initial concept.
- Premium, minimal, black cinematic environment, red accent lighting, large editorial type, high contrast.

## Sections, in Required Order
1. **Hero:** minimal navigation; “THE FUTURE / DOESN’T WAIT.”; subheadline “A new era of electric performance begins here.”; two hero actions; scroll invitation; front-facing matte-black concept hypercar in a dark studio with red lights.
2. **Brand introduction:** “NOT BUILT TO FOLLOW. / BUILT TO LEAD.”; both supplied copy paragraphs; side-profile vehicle; scroll-led text and car movement.
3. **Exterior design:** “SCULPTED BY AIR. / DEFINED BY SPEED.”; four detail chapters for the silhouette, body, lighting, and stance; a sticky desktop image stage follows the chapter labels and progress; on tablet and mobile the stage returns to document flow ahead of the chapters.
4. **Engineering:** “POWER IS NOTHING / WITHOUT PRECISION.”; supplied description and four technology features; scroll from the assembled vehicle into an illustrative exploded-view concept image with a subtle progress cue and staggered feature progression, without a long pinned sequence; show the exploded view statically when reduced motion is requested.
5. **Performance:** “INSTANT RESPONSE. / LIMITLESS FEELING.”; values 0–100 km/h 1.9 seconds, top speed 350+ km/h, max power 1,200 hp, 800V architecture; all values must be labelled “concept specifications”; supplied copy; night-track visual with a restrained scroll-led image treatment.
6. **Technology:** “INTELLIGENCE IN / EVERY MOVEMENT.”; supplied description and four features; premium cockpit visual.
7. **Interior experience:** “A NEW PERSPECTIVE / BEHIND THE WHEEL.”; supplied description; interior visual gallery with restrained crossfades and parallax.
8. **Full vehicle reveal:** “MORE THAN A MACHINE. / A STATEMENT.”; supplied description and CTA; full car in a dark studio, scroll-led depth reveal with zoom/mask, avoiding an extended pin.
9. **Final CTA:** “YOUR NEXT CHAPTER / STARTS HERE.”; supplied description and three CTAs; rear view with red LED lights receding into darkness.
10. **Footer:** VELOCITY, ENGINEERED BEYOND LIMITS., supplied internal/social/legal links, © 2026 VELOCITY. ALL RIGHTS RESERVED.

## Motion and Interaction
- Implement GSAP ScrollTrigger for scroll-led image and content progression, restrained 2.5D parallax layers, headline split/reveal, masked image transitions, progressive performance counters, and staggered reveals; use one CSS-sticky exterior stage on desktop instead of several long pinned sections.
- Integrate desktop-only Lenis wheel smoothing with GSAP ticker/ScrollTrigger synchronization; preserve native touch scrolling on tablet and mobile and avoid conflicting scroll mechanisms.
- Active navigation indication, animated scroll progress, subtle button/arrow hovers, visible keyboard focus.
- Respect `prefers-reduced-motion`; disable smooth inertia, animated reveals, count-up, and parallax when reduced motion is requested.
- Mobile must retain normal, touch-friendly scrolling, avoid horizontal overflow, and reduce animation complexity and asset size.

## Technical, Quality, and Delivery
- React, Vite, JavaScript, GSAP, ScrollTrigger, optional GSAP SplitText, Lenis; do not add Three.js without an actual model.
- Optimize images, lazy-load non-hero assets, avoid layout shifts, maintain semantic HTML and accessibility.
- Every link/action must navigate or have a sensible implemented result; no dead buttons.
- Provide a clean source tree, README with local run/build instructions, `vercel.json`, and Vite static build configuration.
- Build no backend or database; do not ask for paid APIs.
- No third-party hypercar stock imagery as finished site art. Concept performance values must not be presented as verified production specifications.
