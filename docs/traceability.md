# Acceptance traceability

Verified locally on 2026-12-06 with Node 24 and the production Vite build.

| Criterion | Verification | Result |
| --- | --- | --- |
| AC-01 | `tests/i18n.test.tsx` and Playwright “every route offers language switching and updates document metadata” | Pass. Seven routes, three locales, title, description, anchor, URL parameters, storage and nonempty key parity. |
| AC-02 | Playwright “navigation stays usable at the configured viewport” | Pass on desktop and mobile. Home links, TeleRemont, Contact and Privacy. |
| AC-03 | `tests/heatmap.test.ts`, LeetCode build refresh, and browser inspection of home | Pass for the twelve-month UTC bins, totals, daily text, date labels and timestamp. The annual unique total awaits a verified value. |
| AC-04 | `tests/typing.test.ts` and Playwright “typing scores mistakes, shows a result, and persists the best” | Pass on desktop and mobile. Speed, accuracy, mistakes, expiry and record persistence. |
| AC-05 | Playwright typing smoke in Pixel 7 emulation and reduced-motion desktop | Pass. Both contexts show and use the 2D fallback. |
| AC-06 | Playwright mobile navigation and screenshot review at 390 px and 768 px | Pass. The chart scrolls within its own region at narrow widths. |
| AC-07 | Playwright “the marquee can be paused and dragged” and code inspection of pointer hover | Pass. Pause and drag on desktop. The pointer hover path applies a speed multiplier. The supplied source API is now used by the refactored component. |
| AC-08 | Playwright “the 3D keyboard loads only in the desktop typing lab” and Chromium WebGL screenshot | Pass. The desktop route fetches and renders the lazy canvas, including visible Kazakh key legends. The mobile project skips this check by design. |

## Build and runtime checks

- ESLint and TypeScript passed. Vitest passed 5 tests. Playwright passed 8, with 2 desktop-only checks skipped in the mobile project. The dependency audit reported 0 vulnerabilities.
- A forced network failure preserved the snapshot. A build made without the generated file bundled the committed snapshot.
- Lighthouse 13.7.0 ran against localhost in mobile mode. The 404 results are for the rendered SPA view.

| Route | Accessibility | Performance |
| --- | ---: | ---: |
| Home | 100 | 100 |
| About | 100 | 100 |
| Projects | 100 | 100 |
| Contact | 100 | 100 |
| Privacy | 100 | 100 |
| Unknown route | 100 | 100 |
| Typing with 2D mobile fallback | 100 | 99 |

The Vercel configuration and deployment checklist are present. A live Vercel deployment and testing on a physical phone remain pending. The Vite bundle warning concerns the lazy 3D entry, about 248 kB compressed. The visual inspector still flags the label-above-value chart metrics, the intentionally asymmetric hero, and the absence of photography. The charts and keyboard were inspected in Chromium.

## Sylva update

All ten requested SHA-256 checks match the registered source. Chromium screenshots were reviewed at 1440 px and 390 px. The scene smoke test enables WebGL and uses the authored `blades` parameter at lower density for software rendering. It checks the local HTML path, JPEG delivery, a rendered WebGL frame, Kazakh copy after switching languages, and keyboard navigation from the native hero button to Projects. The deployed scene uses its authored density. The Lighthouse table above predates the Sylva integration.

## Waterline update

The navbar smoke test covers the route-selected state, browser back, keyboard focus and the reduced-motion fallback at desktop and mobile widths. A desktop WebGL test forces context loss and confirms the CSS drop and links remain available. The Sylva test checks the two project illustration URLs in the local document, and the Projects test checks the same assets outside it.
