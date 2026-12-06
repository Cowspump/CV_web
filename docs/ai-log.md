# AI development log

## 2026-12-06 · Phase 0 · Scope
Codex inspected the repository and opened the design references. Oryzo's content was readable. The other two references did not expose visual layouts, and the marquee source was absent. The deployment target changed to Vercel. The scope and directory plan were recorded in the conversation.

## 2026-12-06 · Phase 1 · Foundation
Codex scaffolded React, Vite, TypeScript, Tailwind, routes, theme and trilingual JSON. It added the Vercel SPA rewrite and kept the pre-existing untracked Python file outside the commit. Lint, two unit tests and the static build passed.

## 2026-12-06 · Phase 2 · Home
Codex used the design skill's name-led layout, built an interactive keycap linking to the typing test, and implemented a draggable SVG-path marquee with child-level hooks and a static reduced-motion state. The supplied source was unavailable, so the component API and behavior still require comparison. Lint, two unit tests and the build passed.

## 2026-12-06 · Phase 3 · Portfolio content
Codex added localized education, projects, contact and privacy pages with editable profile and link data. Missing owner details are pending publication. The contact page uses mailto when an address is supplied. Lint, two unit tests and the build passed.

## 2026-12-06 · Phase 4 · LeetCode
Codex queried the public endpoint successfully and committed a verified fallback snapshot. The build writes an ignored refresh file, and the client includes the data in its static bundle. Unknown annual unique-solve counts use a dated manual field because submission counts include repeat attempts. Lint, three unit tests and the build passed.

## 2026-12-06 · Phase 5 · Typing lab
Codex built a localized timer, scoring, device-local records, the 2D keyboard, and a lazy fiber/drei scene. It added the manual Monkeytype snapshot and used the Unicode CLDR Windows Kazakh layout to check legends. Lint, five unit tests and the build passed. Vite flagged the lazy Three.js chunk size.

## 2026-12-06 · Phase 6 · Verification and handoff
Codex ran Chromium, Playwright, Lighthouse, ESLint, Vitest and npm audit for the final quality pass. A desktop browser test initially inherited reduced motion and showed the 2D fallback. The 3D test now sets its own motion preference. Screenshot review exposed undersized key legends, so the scene now draws them on small local textures and uses a closer camera. The marquee gained a pause button and dropped about 29 kB of initial compressed JavaScript. The heatmap gained month labels, a legend and on-demand text entries. The fallback was exercised with a simulated failed fetch. Lint, 5 unit checks, 8 browser checks and the static build passed, and the dependency audit reported zero vulnerabilities. The Vercel checklist, original prompt, requirements, traceability and Mermaid diagrams are included. The 3D chunk-size warning and remaining visual inspector notes are recorded in traceability.

## 2026-12-06 · Sylva and résumé
Codex downloaded the registered source manifest and the MIT-licensed Community package. The live canonical URL served different bytes. The published package contained assets matching all registered hashes. The home page now loads the original local HTML and WebGL runtime via the released SylvaHero wrapper. The app adapts text and destinations through the native iframe DOM, while keeping the canonical source unchanged. The résumé supplied public roles, experience, studies, project details, and profile links. The PDF and private details stay outside the site and the integration commit.

Verification passed for lint, the static build, five unit tests, ten browser checks and all ten source hashes. Browser coverage includes the native hero controls at desktop and mobile widths. The software-WebGL tests lower blade density using the source document's built-in query parameter. The production scene uses its default. The dependency audit found zero vulnerabilities.

## 2026-12-06 · Full-screen Sylva navigation
The user requested a full-screen hero and continually usable navigation. Codex made the hero fill the first viewport under the measured header, pinned the site navigation during page scroll, and kept the original dock visible immediately and fixed during scroll inside the scene. The presentation overrides live in the portfolio adapter. Browser checks cover viewport dimensions, localized dock interaction and the header after scrolling.

## 2026-12-06 · Public contacts and technology marquee
The owner supplied a public email, LinkedIn profile, and React/Motion marquee source. Codex wired the contact links, lifted the per-item hooks into a child component, applied the dynamic CSS properties without hooks in loops, and replaced random path IDs with React IDs. The technology chips use original inline SVGs. The existing pause, drag and reduced-motion behavior is retained. Chromium screenshots of the animated row were reviewed at widths of 1440 px and 390 px.

## 2026-12-06 · Waterline navigation and editorial project artwork
The owner supplied Nimbus UI Waterline and asked for refreshed typography and project visuals with Awwwards as a reference. Codex reused the supplied shader and icon motion, connected the menu to the app router, and kept native links, a CSS drop, reduced motion, visibility checks and context-loss handling. The project pages and Sylva cards now share original TeleRemont and StudyHub illustrations. Manrope is self-hosted and the page introductions were revised in three languages. Chromium rendered the updates at 390, 768 and 1440 px. The visual inspector excludes SVG artwork from its photography count, and the published site uses the requested illustrations.

## 2026-12-06 · Startup loading screen
Codex used the MIT-licensed React Spinners RingLoader and rendered it into the static HTML at build time. It uses the URL or stored language and theme before React starts, and fades when the app mounts. Playwright verified the visible loader with the entry script deliberately held back, followed by removal after mount on desktop and mobile. Lint, unit tests and the static build passed.
