# Portfolio site — interactive terminal

Personal site of **Luis Cruz**, built as a terminal you can actually use: real commands, real localized routes and rich sections rendered inside the terminal window.

**Status:** content revision 4 (2026-12-15). Four shipped projects — Fin v0.1.4, Aurea Studio v1.12.0, Áurea v1.5.5 and OxideZap v0.1.8 — with measured metrics, release links, concise project demos and an updated public CV. The static export deploys to GitHub Pages at **https://artur282.github.io/Portafolio/**.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4, design tokens from `docs/DESIGN.md`
- **Motion for React** (`motion`, the successor of Framer Motion) for the typewriter, expandable skill panels, project-card hover and copy feedback. Terminal output and route changes stay instant, like a real shell.
- Trilingual routing: English (`/en`), Spanish (`/es`) and German (`/de`)
- Vitest for the pure logic (parser, registry, commands, i18n parity, content integrity)
- Vercel (free tier) for deployment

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
| `npm test` | Vitest (88 assertions) |

## Structure

```
app/
  [locale]/             localized routes: /en · /es · /de and their eight sections
  icon.svg              favicon
  sitemap.ts            every locale × section, with language alternates
components/
  shell/                AppShell, identity sidebar, LocaleLang
  terminal/             TerminalWindow: chrome, nav, language switcher, output, prompt, history, Tab
  sections/             one rich component per section + Typewriter + SkillGrid
  ui/                   CopyButton
content/
  shared.ts             facts shared by all locales (links, stacks, CV, skill items)
  site/{en,es,de}.ts    translated profile, projects, skills, experience, posts, UI copy
  terminal/{en,es,de}.ts translated command help, errors and file contents
  types.ts              the typed contract for every locale
lib/                    pure logic: i18n routing, metadata, section registry, parser, commands
tests/                  parser, registry, commands, completion, i18n parity, content integrity
docs/                   PLAN · STANDARDS · DESIGN · decisions/ · learning/ · odd/
public/cv/              downloadable public CV (ES)
public/demos/           project screenshots, videos and logos used by /demos
```

## How it works

1. Every section is defined once in `lib/sections.ts` as `{ id, command, path, title }`.
2. The App Router serves a real route per section **per locale** (`/es/projects`, `/de/contact`, …), so each page is linkable, indexable and has localized metadata and `hreflang` alternates.
3. `components/terminal/TerminalWindow.tsx` is the persistent client shell: it renders navigation from the registry, keeps history/output, maps `cd <section>` to the localized route and switches language without losing the current section.
4. The pure command runner (`lib/terminal.ts`) returns output lines, a navigation or a clear — no React. The tests exercise it in all three languages.
5. `content/site/*` is the only source of section copy; `content/shared.ts` holds the facts that never change between languages (links, stacks, CV files, skill items). `tests/i18n.test.ts` enforces structural parity.
6. `Motion` drives the typewriter, skill panels, card hover and copy feedback. Terminal output and `cd` navigation are deliberately instant, like a real shell; `useReducedMotion` disables non-essential movement.

Commands: `help`, `ls`, `cd <section>`, `cat <file>`, `whoami`, `pwd`, `date`, `cal`, `echo`, `history`, `man`, `neofetch`, `cowsay`, `ai`, `blog`, `clear`, `sudo`, `exit`. Tab autocompletes; ↑ ↓ walk the history.

## Languages

- **English** is the default (`/` redirects to `/en`).
- **Spanish** and **German** are complete translations, not partial fallbacks: navigation, section copy, experience bullets, project descriptions, metadata, terminal help and errors.
- Terminal **command names stay in English** (`cd`, `cat`, `neofetch`), as in a real shell; descriptions and output are translated.
- The language switcher keeps the current section (`/en/projects` → `/de/projects`).
- `sitemap.xml` lists all 24 localized URLs with `alternates.languages`.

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
| `npm test` | 88 assertions in 6 files, all passing |
| `npm run build` | 24 localized routes + 404, all static (SSG) |
| Static export | `out/` contains the localized site, demos, CV and `.nojekyll`; `/Portafolio` base path prefixes assets, links, media and CV |
| Built output | `/en/projects`, `/es/projects` and `/de/projects` render Fin, Aurea Studio, Áurea and OxideZap; `/en/demos`, `/es/demos` and `/de/demos` render the four demos; no Caliber/Continuum links remain |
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

1. `content/site/en.ts` + `content/site/es.ts` + `content/site/de.ts` — the same facts, three languages.
2. `lib/terminal.ts` — the command runner, including the localized help/errors and the honest `ai` stub.
3. `components/terminal/TerminalWindow.tsx` — history, Tab, language switching and the persistent prompt.
4. `app/[locale]/` — seven real routes per language.
5. `tests/i18n.test.ts` + `tests/content.test.ts` — the invariants that keep translations and evidence honest.

## Limitations

- Fin is Phase 1 (v0.1.4), Aurea Studio is at M1–M8 (v1.12.0), Áurea is at v1.5.5 and OxideZap at v0.1.8; each project README documents its own limitations.
- The blog has two planned posts for January 2027; there are no placeholder articles.
- No English or German CV PDF yet; the Spanish public CV is available and the other two are marked pending.
- Four projects are shown in full; there is no artificial pagination.
- The online demos are static showcase pages, not live deployments of the products: Fin, Aurea Studio and Áurea use shipped videos/screenshots, and OxideZap uses an honest interactive UI walkthrough because it is a desktop app.
- The `ai` command is a stub because no AI backend or API key is part of this project.
- `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000` in local builds; the Pages workflow sets the production origin and `/Portafolio` base path.

## Docs

- `docs/PLAN.md` — task-by-task plan (Epics 0–7)
- `docs/STANDARDS.md` — definition of done
- `docs/DESIGN.md` — tokens and components
- `docs/decisions/` — ADRs
- `docs/learning/` — learning notes (Spanish)
