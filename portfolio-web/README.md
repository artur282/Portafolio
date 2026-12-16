# Portfolio site — interactive terminal

Personal site of **Luis Cruz**, built as a terminal you can actually use: real commands, real localized routes and rich sections rendered inside the terminal window.

**Status:** content revision 5 (2026-12-15). Four shipped projects — Fin v0.1.4, Aurea Studio v1.12.0, Áurea v1.5.5 and OxideZap v0.1.8 — with measured metrics, release links, interactive step-by-step project demos with Driver.js guided tours and an updated public CV. The static export deploys to GitHub Pages at **https://artur282.github.io/Portafolio/**.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4, design tokens from `docs/DESIGN.md`
- **Motion for React** (`motion`, the successor of Framer Motion) for the typewriter, expandable skill panels, project-card hover and copy feedback. Terminal output and route changes stay instant, like a real shell.
- Trilingual routing: English (`/en`), Spanish (`/es`) and German (`/de`)
- `driver.js` for the guided, step-by-step tours inside each interactive demo and the v2 prototype
- `@xyflow/react`, `@rive-app/react-canvas` and `@next/mdx` for the interactive v2 prototype (architecture diagrams, Rive visualization and MDX note)
- Vitest for the pure logic (parser, registry, commands, i18n parity, content integrity, demo tour parity)
- GitHub Pages (static export) for deployment

See `docs/decisions/0004-adopt-motion-for-react.md`. ADR 0002 (CSS motion) is kept as history and marked superseded.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 → redirects to /en
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest (114 assertions) |

### Redesign prototype (`/prototipo`)

A local, non-production prototype explores a retro-OS redesign inspired by the desktop/CRT aesthetic of `eddy-naboulet.dev`. It reuses the existing `content/` data layer in ES/EN/DE, keeps every section (projects, demos, about, stack, experience, blog, contact and CV), and deliberately omits the profile photo. The current site at `/[locale]` is unchanged.

```bash
npm run dev
# open http://localhost:3000/prototipo/
```

The first prototype lives at `/prototipo`. It includes a staged boot screen, desktop shortcuts, OS-style windows with hash routes (`#projects/fin`, `#demos/aurea-studio`, …), keyboard shortcuts `1`–`7`, `ESC`, a command-style contact window, an optional CRT effect (off by default) and three palettes. It recreates the reference motion with a canvas particle field on the home desktop, particle-assembled profile title and pointer repulsion, character/line reveals on scroll, an orbiting 3D project carousel, an animated git-log career timeline and window/contact entrance transitions; reduced-motion falls back to static layouts. It is marked `noindex` and not linked from the production pages.

The second iteration lives at `/prototipo-v2` and deliberately departs from the retro-OS reference with its own concept: a **technical dossier / living architecture**. It uses a light paper/ink/cobalt/coral palette, Fraunces + Space Grotesk + IBM Plex Mono, a custom geometric LC mark and line icons, and no boot screen, CRT effect, pixel fonts, terminal chrome or OS windows. The hero is an editorial introduction with a guided Driver.js tour and an interactive system map whose connections draw and pulse; clicking a module scrolls to its section. Projects are case-study spreads with real screenshots, verified metrics and a React Flow architecture explorer for each of the four projects: selectable nodes, live connections, step-by-step explanations and zoom/center controls that never trap page scroll. Demos use a Motion-animated tabbed bench with real release media and keyboard-accessible tabs; the career section is an editorial timeline; contact is a simple dark closing panel. The first MDX technical note opens in an accessible dialog with a Motion sync lab and a lazy-loaded Rive visualization driven by data binding. Motion owns scroll reveals and panel transitions, with a full `prefers-reduced-motion` fallback (including a static Rive summary).

```bash
# second iteration
open http://localhost:3000/prototipo-v2/
```

## Structure

