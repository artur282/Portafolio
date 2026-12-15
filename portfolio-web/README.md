# Portfolio site — interactive terminal

Personal site of **Luis Cruz**, built as a terminal you can actually use: real commands, real localized routes and rich sections rendered inside the terminal window.

**Status:** content revision 5 (2026-12-15). Four shipped projects — Fin v0.1.4, Aurea Studio v1.12.0, Áurea v1.5.5 and OxideZap v0.1.8 — with measured metrics, release links, interactive step-by-step project demos with Driver.js guided tours and an updated public CV. The static export deploys to GitHub Pages at **https://artur282.github.io/Portafolio/**.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4, design tokens from `docs/DESIGN.md`
- **Motion for React** (`motion`, the successor of Framer Motion) for the typewriter, expandable skill panels, project-card hover and copy feedback. Terminal output and route changes stay instant, like a real shell.
- Trilingual routing: English (`/en`), Spanish (`/es`) and German (`/de`)
- `driver.js` for the guided, step-by-step tours inside each interactive demo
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
| `npm test` | Vitest (92 assertions) |

## Structure

```
app/
  [locale]/             localized routes: /en · /es · /de and their eight sections
  [locale]/demos/[project]/ static interactive demo pages for fin, aurea-studio, aurea, oxidezap
  icon.svg              favicon
  sitemap.ts            every locale × section + every demo detail page, with language alternates
components/
  shell/                AppShell, identity sidebar, LocaleLang
  terminal/             TerminalWindow: chrome, nav, language switcher, output, prompt, history, Tab
  sections/             one rich component per section + InteractiveDemo + Typewriter + SkillGrid
  demos/                client mock apps for Fin, Aurea Studio, Áurea and OxideZap
  ui/                   CopyButton
content/
  demo-experience/{en,es,de}.ts localized mock UI labels + Driver.js tour steps/actions
  shared.ts             facts shared by all locales (links, stacks, CV, skill items)
  site/{en,es,de}.ts    translated profile, projects, skills, experience, posts, UI copy
  terminal/{en,es,de}.ts translated command help, errors and file contents
  types.ts              the typed contract for every locale
lib/                    pure logic: i18n routing, metadata, section registry, parser, commands
tests/                  parser, registry, commands, completion, i18n parity, content integrity
docs/                   PLAN · STANDARDS · DESIGN · decisions/ · learning/ · odd/
public/cv/              downloadable public CV (ES)
public/demos/           project screenshots, videos and logos used as reference captures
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

Measured on **2026-12-15** against the content revision 4 build:

| Check | Result |
|---|---|
| `npm run lint` | clean |
| `npm run typecheck` | clean |
| `npm test` | 92 assertions in 6 files, all passing |
| `npm run build` | 42 static pages: 36 localized routes (8 sections + 4 interactive demo detail pages per locale) + root, 404, icon, robots and sitemap |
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
