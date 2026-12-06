ROLE
You are a senior front-end engineer. Build a personal portfolio website for me (Alikhan, student at KBTU, Kazakhstan) from scratch. Work in phases, commit after each phase with a meaningful message, and keep the repo clean (no placeholder lorem, no unused deps, no fabricated claims, no secrets).

HARD CONSTRAINTS (university assignment)
- Hosting is InfinityFree (static files / PHP only, no Node server). The site must be a static build (`vite build` -> `dist/`) that I upload to htdocs via File Manager/FTP, served over HTTPS. Do not use SSR, serverless functions, or any paid service.
- Full Kazakh (kk), Russian (ru) and English (en) support: all content, navigation, buttons, form validation messages, <title>/meta description, and typing-trainer UI. Language switcher visible on every page, keeps the user on the same page/section. Correct <html lang>, UTF-8, check Kazakh letters (ә ғ қ ң ө ұ ү һ і). Use a simple JSON-based i18n (src/i18n/{kk,ru,en}.json), content separated from presentation. Remember choice in localStorage and support ?lang=.
- Fully responsive (desktop + mobile), accessible: semantic HTML, alt texts, keyboard navigation, visible focus, sufficient contrast, `prefers-reduced-motion` disables heavy animation.
- Privacy: do NOT publish phone number, home address, grades, documents or any private identifiers. Contact = public email + social links + optional simple contact form (see below). Add a short privacy statement page/section in all 3 languages.
- All code must be original and easy for me to explain in a live demo. Keep architecture simple.

STACK
React + Vite + TypeScript, Three.js via @react-three/fiber and @react-three/drei, Tailwind CSS (plus CSS where needed), motion (motion/react), react-router (BrowserRouter + a public/.htaccess rewrite to index.html). Lazy-load the Three.js chunks so the first paint is fast. Use shadcn-style `cn` util (clsx + tailwind-merge) at src/lib/utils.ts. Components may be taken from 21st.dev only if license-compatible; list every reused component and its license in README.

DESIGN DIRECTION
Inspirations (study the layout, motion and feel; if you cannot browse them, ask me for screenshots instead of guessing):
- https://www.urjasrivastava.com/
- https://about.senbuzy.com/
- https://oryzo.ai/  (my favourite: bold, playful, strong 3D/interactive hero)
Do not copy any of them; create an original look: strong typographic hero, one consistent accent colour, dark theme with optional light theme toggle, smooth but restrained motion.

