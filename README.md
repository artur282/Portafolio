# Luis Cruz — Backend & AI Engineering Portfolio

Four shipped projects with tagged releases, tests and honest limitations.
This repository is the hub: market evidence, shared engineering rules, product plans and the interactive technical-dossier portfolio site.

> **Status (2026-12-15):** four public repositories are shipped and tagged:
> [**Fin**](https://github.com/artur282/fin) **v0.1.4** ·
> [**Aurea Studio**](https://github.com/artur282/aurea-studio) **v1.12.0** ·
> [**Áurea**](https://github.com/artur282/aurea) **v1.5.5** ·
> [**OxideZap**](https://github.com/artur282/oxidezap) **v0.1.8**.
> Every number in this hub comes from a project README or measured evidence file.
> **Online portfolio:** [artur282.github.io/Portafolio](https://artur282.github.io/Portafolio/) — single-page technical dossier with a Driver.js guided tour, React Flow architecture explorers, expandable release media, an interactive Stack lab and three interactive MDX notes in ES/EN/DE.

---

## The four shipped projects

| Project | Platforms | Real problem | Core stack | Latest release |
|---|---|---|---|---|
| **[Fin](https://github.com/artur282/fin)** | Web PWA + Tauri 2 desktop + Android + VPS (Docker Compose) + CLI + MCP | Personal finance is fragmented across accounts, transactions, budgets, subscriptions and multi-currency. Fin is a self-hosted workspace with its own server-authoritative sync. | Python/FastAPI · PostgreSQL 16 · React/TypeScript · Tauri 2/Rust · Kotlin/Compose · SQLCipher · Docker Compose | **v0.1.4** |
| **[Aurea Studio](https://github.com/artur282/aurea-studio)** | Linux, macOS and Windows desktop + CLI + MCP | Preparing EPUB/PDF audiobooks on a phone is slow; Aurea Studio prepares them on the desktop with local Piper voices and exports a bundle plus sentence marks for Áurea. | Rust · egui/eframe · Piper · FFmpeg · SQLite · optional OCR (Poppler + Tesseract) | **v1.12.0** |
| **[Áurea](https://github.com/artur282/aurea)** | Android | Turns EPUB and PDF into 100% offline audiobooks on the device, with a full library and per-sentence read-along. | Kotlin · Jetpack Compose · Room · Media3 · sherpa-onnx · Piper voices | **v1.5.5** |
| **[OxideZap](https://github.com/artur282/oxidezap)** | Linux (X11/XWayland) desktop | Gives WhatsApp Web a native desktop shell without Electron: isolated accounts, tray, notifications, lock and signed updates. | Rust · GPUI · WebKitGTK · Flatpak · AppImage | **v0.1.8** |

### What is real today

- **Fin** — API, web client, Tauri 2 desktop, Kotlin/Compose Android client with SQLCipher local ledger, CLI and MCP stdio proxy; auth, accounts, categories, transactions, server-authoritative sync with outbox/conflicts, subscriptions, budgets, goals, reports, forecast with manual FX, CSV/PDF imports and optional multi-provider AI with encrypted keys. Measured evidence: 818 automated tests across the API, CLI, web, Android JVM and desktop suites; 42 OpenAPI paths; CI with seven jobs; signed AppImage and APK releases. Phase 1 limitations and pending physical-device verification are documented in the repo.
- **Aurea Studio** — EPUB and text-PDF import, optional scanned-PDF OCR, Piper/FFmpeg pipeline, SQLite library, resumable conversion, batch conversion, chapter editor, multi-voice casting, pronunciation dictionary, M4B/MP3/Ogg-Opus export and Android bundle export; egui/eframe desktop shell, CLI and MCP server share one pipeline. Measured evidence: 148 tests; Linux, macOS and Windows builds; latest release v1.12.0. GPUI was rejected after the G4 probe (ADR 0004).
- **Áurea** — Kotlin + Jetpack Compose Android app with SAF import, Aurea Studio bundle import, on-device Spanish Piper/sherpa-onnx voices, per-sentence read-along, Room library, sleep controls, M4B export and download checksum verification. Measured evidence: 947 JVM tests and **15.97 MB/h** Ogg/Opus output at 24 kbps mono 48 kHz; latest release v1.5.5.
- **OxideZap** — Rust + GPUI native chrome around WebKitGTK with isolated multi-account stores, tray, native notifications, app lock, global shortcut, proxy support, signed auto-update and Flatpak/AppImage packages. Latest release v0.1.8; early-stage Linux X11/XWayland only, with limitations documented in the README.

## Shared engineering rules

Both the new products and the supporting apps follow the same contract:

1. **AI is optional.** The deterministic core works without an API key; AI features fail clearly when unavailable.
2. **Bring your own key.** Multi-provider registries cover OpenAI-compatible endpoints, Anthropic and Gemini; keys live in the OS keyring or an encrypted vault, never in git or logs.
3. **MCP server where it fits.** Fin exposes its domain through `fin mcp`; Aurea Studio has a local `rmcp` server; read-only tools are the default.
4. **CLI where it fits.** The CLI calls the same service layer as the API/UI; `--json`, `--no-ai`, `--provider` and `--model` are first-class.
5. **Evidence before adjectives.** CI from the first commit, tests against real services where applicable, ADRs in `docs/decisions/` and measured numbers only.

## Detailed plans

- [Shared platform: AI providers, MCP, CLI and conventions](./docs/plans/00-shared-platform.md)
- [Fin — product plan](./docs/plans/02-fin.md)
- [Aurea Studio — product plan](./docs/plans/03-aurea-studio.md)
- [Implementation roadmap](./docs/plans/04-roadmap.md)
- [Active feature document and evidence log](./odd/tasks/portfolio-v3.md)

## Why these projects

The portfolio was shaped by **300 live postings** (LinkedIn 100, InfoJobs 100, Indeed 100; Spain, 2026-12-08):

- **Python is the volume market:** 146/300 postings mention it (48.7%); Testing 173, CI/CD 104, AWS 96, Docker 78, LLM 71, TypeScript 85, React 82, RAG 42, FastAPI 31, PostgreSQL 43.
- **Rust is a differentiator, not the volume:** 31/300 (10.3%); desktop systems work shows depth beyond CRUD APIs. OxideZap and Aurea Studio are the Rust proof.
- **React/TypeScript is strong enough** to justify the web and desktop UIs (82/85 mentions).
- **Kotlin/Android is covered twice:** Áurea is the offline audiobook reader and Fin's Android client extends it to a second product.
- **AI providers + MCP + CLI + sync** show architecture, security and product thinking beyond "one more API".

## Status

| Deliverable | State | Evidence |
|---|---|---|
| Fin | Shipped, Phase 1 · **v0.1.4** | [`artur282/fin`](https://github.com/artur282/fin) — 818 tests, 7 CI jobs |
| Aurea Studio | Shipped, M1–M8 · **v1.12.0** | [`artur282/aurea-studio`](https://github.com/artur282/aurea-studio) — 148 tests, 3 OS |
| Áurea | Shipped · **v1.5.5** | [`artur282/aurea`](https://github.com/artur282/aurea) — 947 tests, 15.97 MB/h |
| OxideZap | Shipped · **v0.1.8** | [`artur282/oxidezap`](https://github.com/artur282/oxidezap) — Flatpak/AppImage |
| Technical dossier site | Live on GitHub Pages | [`artur282.github.io/Portafolio`](https://artur282.github.io/Portafolio/) · [`portfolio-web/`](./portfolio-web) · Next.js 16 · ES/EN/DE · Driver.js tour, React Flow architecture, Rive + MDX |
| Public CVs | ES · EN · DE | [`portfolio-web/public/cv/`](./portfolio-web/public/cv/) |
| This hub | Updated | README, PLAN, plans and evidence |

## How to review (5 minutes)

1. Read [`PLAN.md`](./PLAN.md) — the four projects, their architecture and current state.
2. Open one product README and its latest release: Fin (sync and local-first), Aurea Studio (Rust desktop pipeline), Áurea (offline Android TTS) or OxideZap (GPUI + WebKitGTK).
3. Check the status table above. A plan is not a product; the status says exactly what exists.
4. Open the [online portfolio](https://artur282.github.io/Portafolio/) for a single-page interactive dossier with a Driver.js guided tour, React Flow architecture explorers per project, expandable release media, an interactive Stack lab and three interactive MDX notes; the source is in [`portfolio-web/`](./portfolio-web).

## Limitations

- **Fin** is Phase 1: bank APIs are out of scope, PDF layouts vary, Android physical-device verification and a signed release flow remain documented limitations, and there is no hosted demo.
- **Aurea Studio** uses egui/eframe rather than the originally planned GPUI (ADR 0004); the macOS DMG is unsigned, the Windows installer uses a test certificate, and FFmpeg is a system dependency.
- **Áurea** is a personal tool and is not published on stores; there is no online book search, and conversion/playback are offline by design.
- **OxideZap** is early-stage software, Linux X11/XWayland only, and requires WebKitGTK >= 2.46.1.
- **The market study is directional.** The 300-posting sample is not a census; LinkedIn has no "other" family, InfoJobs has no Rust, 5 InfoJobs descriptions failed and seniority is skewed to senior.
- **Zero budget.** No paid cloud, API or service is required to build or run the projects.

## License

MIT — see [LICENSE](./LICENSE).