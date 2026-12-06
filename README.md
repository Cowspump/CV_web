# Alikhan's portfolio

A trilingual static portfolio for Alikhan, a KBTU student and the founder and developer of TeleRemont. It includes a Living Green home hero, public project and profile pages, LeetCode activity, and a timed typing lab with an interactive 3D keyboard.

## Run and verify

Use Node.js 22 or later and npm.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

`npm run build` refreshes the LeetCode snapshot when the public endpoint is available, checks TypeScript, and writes static assets to `dist/`. Use `npm run preview` to inspect the build. From a fresh checkout, the committed snapshot supplies the data if the refresh fails.

## Deploy on Vercel

1. Import the repository in Vercel and choose the Vite preset. Use the repository root, `npm run build` as the build command, and `dist` as the output directory. No environment variables are required.
2. Deploy and open the HTTPS URL shown by Vercel. The SPA rewrite in `vercel.json` serves direct route requests through `index.html`.
3. Reload `/typing?lang=kk`, `/projects?lang=ru#work` and `/privacy?lang=en`. Check the language, anchor, and browser title. Open an unknown URL to check the localized 404 view, which is a client-side page served through the SPA rewrite.
4. On a phone, run a typing round with the on-screen keyboard. On desktop, check that the 3D keyboard responds to real keys. Review public contact links and the LeetCode timestamp before sharing the URL.

## Edit content

| File | Edit |
| --- | --- |
| `src/i18n/{kk,ru,en}.json` | UI copy and metadata text. Add every key to all three dictionaries. |
| `src/content/profile.ts` | Major, school, completed subjects and descriptions, interests, achievements, and extracurriculars. Use the localized object shape. |
| `src/content/experience.ts` | Public roles and descriptions in all three languages. |
| `src/content/projects.ts` | TeleRemont's verified stack and additional projects. Use public HTTPS links. |
| `src/content/contacts.ts` | A public email and HTTPS URLs for GitHub, LinkedIn, and Telegram. Blank values remain pending. |
| `src/data/words/{kk,ru,en}.json` | Lowercase practice words accepted by each keyboard layout. |
| `src/data/monkeytype.json` | Verified best WPM for 15, 30, and 60 seconds, accuracy as a percentage, and tests completed. Replace the TODO nulls. |
| `src/data/leetcode.json` | Fallback snapshot and the optional verified `solvedThisYear` object with `year` and `count`. |

`npm run data:leetcode` refreshes the file you can commit. Regular builds use an ignored refresh file to keep the committed snapshot stable. The calendar records submissions, and the public lifetime counters cover unique accepted problems. Supply the annual unique total from a verified record because these fields do not distinguish a new solve from repeated submissions. The heatmap uses UTC days.

The typing timer starts on the first typed character. WPM uses correctly positioned characters at five characters per word, raw WPM uses all retained characters, and accuracy uses all attempted characters, including those corrected with backspace. Personal bests are separate per language and duration. To type Cyrillic, select the corresponding layout on your device.

## Reuse and references

The home uses the **Living Green** SylvaHero from ThreeUI Community 1.2.0. Its local HTML, Three.js runtime, two photographs, and Lexend font match the registered SHA-256 digests. The registered TypeScript and CSS files are preserved under `src/shaders` as upstream source references. The app bundles the published Community wrapper, which serves Living Green by default, and the package stylesheet. The localized headings, copy and link actions are applied by the portfolio inside the same-origin frame without editing the vendor files. Reduced motion and unavailable WebGL use the regular portfolio hero.

ThreeUI Community source and photographs use the MIT license. Lexend uses SIL OFL 1.1. The local Three.js runtime retains its MIT notice. See [ThreeUI notices and checksums](docs/third-party/threeui/). Run `shasum -a 256 -c docs/third-party/threeui/sylva-hero.sha256` from the project root.

The typing UI and fallback hero are original to this repository. The technology marquee adapts the React/Motion source supplied by the portfolio owner and uses original inline SVG pictograms. No components were taken from 21st.dev and no brand logos are bundled. The Kazakh key arrangement follows the public [Unicode CLDR Windows Kazakh layout](https://www.unicode.org/cldr/cldr-aux/charts/30/keyboards/layouts/kk.html). Runtime and tooling package licenses are available in the installed packages.

The persistent menu adapts the Nimbus UI Waterline source supplied by the owner, originally credited to Guglielmo Giannattasio. The project SVGs are original editorial illustrations and are also applied to the local Sylva document at runtime. Manrope is self-hosted and licensed under [SIL OFL 1.1](docs/third-party/manrope-OFL.txt).

Usable visual previews of the Urja Srivastava and Sen references were unavailable during the initial implementation. Oryzo was used as inspiration for an oversized interactive hero element.

See [requirements](docs/requirements.md), [traceability](docs/traceability.md), and the [phase log](docs/ai-log.md) for evidence and remaining verification.

The initial loading screen uses the [React Spinners RingLoader](https://www.npmjs.com/package/react-spinners), rendered at build time so it appears before the application script. Its [MIT notice](docs/third-party/react-spinners-MIT.txt) is included.
