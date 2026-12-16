# Portfolio site — technical dossier

Personal site of **Luis Cruz**, Backend & AI Engineer. It is a single-page interactive technical dossier: the system map, profile, project case studies, architecture explorers, release media, stack, experience, interactive notes and contact all live at the site root.

**Status:** 2026-12-16. This iteration replaces the legacy terminal site, localized section routes (`/en`, `/es`, `/de`), interactive demo pages (`/<locale>/demos/<project>`) and both local prototype routes. The public site is now this technical dossier only at **https://artur282.github.io/Portafolio/**.

## Stack

- Next.js 16.5.2 (App Router, static export) · React 19 · TypeScript · Tailwind CSS v4
- **Motion for React** for scroll reveals, panel transitions, layout and step changes, with a complete `prefers-reduced-motion` fallback
- **Driver.js** for the localized guided tour
- **React Flow (`@xyflow/react`)** for step-by-step interactive architecture diagrams per project
- **Rive (`@rive-app/react-canvas`)** for the interactive data-bound visualization in the Fin technical note
- **MDX (`@next/mdx`)** for the localized interactive technical note
- Vitest for copy parity, personal-data guards, scenario values and content integrity
- GitHub Pages (static export) for deployment

## Run it

```bash
npm install
npm run dev          # http://localhost:3000/
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production static export |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest (43 tests in 2 files) |

## What is on the page

- **Hero / system map:** editorial introduction with a guided Driver.js tour and an interactive system map whose connections draw and pulse; clicking a module scrolls to its section.
- **Profile:** working principles, focus and a professional sheet with status, email, languages, links and CV.
- **Projects:** four case studies (Fin, Aurea Studio, Áurea and OxideZap) with real release media, verified metrics, repository/release links, clone command and an interactive React Flow architecture explorer (selectable nodes, connections, three guided steps per project).
- **Demos:** keyboard-accessible tabbed gallery with release captures/video and product decisions for each project; no separate demo routes or mocks are shipped.
- **Stack / Experience / Notes / Contact:** grouped tools, editorial timeline, interactive MDX technical note (Motion sync lab + lazy Rive visualization) and a dark contact panel.
- **Languages:** the page contains its own ES/EN/DE copy switcher; it does not generate localized routes.

## Structure

```
app/
  fonts/                self-hosted Fraunces, Space Grotesk and IBM Plex Mono (next/font/local)
  page.tsx              single-page technical dossier at /
  layout.tsx            metadata + global and dossier styles
  globals.css           minimal base styles
  prototipo-v2.css      scoped .p2-* dossier design system
  not-found.tsx         404 pointing back to /
  robots.ts · sitemap.ts
components/prototipo-v2/ Motion shell, system map, React Flow explorer, Driver.js tour,
                         Rive panel, MDX reader, sync lab, demo bench, sections, icons
content/
  site/{es,en,de}.ts     localized profile, projects, projects media, skills, experience, posts
  shared.ts              shared facts (links, stacks, CV, skill items)
  prototipo-v2/note-{es,en,de}.mdx  localized interactive technical notes
  types.ts               typed content contract
lib/
  paths.ts               basePath/publicPath helper
  prototipo-v2-copy.ts   dossier UI copy in ES/EN/DE
  prototipo-v2-interactions.ts  architecture, tour, Rive and sync-lab copy
public/
  cv/                    downloadable public CV (ES)
  demos/                 release screenshots, videos and logos used by case studies and demo bench
  rive/                  local Rive runtime, stocks.riv and license notices
tests/
  prototipo-v2.test.ts   copy parity, personal-data guard, interaction structure, MDX notes
  content.test.ts        link, media, metric, CV and post integrity across ES/EN/DE
```

## Content rules

- **No invented metrics.** `Metric.value` is `string | null`; `null` renders as pending, never as a number.
- **Professional-only copy:** the v2 copy test blocks personal relocation/location terms and profile details; no profile photo is shipped.
- **No broken links or media.** `tests/content.test.ts` validates external links, existing demo media and CV files across all three languages.
- **No placeholder articles.** Only the completed interactive Fin note is featured; planned posts carry no `href`.
- **No separate demo pages.** Project links point to repositories, releases and the media gallery on the same page.

## Verification

Measured on **2026-12-16**:

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npm run typecheck` | clean |
| `npm test` | 43 tests in 2 files, all passing |
| `NEXT_PUBLIC_BASE_PATH=/Portafolio NEXT_PUBLIC_SITE_URL=https://artur282.github.io npm run build` | static export succeeds |
| Static export | only root `/` plus `404`, `icon.svg`, `robots.txt` and `sitemap.xml`; legacy localized/demo/prototype routes are absent |
| Browser check | desktop and mobile: scroll, system map, React Flow steps, Driver.js tour, MDX dialog, Rive scenario switch, demo tabs, language switch, reduced-motion fallback |

## Deployment

GitHub Pages workflow: `.github/workflows/portfolio-web-pages.yml`.

- URL: **https://artur282.github.io/Portafolio/**
- Runs `npm ci`, lint, typecheck, tests and build with `NEXT_PUBLIC_BASE_PATH=/Portafolio` and `NEXT_PUBLIC_SITE_URL=https://artur282.github.io`.
- Adds `out/.nojekyll` and deploys `portfolio-web/out` with `actions/deploy-pages`.

## Limitations

- Fin is Phase 1 (v0.1.4), Aurea Studio v1.12.0, Áurea v1.5.5 and OxideZap v0.1.8; each repository documents its own limitations.
- The blog has two planned posts for January 2027; only the interactive Fin note is currently available.
- English and German CV PDFs are pending; the Spanish public CV is available.
- No backend, live product or account is connected to the page.