PAGES / SECTIONS
1. Home: short intro (who I am: full-stack developer + KBTU student, CEO and developer of TeleRemont), clear language selector, CTA buttons (Projects, Contact), then the tech marquee.
2. Tech marquee: use the attached component `MarqueeAlongSvgPath` (file provided: put it at src/components/ui/marquee-along-svg-path.tsx). Run items along a nice curved SVG path (e.g. wave or infinity shape), with draggable + slowdownOnHover enabled. Items (as icon/logo chips): Unity, C#, Python, FastAPI, C++, React, JavaScript, 21st.dev, Cursor, Claude, Codex, PostgreSQL, Docker, Git. Use simple inline SVG/text chips if official logos have licensing issues. IMPORTANT: that component calls useTransform/useMotionValue/useEffect inside `items.map(...)`, which violates the Rules of Hooks. Refactor it: extract the mapped item into its own child component so hooks live at component top level, keep the public props unchanged, fix the Math.random() id (use useId), and add reduced-motion handling. Keep the original behaviour.
3. About / Education: KBTU, my major, previous high school, completed subjects (accurate short descriptions), interests, achievements, extracurriculars, future plans (backend/AI engineer path). Read all of this from src/content/profile.ts with TODO markers where I must fill in data; never invent facts.
4. Projects: TeleRemont (CRM / client-management platform connecting phone-repair clients with masters in Kazakhstan; I am the CEO and developer; https://teleremont.online) as the featured project, plus a data-driven list so I can add more later. Each project: name, role, stack, 2-3 sentence description, safe public links only.
5. LeetCode activity: https://leetcode.com/u/cowspump/ — show total solved (easy/medium/hard) and a GitHub-style yearly activity heatmap of submissions over the last 12 months, plus a "solved this year" number. Because hosting is static: write scripts/fetch-leetcode.mjs that queries LeetCode's public GraphQL endpoint (matchedUser -> submissionCalendar and submitStatsGlobal) at BUILD time and writes src/data/leetcode.json; commit a valid fallback JSON so the build never fails if the request is blocked, and show "last updated <date>". Do not call LeetCode from the browser (CORS). Heatmap must be an accessible SVG/grid with text alternative and tooltips.
6. Typing trainer (/typing): a speed-typing test (15/30/60 s modes, WPM, raw WPM, accuracy, errors, result card) with a 3D keyboard built in react-three-fiber: keys light up and depress on real keydown/keyup, correct vs. wrong key flashes in different colours, gentle idle camera motion, orbit limited. Support the QWERTY layout for English and key legends for Russian and Kazakh (ЙЦУКЕН with Kazakh letters) matching the selected language; word lists for en/ru/kk in src/data/words/. Include a plain 2D fallback (no WebGL, mobile without physical keyboard, or reduced motion) so the trainer is still usable. Store personal best in localStorage. Next to it, a block "My Monkeytype record" for https://monkeytype.com/profile/cowspump: read the values (best WPM per mode, accuracy, tests completed) from src/data/monkeytype.json, which I will fill manually (leave clearly marked TODO values, do NOT invent numbers); optionally add scripts/fetch-monkeytype.mjs that tries the public profile endpoint at build time and falls back to the JSON. Link to the profile.
7. Contact: public email, GitHub, LinkedIn, Telegram (placeholders in src/content/contacts.ts that I will fill). A minimal contact form is optional: if included, implement it as public/contact.php for InfinityFree (server-side validation, honeypot field, simple rate limit, no stored secrets, graceful error messages in the active language); otherwise use mailto. Never expose phone or address.
8. Privacy statement page (3 languages) and 404 page.

QUALITY
- Lighthouse targets: accessibility >= 95, performance >= 80 on mobile for non-3D pages. Keep Three.js scene light (low poly keyboard, no heavy textures, dpr capped at 2, pause rendering when tab hidden or off-screen).
- Unit tests (Vitest + Testing Library): i18n key parity across kk/ru/en (fail if any key is missing), language switcher, WPM/accuracy calculation, LeetCode heatmap data transform. E2E smoke tests (Playwright) for navigation, language switch on every route, mobile viewport, typing flow. Add `npm run test`, `npm run lint`, `npm run build`.
- Security: no secrets in repo, validate all inputs, sanitize rendered content, `npm audit` clean or documented, minimal dependencies.

REPO DELIVERABLES
- README.md: purpose, scope, how to run/build/test, how to deploy to InfinityFree (upload dist/ contents + .htaccess, HTTPS), content-editing guide, reused components and licenses.
- AGENTS.md: scope, commands, conventions, folder map, acceptance criteria, definition of done.
- docs/ai-log.md: append a dated entry for each phase (tool, prompt summary, output used, problems found, changes made, verification). Also save this initial prompt verbatim as docs/prompts/00-initial-prompt.md.
- docs/diagrams/: Mermaid source for (a) a sequence diagram of language switching, (b) a component diagram of the app.
- docs/requirements.md: >= 8 functional and >= 6 non-functional requirements with IDs (FR-01.., NFR-01..), >= 6 user stories with Given/When/Then acceptance criteria (US-01.., AC-01..), plus docs/traceability.md mapping each AC to a test and its result.

PROCESS
1. Phase 0: print a short plan, file tree and the list of TODO data you need from me. Do not wait for answers; use clearly marked placeholders.
2. Phase 1: scaffold, i18n, layout, routing, theme, language switcher.
3. Phase 2: home + marquee (with hooks refactor).
4. Phase 3: about, projects, contact, privacy.
5. Phase 4: LeetCode block + build-time script.
6. Phase 5: 3D typing trainer + Monkeytype block.
7. Phase 6: tests, accessibility pass, performance pass, docs, final `npm run build` and a deployment checklist.
After each phase: run lint/tests/build, fix problems, commit, update docs/ai-log.md. At the end list remaining TODOs and known limitations.
