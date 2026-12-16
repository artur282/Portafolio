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
| `npm test` | Vitest (48 tests in 2 files) |

## What is on the page

- **Hero / system map:** editorial introduction with a guided Driver.js tour, CV downloads in ES/EN/DE and an interactive system map whose connections draw and pulse; clicking a module scrolls to its section.
- **Profile:** working principles, focus, an evidence-oriented quote and a professional sheet with status, email, languages, links and all three CV PDFs.
- **Projects:** a complete flagship Fin case study (problem, constraints, alternatives, decision, outcome, what I would change, reproducible proof with documented commands and public links) followed by four case studies (Fin, Aurea Studio, Áurea and OxideZap) with release media in consistent 16:10 expandable frames, verified metrics, repository/release links, clone command and an interactive React Flow architecture explorer with standardized dimensions (470px desktop / 640px mobile) and three guided steps per project.
- **Media lightbox:** every project and demo image opens in an accessible native dialog with caption, Escape/backdrop close and scroll lock.
- **Demos:** keyboard-accessible tabbed gallery with release captures/video and product decisions for each project; no separate demo routes or mocks are shipped.
- **Stack:** interactive lab with a dedicated animated scene for every technology (47 unique technologies across 8 categories), centered on official logo artwork from SVG Logos, Devicon, Simple Icons and source repositories, with per-technology accent colors, motion and contextual motifs; selecting a chip swaps to its logo scene and restarts the animation.
- **Experience / Notes / Contact:** editorial timeline with per-role impact/stack and a verifiable-evidence strip sourced from public READMEs/releases; a browsable notes library with tag filters, dates, direct #note-* links, link-copy, RSS and a Cmd/Ctrl+K command palette; and a dark contact panel.
- **Languages:** the page contains its own ES/EN/DE copy switcher; it does not generate localized routes.

## Structure

```
app/
  fonts/                self-hosted Fraunces, Space Grotesk and IBM Plex Mono (next/font/local)
  rss.xml/route.ts      static RSS feed for the interactive notes
  page.tsx              single-page technical dossier at /
  layout.tsx            metadata + global and dossier styles
  globals.css           minimal base styles
  prototipo-v2.css      scoped .p2-* dossier design system
  not-found.tsx         404 pointing back to /
  robots.ts · sitemap.ts
components/prototipo-v2/ Motion shell, system map, flagship case, React Flow explorer, Driver.js tour,
                         ImageLightbox, StackLab + TechScenes (logo-based scene per technology) + techLogosData,
                         CommandPalette (Cmd/Ctrl+K), Rive panel, MDX reader with filters/deep links, sync/search/pipeline labs,
                         demo bench, sections, icons
content/
  flagship.ts            localized flagship Fin case study (problem, options, outcome, proof)
  site/{es,en,de}.ts     localized profile, projects, media, skills, experience, evidence, notes
  shared.ts              shared facts (links, stacks, CV ES/EN/DE, skill items)
  prototipo-v2/{fin-sync,fin-hybrid-search,aurea-audiobooks}-{es,en,de}.mdx
  types.ts               typed content contract
lib/
  paths.ts               basePath/publicPath helper
  prototipo-v2-copy.ts   dossier UI copy in ES/EN/DE
  prototipo-v2-interactions.ts  architecture, tour, Rive and sync-lab copy
public/
  cv/                    downloadable public CV PDFs (ES, EN, DE)
  tech-logos/            PNG logo assets (eframe, RAGAS, cargo) and attribution NOTICE
cv/                      HTML sources for the three public CV PDFs
  demos/                 release screenshots, videos and logos used by case studies and demo bench
  rive/                  local Rive runtime, stocks.riv and license notices
tests/
  prototipo-v2.test.ts   copy parity, personal-data guard, interaction structure, 3 MDX notes
  content.test.ts        link, media, metric, CV and post integrity across ES/EN/DE
```

## Content rules

- **No invented metrics.** `Metric.value` is `string | null`; `null` renders as pending, never as a number.
- **Professional-only copy:** the v2 copy test blocks personal relocation/location terms and profile details; no profile photo is shipped.
- **No broken links or media.** `tests/content.test.ts` validates external links, existing demo media and CV files across all three languages.
- **No placeholder articles.** Three completed interactive MDX notes are available for `fin-sync`, `fin-hybrid-search` and `aurea-audiobooks`; planned posts carry no `href`.
- **Public CVs available in ES/EN/DE.** The three PDFs live under `public/cv/` and are tested for existence and local links.
- **No separate demo pages.** Project links point to repositories, releases and the media gallery on the same page.

## Verification

Measured on **2026-12-16**:

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npm run typecheck` | clean |
| `npm test` | 48 tests in 2 files, all passing |
| `NEXT_PUBLIC_BASE_PATH=/Portafolio NEXT_PUBLIC_SITE_URL=https://artur282.github.io npm run build` | static export succeeds |
| Static export | only root `/` plus `404`, `icon.svg`, `robots.txt` and `sitemap.xml`; legacy localized/demo/prototype routes are absent |
| Browser check | desktop and mobile: scroll, flagship case and note deep links, evidence strip, note tag filters, Cmd/Ctrl+K palette (search, launch note/project), standardized React Flow dimensions, logo Stack scenes, Driver.js tour, image lightbox, MDX labs, RSS and CV PDFs; zero console errors and no horizontal overflow |

## Deployment

GitHub Pages workflow: `.github/workflows/portfolio-web-pages.yml`.

- URL: **https://artur282.github.io/Portafolio/**
- Runs `npm ci`, lint, typecheck, tests and build with `NEXT_PUBLIC_BASE_PATH=/Portafolio` and `NEXT_PUBLIC_SITE_URL=https://artur282.github.io`.
- Adds `out/.nojekyll` and deploys `portfolio-web/out` with `actions/deploy-pages`.

## Limitations

- Fin is Phase 1 (v0.1.4), Aurea Studio v1.12.0, Áurea v1.5.5 and OxideZap v0.1.8; each repository documents its own limitations.
- The Notes section now has three interactive notes; any future planned post appears only after its content is finished.
- Public CVs are available in Spanish, English and German.
- No backend, live product or account is connected to the page.
