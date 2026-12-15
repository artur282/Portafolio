# Portfolio 2027 — plan and current state

> **Status (2026-12-15): four shipped projects.** Fin **v0.1.4**; Aurea Studio **v1.12.0**; Áurea **v1.5.5**; OxideZap **v0.1.8**. Every number below is measured in a project README or evidence file.
> Working plan with specs, tasks and the evidence log: [`odd/tasks/portfolio-v3.md`](./odd/tasks/portfolio-v3.md).

**Goal:** a portfolio of four real products that solve concrete problems across backend, desktop and mobile, each with tests, CI, releases and honest limitations.
**Budget:** 0 € — local models, local emulators and free tiers only.
**Rule:** a number is published only when it is measured.

**Detailed plans:**
- [Shared platform: AI providers, MCP, CLI and conventions](./docs/plans/00-shared-platform.md)
- [Fin](./docs/plans/02-fin.md)
- [Aurea Studio](./docs/plans/03-aurea-studio.md)
- [Implementation roadmap](./docs/plans/04-roadmap.md)

---

## 1. The four projects

| # | Project | Platforms | Real problem | Core stack | Release |
|---|---|---|---|---|---|
| **A** | **Fin** | Web + Tauri desktop + Android + VPS (Docker Compose) + CLI + MCP | Personal finance is fragmented across accounts, transactions, budgets, subscriptions and multi-currency. | Python/FastAPI · PostgreSQL · React/TypeScript · Tauri 2/Rust · Kotlin/Compose · SQLCipher · Docker Compose | **v0.1.4** |
| **B** | **Aurea Studio** | Linux/macOS/Windows desktop + CLI + MCP | Preparing EPUB/PDF audiobooks on a phone is slow; desktop conversion with local voices and sentence marks is faster and private. | Rust · egui/eframe · Piper · FFmpeg · SQLite · optional OCR | **v1.12.0** |
| **C** | **Áurea** | Android | Reading a book without looking at the screen requires offline TTS with exact sentence synchronization. | Kotlin · Jetpack Compose · Room · Media3 · sherpa-onnx · Piper | **v1.5.5** |
| **D** | **OxideZap** | Linux X11/XWayland desktop | WhatsApp Web in a browser tab lacks a native tray, isolated accounts, notifications and lock; Electron is heavy. | Rust · GPUI · WebKitGTK · Flatpak · AppImage | **v0.1.8** |

## 2. What each product does today

### 2.1 Fin — the ecosystem

```
Android (Kotlin/Compose, SQLCipher Room) ────┐
Tauri desktop (Rust/SQLCipher, sync engine) ─┼── HTTPS ── FastAPI ── PostgreSQL 16
Web PWA (React/TypeScript) ──────────────────┘             │
                                                          ├── change log (sync)
                                                          ├── AI gateway (optional)
                                                          ├── MCP stdio proxy (fin mcp)
                                                          └── Caddy + Docker Compose on a VPS
```

- **Sync model:** server-authoritative change log. Clients keep an outbox; `POST /sync/push` is idempotent by `mutation_id`; `GET /sync/pull?since=<seq>` returns a monotonic cursor; stale `base_version` returns a visible conflict. Not CRDT: finance needs auditability and deterministic resolution.
- **Surfaces:** FastAPI + PostgreSQL API (42 OpenAPI paths), React web PWA, Tauri 2 desktop, Kotlin/Compose Android with local SQLCipher ledger, Typer CLI and MCP stdio proxy; Docker Compose deployment with Caddy and backups.
- **Features:** accounts, hierarchical categories, transactions with integer minor units, subscriptions, budgets, goals, monthly reports, cashflow forecast, manual FX rates, CSV/PDF imports with optional OCR, receipt OCR, optional multi-provider AI gateway with encrypted keys and cost caps, local encrypted backups.
- **Evidence:** 818 automated tests across API/CLI/web/Android/desktop (measured 2026-12-14/15), CI with seven jobs, signed AppImage + APK + Python wheel releases; v0.1.4 tested with signature and checksum verification. Phase 1: no bank connections, physical-device Android verification pending.

### 2.2 Aurea Studio — Rust desktop audiobook workshop

```
egui/eframe UI ── CLI (clap) ── MCP (rmcp)
          └──────── core services ── SQLite
                                   ├── EPUB/PDF import (+ optional OCR)
                                   ├── Piper synthesis + FFmpeg Ogg/Opus
                                   ├── sentence marks + incremental cache
                                   └── bundle / M4B / MP3 export for Áurea
```

- **Pipeline:** Rust workspace with `aurea-core`, `aurea-import`, `aurea-store`, `aurea-tts`, `aurea-voices`, `aurea-pipeline`, `aurea-mcp` and `aurea-ui`; CLI, desktop UI and MCP server share the same service layer.
- **Features:** EPUB and PDF import, scanned-PDF OCR (optional Poppler + Tesseract), local Piper voices with in-app downloads, resumable and batch conversion, chapter editor, multi-voice casting, pronunciation dictionary, chapter reorder/merge/split, waveform preview, background audio ducking, bundle/M4B/MP3/Ogg-Opus export and Android sidecars.
- **Decision:** GPUI was rejected after the G4 probe (ADR 0004); the shipped shell is egui/eframe.
- **Evidence:** 148 tests including visual snapshots; Linux, macOS and Windows builds; v1.12.0 release with Debian, AppImage and tarball artifacts.

### 2.3 Áurea — offline Android audiobooks

