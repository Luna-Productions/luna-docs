# Luna Docs

[![CI](https://github.com/Luna-Productions/luna-docs/actions/workflows/ci.yml/badge.svg)](https://github.com/Luna-Productions/luna-docs/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](package.json)

The company and ecosystem documentation for **Luna Productions**, published at
<https://luna-productions.github.io/luna-docs/>.

It covers the company, its divisions, the Moon platform, every project in the
organisation, and the status each project actually reports today.

## Why this repository exists

Most company documentation describes intent. This one is built to describe
**state**: what is implemented, what is experimental, what is paused, and what is
private. Where a project reports an honest limitation — a paused language, a
runtime without a language front end, a model with no weights — the documentation
repeats that limitation instead of smoothing it over.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | React 18 |
| Build | Vite 6 |
| Language | TypeScript (strict) |
| Routing | React Router (hash routing, so it deploys to Pages without rewrite rules) |
| Styling | Hand-written CSS with design tokens, no UI dependency |
| Hosting | GitHub Pages via GitHub Actions |

## Local development

```bash
npm install
npm run dev      # http://localhost:5173/luna-docs/
npm run build    # type-check, then build to dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  data.ts         project, division and repository records (single source of truth)
  nav.ts          the page list: sidebar, pager, edit links, translations table
  App.tsx         layout, navigation, routing
  components.tsx  shared presentational components
  pages/          one file per documentation page
  styles.css      design tokens and layout
```

Every fact about a project lives in `src/data.ts`. Adding a project means adding
one record there; the project, repository and status views pick it up.

Every page is listed in `src/nav.ts`. The sidebar, the previous/next pager, the
"edit this page" link and the translations coverage table all read that list, so a
page is added in three places: the component, the nav entry, and the route.

## Language

The site is written in English. The Translations page records that plainly, lists
every page and its translation status, and describes what adding a language would
take. No machine translation is published.

## Updating the documentation

Project status changes should be made against evidence, not aspiration: if a
project's README says "proposal only", the documentation says "paused". See
[CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE) © 2026 Luna Productions.
