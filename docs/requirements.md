# Requirements

## Functional

| ID | Requirement |
| --- | --- |
| FR-01 | Publish home, about, projects, typing, contact, privacy, and 404 views. |
| FR-02 | Offer Kazakh, Russian, and English on every route, including metadata. |
| FR-03 | Preserve path, query and anchor when switching language. Persist the choice locally. |
| FR-04 | Present a draggable technology marquee with hover slowdown and a pause control. |
| FR-05 | Show owner-provided education, TeleRemont details, and public contact methods. |
| FR-06 | Publish LeetCode solved totals, a dated twelve-month submission chart, and a field for the verified annual unique solve total. |
| FR-07 | Provide 15, 30, and 60 second typing rounds with WPM, raw WPM, accuracy and errors. |
| FR-08 | Visualize key presses and correct or incorrect input with localized key legends, a desktop 3D board and a 2D fallback. |
| FR-09 | Save personal bests by mode and language and present verified Monkeytype values when supplied. |
| FR-10 | Explain local storage and external links in a localized privacy page. |

## Non-functional

| ID | Requirement |
| --- | --- |
| NFR-01 | Deploy a static HTTPS build with direct-route support on Vercel. |
| NFR-02 | Target mobile Lighthouse accessibility ≥95 and performance ≥80 on non-3D pages. |
| NFR-03 | Provide semantic controls, visible focus, and reduced-motion support. |
| NFR-04 | Support desktop and mobile viewports without page-wide horizontal overflow. |
| NFR-05 | Keep personal identifiers, credentials and unverified claims out of the site. |
| NFR-06 | Use a valid committed fallback if a build-time data refresh fails. |
| NFR-07 | Defer WebGL code, cap DPR at 2 and pause rendering when offscreen or when the tab is hidden. |
| NFR-08 | Keep lint, unit and browser smoke checks repeatable with locked dependencies. |

## Stories and acceptance criteria

| Story | Acceptance criterion | Given | When | Then |
| --- | --- | --- | --- | --- |
| US-01 · Read the site in my language | AC-01 | Any supported route or an unknown route | I switch among English, Kazakh, and Russian | The route and anchor stay in place, the language and metadata update, and the choice persists. |
| US-02 · Learn about Alikhan's work | AC-02 | I am on the home page | I open Projects, Contact, and Privacy | I can reach each page and see the featured TeleRemont entry. |
| US-03 · Check recent practice | AC-03 | A dated LeetCode snapshot exists | I read the home page | The chart represents twelve months of UTC submission days and provides a text alternative. |
| US-04 · Complete a typing round | AC-04 | I have opened the trainer | I choose 15 seconds and type a passage with a mistake | The trainer reports the mistake, shows a result when time expires, and saves a personal best. |
| US-05 · Practice without WebGL | AC-05 | I use a touch viewport or opt into reduced motion | I open the trainer | I can complete the round with the 2D keyboard view. |
| US-06 · Navigate on a phone | AC-06 | I am on a mobile viewport | I navigate across the site | The main pages and controls remain usable without page-wide horizontal overflow. |
| US-07 · Operate the moving content | AC-07 | Motion is enabled | I pause the technology stream and then drag it | The chips stop moving on their own and follow my drag. |
| US-08 · Load the 3D lab | AC-08 | I have desktop WebGL and motion is enabled | I navigate from Home to the typing lab | The 3D chunk loads when the lab enters view and the canvas renders. |