- **Stack:** Kotlin + Jetpack Compose + Room + Media3 + WorkManager + sherpa-onnx VITS/Piper int8 voices.
- **Features:** SAF import of EPUB/PDF or folders, Aurea Studio ZIP bundle import, Y-coordinate PDF cleanup, 7 downloadable Spanish voices with SHA-256 verification, pronunciation dictionary, library with series/collections/stats, per-sentence read-along, sleep timer, 0.5×–3× speed, M4B export with chapters/cover, 100% offline conversion and playback (network only for the manual voice catalog).
- **Evidence:** 947 JVM tests (1 skipped corpus test) and measured **15.97 MB/h** Ogg/Opus output; v1.5.5 release.

### 2.4 OxideZap — native WhatsApp Web client for Linux

- **Stack:** Rust + GPUI native shell around WebKitGTK; no Electron, bundled Chromium or Node.js runtime.
- **Features:** multiple isolated accounts (own WebKit data store per account), system tray, native notifications, app lock, global show/hide shortcut, per-account theme/zoom, low-memory mode, battery saver, proxy settings, sound stickers, release checks and optional SHA-256-verified auto-update; Flatpak and AppImage packaging.
- **Limitations:** early-stage Linux X11/XWayland only; requires WebKitGTK >= 2.46.1 and a Vulkan-capable GPU; v0.1.8 release.

## 3. Shared platform

### 3.1 AI providers — optional and bring-your-own-key

- One provider registry pattern: OpenAI-compatible endpoints (OpenAI, OpenRouter, Groq, DeepSeek, Mistral, Together, OpenCode, Ollama, LM Studio), plus native Anthropic and Gemini adapters.
- **Fin:** API owns an encrypted vault (AES-256-GCM under `FIN_MASTER_KEY`); clients call the AI gateway; cost caps and usage ledger.
- **Aurea Studio:** local registry and OS keyring; TTS and conversion never call a model.
- **Degradation:** no key or provider failure means AI features are unavailable; deterministic features still work.
- **Security:** no keys in git, logs or config; redaction; mock provider for CI; optional live smoke tests gated by env vars.

### 3.2 MCP and CLI

- **Fin:** MCP stdio proxy `fin mcp`; read-only tools by default, write tools gated.
- **Aurea Studio:** local `rmcp` server; tools for books, voices, conversion status and export; read-only default.
- **CLI flags:** `--json`, `--no-ai`, `--provider`, `--model`, `--db`, `--config`; exit codes documented in each repo.

## 4. Market evidence

The decision came from **300 live postings** (LinkedIn 100, InfoJobs 100, Indeed 100; Spain, 2026-12-08):

- **Python is the volume market:** 146/300 postings mention it (48.7%); Testing 173, CI/CD 104, AWS 96, Docker 78, LLM 71, TypeScript 85, React 82, RAG 42, FastAPI 31, PostgreSQL 43.
- **Rust is a differentiator, not the volume:** 31/300 (10.3%); the remote/DACH market values systems work. OxideZap and Aurea Studio prove Rust beyond CRUD APIs.
- **React/TypeScript is strong enough** to justify the web/desktop UIs (82/85 mentions).
- **Kotlin/Android is covered twice:** Áurea and Fin's Android client.
- **AI providers + MCP + CLI + sync** show architecture, security and product thinking beyond "one more API".

## 5. Portfolio surfaces

- **Hub:** this `README.md` and `PLAN.md`; links only to public, existing repositories; status is shipped/plan/implementation, never "production-grade" before evidence.
- **Terminal site (`portfolio-web/`):** Next.js 16 static export deployed to GitHub Pages at [artur282.github.io/Portafolio](https://artur282.github.io/Portafolio/). Trilingual EN/ES/DE, real command parser and routes, four project cards with measured metrics and release links, four **interactive demos** at `/<locale>/demos/<project>` (Fin, Aurea Studio, Áurea, OxideZap) simulated in the browser with sample data and a Driver.js guided step-by-step tour covering problem/functionality/stack-justification plus reference captures (no live project deployments or real accounts), updated public CV, contact and honest blog plan. Verification: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` (42 static pages, 36 localized URLs); Pages preview verified under `/Portafolio/`.
- **Profile README and LinkedIn:** update with the four projects and measured evidence before the January application wave; no invented metrics.
- **CV:** public-safe Spanish PDF in `portfolio-web/public/cv/Luis_Cruz_CV_ES.pdf`; private one-page variants for Backend & AI and Rust & Systems live in the personal workspace and are shared on request.

## 6. Definition of done

- CI green; tests cover the shipped behavior.
- One-command local demo with seeded data where applicable; no empty screen.
- README first screen: what it is, demo path, measured metrics, review path, limitations.
- ADRs and Spanish learning docs where applicable.
- Zero paid services; no secrets; `.env.example` only.
- Every public link resolves; no old Caliber/Continuum links remain.
- Fin sync proof with two clients; Aurea Studio output plays in Áurea; OxideZap builds and publishes Flatpak/AppImage releases.

## 7. Limitations (honest)

- The 300-posting sample is directional, not a census.
- Fin is Phase 1 and self-hosted by design; no bank APIs, no hosted demo, Android physical-device verification pending.
- Aurea Studio uses egui/eframe (GPUI rejected after probe); unsigned macOS DMG, test-signed Windows installer, system FFmpeg dependency.
- Áurea is a personal offline tool, not a store-distributed app; no online book search.
- OxideZap is early-stage Linux-only (X11/XWayland), with WebKitGTK and Vulkan requirements.
- No sync for Aurea Studio in v1; no cloud TTS; no cloud account required for either audiobook app.