```
app/
  [locale]/             localized routes: /en · /es · /de and their eight sections
  [locale]/demos/[project]/ static interactive demo pages for fin, aurea-studio, aurea, oxidezap
  prototipo/            local redesign prototype v1 route + scoped stylesheet
  prototipo-v2/         local technical-dossier prototype v2 route + fonts and stylesheet (MDX enabled via next.config.ts)
  icon.svg              favicon
  sitemap.ts            every locale × section + every demo detail page, with language alternates
components/
  shell/                AppShell, identity sidebar, LocaleLang
  terminal/             TerminalWindow: chrome, nav, language switcher, output, prompt, history, Tab
  sections/             one rich component per section + InteractiveDemo + Typewriter + SkillGrid
  demos/                client mock apps for Fin, Aurea Studio, Áurea and OxideZap
  ui/                   CopyButton
  prototipo/            client prototype v1 shell, window sections and pixel icons
  prototipo-v2/         client prototype v2 shell, system map, React Flow explorer, Driver.js tour, Rive panel, MDX reader, sync lab, demo bench, sections and line icons
content/
  demo-experience/{en,es,de}.ts localized mock UI labels + Driver.js tour steps/actions
  prototipo-v2/note-{es,en,de}.mdx localized interactive MDX technical notes
  shared.ts             facts shared by all locales (links, stacks, CV, skill items)
  site/{en,es,de}.ts    translated profile, projects, skills, experience, posts, UI copy
  terminal/{en,es,de}.ts translated command help, errors and file contents
  types.ts              the typed contract for every locale
lib/                    pure logic: i18n routing, metadata, section registry, parser, commands, prototype v1/v2 routing + copy
tests/                  parser, registry, commands, completion, i18n parity, content integrity, prototype routing/copy
docs/                   PLAN · STANDARDS · DESIGN · decisions/ · learning/ · odd/
public/cv/              downloadable public CV (ES)
public/demos/           project screenshots, videos and logos used as reference captures
public/prototipo-v2/rive/ local Rive runtime, stocks.riv (MIT, attributed) and license notices
```

## How it works

1. Every section is defined once in `lib/sections.ts` as `{ id, command, path, title }`.
2. The App Router serves a real route per section **per locale** (`/es/projects`, `/de/contact`, …), so each page is linkable, indexable and has localized metadata and `hreflang` alternates.
3. `components/terminal/TerminalWindow.tsx` is the persistent client shell: it renders navigation from the registry, keeps history/output, maps `cd <section>` to the localized route and switches language without losing the current section.
4. The pure command runner (`lib/terminal.ts`) returns output lines, a navigation or a clear — no React. The tests exercise it in all three languages.
5. `content/site/*` is the only source of section copy; `content/shared.ts` holds the facts that never change between languages (links, stacks, CV files, skill items). `tests/i18n.test.ts` enforces structural parity.
6. `Motion` drives the typewriter, skill panels, card hover and copy feedback. Terminal output and `cd` navigation are deliberately instant, like a real shell; `useReducedMotion` disables non-essential movement.
7. Each interactive demo at `/<locale>/demos/<project>` renders a browser-only simulation of the shipped app driven by the real feature set and sample data. `InteractiveDemo` owns the Driver.js tour (auto-start, localized step text, progress, restart, reset); tour steps can dispatch UI actions to the mock components so the highlighted panel shows the relevant state. No backend, live product or real account is connected.

Commands: `help`, `ls`, `cd <section>`, `cat <file>`, `whoami`, `pwd`, `date`, `cal`, `echo`, `history`, `man`, `neofetch`, `cowsay`, `ai`, `blog`, `clear`, `sudo`, `exit`. Tab autocompletes; ↑ ↓ walk the history.

## Languages

- **English** is the default (`/` redirects to `/en`).
- **Spanish** and **German** are complete translations, not partial fallbacks: navigation, section copy, experience bullets, project descriptions, metadata, terminal help and errors.
- Terminal **command names stay in English** (`cd`, `cat`, `neofetch`), as in a real shell; descriptions and output are translated.
- The language switcher keeps the current section (`/en/projects` → `/de/projects`).
- `sitemap.xml` lists all 36 localized URLs (8 sections + 4 demo detail pages per locale) with `alternates.languages`.

## Content rules

- **No invented metrics.** `Metric.value` is `string | null`; `null` renders as the localized "pending", never as a number. `tests/content.test.ts` enforces it for every locale.
- **No broken links.** Every link in the data layer is checked by the integrity test, and planned blog posts cannot carry an `href`.
- **CV available in Spanish.** The public PDF at `/cv/Luis_Cruz_CV_ES.pdf` is a public-safe version: no ID, birth date, address, phone or academic annexes. English and German versions are still pending and marked as such.
- **Real photo, intentional quote.** The sidebar uses the owner's portrait and a quote about measured systems over impressive demos; all three locales carry the translated quote.
- **`ai` is an honest stub.** It reports that the assistant is not enabled in this build; there is no fake AI backend and no API key in the repository.

