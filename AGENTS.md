# Portfolio repository

Keep the app within the portfolio and typing-lab scope. Vercel serves the Vite output in `dist/`. Build-time network access is optional and the client contains no service credentials.

## Commands

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the Vite development server.
- `npm run lint` runs ESLint and the React Hooks rules.
- `npm test` runs the Vitest suite.
- `npm run build` refreshes an optional snapshot, type-checks and builds.
- `npm run test:e2e` checks a built app using desktop and mobile Playwright projects.
- `npm audit` checks the dependency tree.

## Folder map

| Path | Purpose |
| --- | --- |
| `src/pages/` and `src/components/` | Routes and shared UI. The 3D keyboard loads on demand. |
| `src/i18n/` | Three message dictionaries and the language provider. |
| `src/content/` and `src/data/` | Editable facts, public links, word lists, and snapshots. |
| `src/lib/` | Scoring, heatmap transform, keyboard layouts, and utilities. |
| `scripts/` | Build-time data refresh. |
| `tests/` | Unit and browser verification. |
| `docs/` | Requirements, phase log, diagrams, and acceptance evidence. |

Use semantic elements, keyboard-operable controls, visible focus, and reduced-motion fallbacks. Preserve matching translation keys and keep every public personal claim traceable to owner-provided or public source data. Keep unpublished details as typed TODOs.

A change is done when relevant acceptance criteria in `docs/requirements.md` are met, lint, unit tests and build pass, affected browser flows are verified, and the traceability and phase log reflect the actual checks. Check performance and accessibility when changing the initial bundle or page layout.
