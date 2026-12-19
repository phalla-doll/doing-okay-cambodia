# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install --legacy-peer-deps   # plain `npm install` fails: esbuild ^0.25 conflicts with Vite 8's optional peer range
npm run dev                      # Vite dev server on http://localhost:3000 (binds 0.0.0.0)
npm run build                    # production bundle into dist/ (also injects Cloudflare Web Analytics)
npm run lint                     # type-check only (tsc --noEmit); there is no ESLint
npx wrangler deploy              # deploy dist/ to Cloudflare Workers (doingokay.manthaexperiment.fyi)
```

There is no test suite and no test runner. Use `npm run lint` to check changes.

## Architecture

A client-only React 19 + TypeScript + Tailwind v4 app. It has no backend and no network calls for data. All UI text is Khmer.

Data flow is one direction:

1. `src/data/cambodia-stats.json` holds every benchmark: income quantile breakpoints, normal-distribution parameters, regional PPP peers, exchange rate (`meta.currency.khrPerUsd`), tax threshold, minimum wage and the sample profiles.
2. `src/lib/stats.ts` imports that JSON and exports pure functions. `computePerspective(profile: UserProfile)` returns one `ComputedPerspective` object with every percentile and derived value. The `UserProfile` type and all enum-like union types (`Area`, `AssetKey`, `AgeBucket` and others) are defined here.
3. `src/App.tsx` owns the only `UserProfile` state. It persists the profile to `localStorage` under `doing_okay_kh_profile_v1`, merged over `DEFAULT_PROFILE`. It computes `stats` with `useMemo` and passes `profile` and `stats` down. Components do not compute statistics themselves.
4. `src/lib/i18n.ts` holds all Khmer copy in the `km` object, typed by the `Translations` interface. Components receive it as a `t` prop, except `ShareCardModal`, which imports `km` directly. To add a string, add it to the interface and to `km`.

Consequences for changes:

- A new profile field needs changes in `UserProfile`, `DEFAULT_PROFILE`, the sample-profile mapping in `App.tsx` (`handleRandomProfile`), the `sampleProfiles` entries in the JSON, and `ProfileSidebar`.
- If you rename or remove a profile field, change the storage key. Old saved profiles are spread over the defaults and can carry stale keys.
- `ShareCardModal` draws the PNG share card by hand on an HTML5 canvas at 3× scale. It does not render React components, so a UI change on the cards does not change the share card.
- The headline percentages on the cards render through `AnimatedNumber` (NumberFlow, a custom element). Only the digits animate, so keep Khmer text outside it. It needs ASCII digits, so its locale is pinned to `en-US`, and `.animated-number` in `src/index.css` cancels the component's mask padding to keep card heights unchanged. Feed it values from `topPctNumberFormat`/`percentNumberFormat` in `stats.ts`, which pre-round exactly like the static text helpers. Its shadow DOM is skipped by text selection and copy, so the component also renders a visually hidden twin of the number.
- `ProfileSidebar` normalizes Khmer numerals (`០–៩`) in numeric input to ASCII digits.
- Styling uses Tailwind utility classes with literal hex colors. Motion tokens, animations and flag masks are in `src/index.css`.

## Deployment & SEO

- Hosted on Cloudflare Workers static assets at `https://doingokay.manthaexperiment.fyi/` via `wrangler.jsonc` (`assets.directory: "./dist"`, `not_found_handling: "single-page-application"`).
- `vite.config.ts` includes a build-only `inject-cloudflare-analytics` plugin (`apply: 'build'`) that injects the Cloudflare Web Analytics beacon into `dist/index.html` without running in local dev.
- `public/` contains static SEO, icon, and PWA files (`og-image.png`, `favicon.svg`, PNG icons, `robots.txt`, `sitemap.xml`, `site.webmanifest`) copied directly into `dist/`.

## Google AI Studio origin

The project was generated in Google AI Studio. Some files exist for that environment:

- `vite.config.ts`: keep the `copy-unbundled-src-assets` plugin and the `DISABLE_HMR` logic. The comments in that file say not to remove them.
- `metadata.json`, `.env.example` (`GEMINI_API_KEY`, `APP_URL`), and the `@google/genai`, `express` and `dotenv` dependencies come from the AI Studio template. No code in `src/` uses them, so a `.env` file is not necessary to run the app.
- The `@` import alias resolves to the repository root, not to `src/`.