## Verification

Measured on **2026-12-16** against the content revision 5 build:

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npm run typecheck` | clean |
| `npm test` | 114 assertions in 8 files, all passing (adds prototype v1 routing/motion helpers, v2 copy/interaction parity, MDX profile guard and Rive scenario checks) |
| `npm run build` | 44 static pages: 36 localized routes (8 sections + 4 interactive demo detail pages per locale) + `/prototipo` + `/prototipo-v2` + root, 404, icon, robots and sitemap |
| Static export | `out/` contains the localized site, 12 interactive demo pages, CV and `.nojekyll`; `/Portafolio` base path prefixes assets, links, media and CV |
| Built output | `/en/projects`, `/es/projects` and `/de/projects` render Fin, Aurea Studio, Áurea and OxideZap; `/<locale>/demos` lists the four interactive demos; `/<locale>/demos/fin`, `/aurea-studio`, `/aurea` and `/oxidezap` render the Driver.js guided simulations; no Caliber/Continuum links remain |
| Browser check | Local Pages-style preview under `/Portafolio/`: hub cards link to all four interactive demos; Driver.js tour auto-starts with localized progress/buttons; tour actions switch filters, load books, start conversion/import and toggle OxideZap lock/performance states; console errors: 0 |
| Lighthouse (last measured 2026-10-21) | `/en` 97 · `/es/projects` 98 · `/de` 99 performance; accessibility, best practices and SEO 100 on all three |

Lighthouse was not re-run after the content-only revision; its historical measurement is kept above. Re-run it if the deployment target changes.

## Deployment

The site is a static export deployed to **GitHub Pages** by `.github/workflows/portfolio-web-pages.yml`:

- URL: **https://artur282.github.io/Portafolio/**
- Repository settings → Pages → source: **GitHub Actions**.
- The workflow runs `npm ci`, `lint`, `typecheck`, `test` and `build` with:
  - `NEXT_PUBLIC_BASE_PATH=/Portafolio`
  - `NEXT_PUBLIC_SITE_URL=https://artur282.github.io`
- It adds `out/.nojekyll` and deploys `portfolio-web/out` with `actions/deploy-pages`.

To build the Pages artifact locally:

```bash
NEXT_PUBLIC_BASE_PATH=/Portafolio \
NEXT_PUBLIC_SITE_URL=https://artur282.github.io \
npm run build
```

No environment secrets are required.

## Review path

1. `content/site/en.ts` + `content/site/es.ts` + `content/site/de.ts` — the same facts, three languages; `content/demo-experience/*` holds localized demo UI labels and tour steps.
2. `lib/terminal.ts` — the command runner, including the localized help/errors and the honest `ai` stub.
3. `components/terminal/TerminalWindow.tsx` — history, Tab, language switching and the persistent prompt.
4. `components/sections/InteractiveDemo.tsx` + `components/demos/` — Driver.js integration and the four browser-only app simulations.
5. `app/[locale]/` + `app/[locale]/demos/[project]/` — twelve real routes per language (eight sections + four interactive demo details).
6. `tests/i18n.test.ts` + `tests/content.test.ts` — the invariants that keep translations, tour targets/actions and evidence honest.

## Limitations

- Fin is Phase 1 (v0.1.4), Aurea Studio is at M1–M8 (v1.12.0), Áurea is at v1.5.5 and OxideZap at v0.1.8; each project README documents its own limitations.
- The blog has two planned posts for January 2027; there are no placeholder articles.
- No English or German CV PDF yet; the Spanish public CV is available and the other two are marked pending.
- Four projects are shown in full; there is no artificial pagination.
- The online demos are browser-only interactive simulations of the shipped products with sample data and a Driver.js guided tour; no live app, backend or real account is connected. Reference captures come from the published builds (and OxideZap has no screenshots in its repo, so its simulation is the primary walkthrough).
- The `ai` command is a stub because no AI backend or API key is part of this project.
- `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000` in local builds; the Pages workflow sets the production origin and `/Portafolio` base path.

## Docs

- `docs/PLAN.md` — task-by-task plan (Epics 0–7)
- `docs/STANDARDS.md` — definition of done
- `docs/DESIGN.md` — tokens and components
- `docs/decisions/` — ADRs
- `docs/learning/` — learning notes (Spanish)
