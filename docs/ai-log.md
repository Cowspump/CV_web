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
