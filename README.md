# signatif.github.io

Website for [Signatif](https://github.com/CalConnect/cc-signatif) — the
Sealed Interoperable Graduated Non-repudiable Anchored Trust Infrastructure
Framework, a CalConnect standard.

Built with Astro, Vue islands, and Tailwind CSS (via the Vite plugin).
Fonts are self-hosted (Archivo variable, Spline Sans Mono, Jost).

## Commands

| Command                      | Action                                                          |
| :--------------------------- | :-------------------------------------------------------------- |
| `npm ci`                     | Install dependencies                                            |
| `npm run dev`                | Dev server at `localhost:4321`                                  |
| `npm run build`              | Build to `./dist/`, then emit the NewsML-G2 feed                |
| `npm run preview`            | Preview the build locally                                       |
| `node scripts/qa.mjs`        | Playwright QA over `dist/`: links, console errors, overflow      |
| `npm run check:conformance`  | Site structure gate over `dist/` (see below)                     |
| `npm run newsml`             | Emit the NewsML-G2 feed alone                                    |
| `npm run og`                 | Regenerate the per-route Open Graph images in `public/og/`       |
| `npm run sync-glossary`      | Refresh `src/data/terms.json` from the standard                  |

`npm run build` runs `astro build` and then `scripts/emit-newsml.mjs`; the
build fails if the emitted feed does not validate.

## News

Posts live in `src/content/news/` as Markdown named `YYYY-MM-DD-slug.md`.
The filename is authoritative: its date is the publication date and its
slug is the URL id, so `2026-12-26-introducing-signatif.md` is served at
`/news/2026-12-26-introducing-signatif/`. Frontmatter is `title`,
`description`, `date`, `author` (the schema is in `src/content.config.ts`).

- `/news/` — the listing (date, title, description) with feed links.
- `/news/rss.xml` — RSS 2.0, from `@astrojs/rss`.
- `/news-data/newsml.xml` — NewsML-G2 (IPTC 2.35), emitted by
  `scripts/emit-newsml.mjs` with the `newsmlg2` package: an index
  `NewsMessage` plus one full `NewsItem` per post under
  `news-data/articles/<date>-<slug>/`, with the Markdown body rendered to
  XHTML by `marked`. Never hand-edit or hand-roll that XML — edit the posts
  and re-run the build.

Publisher identity for the feed — spoke id, base URL, GUID namespace
(`urn:calconnect:news:`) and posts path — is `spoke.yaml` at the repository
root. GUIDs are permanent identifiers: pick the prefix once and do not
change it.

## Site structure gate

`npm run check:conformance` runs `scripts/site-conformance-check.mjs`
(the network baseline checker) against `dist/`: required routes (`/`,
`/privacy/`, `/terms/`, 404, sitemap, robots, the NewsML feed), the footer
chrome (attribution, copyright, publisher and licence links, theme toggle,
mobile nav), and internal link integrity. It runs after the build in both
`.github/workflows/qa.yml` (pull requests) and `.github/workflows/deploy.yml`
(main), so a deploy is blocked when a check fails.

## Theme

Light and dark share one palette, declared as CSS custom properties in
`src/styles/global.css` and referenced by the Tailwind `@theme` tokens, so
every existing utility follows the theme. A pre-paint script in
`src/layouts/Layout.astro` applies `html[data-theme]` from
`localStorage["signatif-theme"]` (falling back to
`prefers-color-scheme`); the header toggle writes the same key. Printing
always uses the light sheet.

## Deploying

Pushes to `main` deploy via the GitHub Actions workflow in
`.github/workflows/deploy.yml`. The repository must be named
`signatif.github.io` under the `signatif` account, with Pages enabled and
"GitHub Actions" selected as the build source. The custom domain
`www.signatif.org` is configured in the repository's Pages settings.
