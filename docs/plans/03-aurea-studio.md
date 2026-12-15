# Aurea Studio — complete project plan

**Status:** M1–M8 implemented in `artur282/aurea-studio`; latest release v1.12.0 (2026-12-14). The shipped desktop shell is egui/eframe; GPUI was rejected after the G4 probe (ADR 0004). The plan below is the original product design.
**Working name:** Aurea Studio.
**Platform:** pure-Rust desktop app (GPUI) + CLI + MCP server. Linux first, macOS later.
**One-line pitch:** “Prepara tus audiolibros en el escritorio, con voces locales y sin nube, y pásalos a Áurea.”
**Relationship to Áurea:** Aurea Studio is the desktop companion; Áurea is the Android reader. Same output format, different jobs.

---

## 1. Problem and users

### 1.1 Problem

Áurea converts EPUB/PDF into offline audiobooks on the phone. That is great for reading, but the phone is a bad place for long batch work: conversion competes with calls, notifications and battery; real-time TTS can drain **40–50% of battery per hour**; previewing voices, editing sentence marks and managing a library on a small screen is slow. Users need a desktop workshop that prepares books and hands them to the phone.

### 1.2 Users

| User | Context | Job to be done |
|---|---|---|
| **Áurea user** | Has a library on Android; reads on the go. | “Prepare 10 books on my laptop and send them to my phone.” |
| **Student/researcher** | Large PDFs, papers, notes. | “Turn this PDF into a listenable file with usable marks.” |
| **Privacy-sensitive reader** | Refuses cloud TTS. | “Everything local; no account, no upload.” |
| **Power user** | Wants batch/CLI/MCP. | “Convert a folder and script it.” |

### 1.3 Non-users (v1)

- Users who want cloud TTS voices.
- Users who need OCR for scanned PDFs (v1.1).
- Mobile-only users (that is Áurea).
- Users who need multi-device sync (not v1).

---

## 2. Scope

### 2.1 In scope (v1)

- Import EPUB and PDF (text-based).
- Extract chapters and sentences; preview.
- Piper voices; voice list; sample preview; speed/pause.
- Conversion queue with progress, pause/resume/cancel.
- Output Ogg/Opus + JSON sentence marks; cover/metadata.
- Library: books, voices, conversions, devices.
- Export to phone over local network/QR or USB folder.
- CLI and MCP server.
- Optional AI: chapter summaries, text cleanup, voice recommendation.
- Linux first; pure Rust; GPUI.

### 2.2 Out of scope (v1)

- Sync between devices.
- Cloud TTS.
- OCR for scanned PDFs.
- DRM-protected EPUB.
- Windows/macOS packaging (macOS later; Windows after GPUI support).
- Audiobook store or distribution.

---

## 3. Functional requirements

### 3.1 Import

- EPUB: parse container, OPF, spine, chapters, metadata, cover; preserve reading order.
- PDF: extract text per page; detect chapters by font size/outline when possible; fall back to page groups.
- Reject DRM/encrypted files with a clear message.
- Duplicate detection by file hash; “already in library” with open/replace.
- File size limit configurable; progress for large files.

### 3.2 Text processing

- Normalize whitespace, ligatures, hyphenation, quotes and dashes.
- Split into sentences with language-aware rules; protect abbreviations, numbers, URLs and dialogue.
- Chapter boundaries from EPUB spine/PDF outline; manual merge/split.
- Optional AI cleanup for OCR-like artifacts, repeated headers/footers and weird spacing; user reviews before conversion.

### 3.3 Voices

- Piper voices: language, name, quality, size, sample rate.
- Install/remove voices from a local folder; checksum; no network required.
- Preview a sample sentence; speed control; volume.
- Per-book voice selection; default voice per language.

### 3.4 Conversion

- Build a job: book + voice + speed + output folder + options.
- Queue: one active job by default; configurable concurrency (CPU-bound).
- Progress per chapter/sentence; ETA; pause/resume/cancel.
- Resume after cancel/crash: completed chapters are reused; no duplicate output.
- Output: `book.opus` + `book.marks.json` + `cover.jpg` + `metadata.json`.
- Deterministic naming; no overwrite without confirmation.

### 3.5 Marks

JSON schema:

```json
{
  "version": 1,
  "book_id": "uuid",
  "title": "…",
  "author": "…",
  "language": "es",
  "voice": "es_ES-sharvard-medium",
  "duration_ms": 123456,
  "chapters": [
    {
      "index": 0,
      "title": "Capítulo 1",
      "start_ms": 0,
      "end_ms": 60000,
      "sentences": [
        {"start_ms": 0, "end_ms": 2500, "text": "…"}
      ]
    }
  ]
}
```

- Marks are generated from per-sentence audio durations; no estimation when the audio is available.
- The player in Áurea can highlight the current sentence.

### 3.6 Library

- Grid/list of books with cover, title, author, language, duration, status.
- Filters: language, status, voice, date.
- Book detail: chapters, sentences, conversion history, output folder, “open in file manager”.
- Delete book/conversion with confirmation; optional “keep output”.

### 3.7 Export to phone

- Local network: start a small HTTP server with a one-time token/QR; the phone downloads the bundle.
- USB: write to a chosen folder; the user copies it to the phone.
- Bundle: `book.opus`, `book.marks.json`, `cover.jpg`, `metadata.json` in a zip or folder.
- No cloud account; no telemetry.

### 3.8 Settings

- Library folder, output folder, voices folder, temp folder.
- Default voice/language/speed.
- Concurrency, CPU limit, keep temp files.
- AI provider/model/key (optional; OS keyring).
- Theme (light/dark), font size, language (Spanish/English).

---

## 4. Architecture

### 4.1 Context

```
GPUI desktop (Rust) ── core ── SQLite
                         ├── EPUB/PDF extraction
                         ├── Piper TTS
                         ├── FFmpeg encoding
                         ├── job queue
                         ├── AI providers (optional)
                         ├── CLI (clap)
                         └── MCP server (rmcp)
```

### 4.2 Crates

```
aurea-studio/
  crates/
    aurea-core/        # domain, books, chapters, sentences, jobs
    aurea-import/      # EPUB/PDF extraction
    aurea-tts/         # Piper, audio assembly, FFmpeg
    aurea-store/       # SQLite repositories, migrations
    aurea-ai/          # provider registry, keyring, adapters
    aurea-mcp/         # rmcp server + tools
    aurea-cli/         # clap commands
    aurea-ui/          # GPUI views, components, state
  apps/
    aurea-studio/      # binary: ui | convert | mcp | voices | library
```

Rules:

- `aurea-core` has no UI and no I/O beyond traits; it is fully testable.
- `aurea-import`, `aurea-tts`, `aurea-store` implement traits from core.
- `aurea-ui` depends on core + store + tts; it never contains business rules.
- `aurea-cli` and `aurea-mcp` call the same services as the UI.
- The binary dispatches subcommands; `aurea-studio ui` opens GPUI.

### 4.3 GPUI UI

- App shell: sidebar (Library, Convert, Voices, Jobs, Settings), main panel, status bar.
- Views: Library, Book detail, Import, Convert, Queue, Voices, Settings, Export.
- Components: book card, cover, progress bar, voice picker, sentence list, chapter tree, toast, modal, empty state.
- State: `AppState` (entities) + `UiState` (selection, filters, modals); `Entity<T>` + `Context` for updates; background tasks send events to the UI.
- GPUI version pinned; `gpui-component` used only if compatible; otherwise small custom components.
- No blocking work on the UI thread: conversions run in Tokio tasks; progress via channels/events.
- Keyboard shortcuts: open, import, convert, pause/resume, cancel, search, settings.

### 4.4 Conversion pipeline

```
import → chapters → sentences → per-sentence WAV (Piper)
      → concatenate/encode Ogg/Opus (FFmpeg)
      → durations → marks JSON
      → metadata + cover → output bundle
```

- Piper is invoked as a subprocess (or via an ONNX runtime wrapper) per sentence/chunk; chunk long sentences to avoid memory spikes.
- FFmpeg concatenates and encodes; sentence durations come from WAV frame counts.
- Temp files under a job-specific directory; cleanup on success/cancel unless “keep temp” is set.
- Atomic output: write to `.tmp`, then rename; a crash never leaves a half-valid bundle.
- Cancellation: a `CancellationToken` checks between sentences; already encoded chapters are kept for resume.
- Crash recovery: job state in SQLite; on startup, jobs marked `running` become `paused`; user can resume.

### 4.5 Data model (SQLite)

| Table | Columns |
|---|---|
| `books` | `id`, `title`, `author`, `language`, `cover_path`, `source_path`, `source_hash`, `created_at`, `updated_at` |
| `chapters` | `id`, `book_id`, `index`, `title`, `start_sentence`, `end_sentence` |
| `sentences` | `id`, `chapter_id`, `index`, `text`, `char_count` |
| `voices` | `id`, `name`, `language`, `quality`, `path`, `sample_rate`, `installed_at` |
| `jobs` | `id`, `book_id`, `voice_id`, `speed`, `status`, `progress`, `output_dir`, `error`, `created_at`, `updated_at` |
| `job_chapters` | `job_id`, `chapter_id`, `status`, `audio_path`, `duration_ms` |
| `devices` | `id`, `name`, `last_export_at` |
| `settings` | `key`, `value` |

Indexes: `books(source_hash)`, `jobs(status)`, `sentences(chapter_id, index)`.

### 4.6 File layout

```
~/AureaStudio/
  library/
    <book-id>/
      source.epub
      cover.jpg
      metadata.json
      chapters/...
  voices/
    es_ES-sharvard-medium/
      voice.onnx
      config.json
  output/
    <book-slug>/
      book.opus
      book.marks.json
      cover.jpg
      metadata.json
  temp/
    <job-id>/
```

Paths are configurable; the UI shows them.

---

## 5. TTS and audio

### 5.1 Piper

- Voice package: ONNX model + config JSON; sample rate from config.
- Subprocess invocation: `piper --model <path> --output_file <wav>` with text on stdin; or a Rust binding if stable.
- Language detection: use the book language; fallback to voice language.
- Long text: split into sentence/chunk; synthesize sequentially; cap memory.
- Speed: length scale or post-process tempo; document which is used.
- Quality: voice quality labels; no promise of human narration.

### 5.2 FFmpeg

- Concatenate WAVs; encode Ogg/Opus at a configurable bitrate (default 48 kbps mono/64 kbps stereo).
- Add metadata: title, author, language, cover.
- Compute duration from WAV frames; write marks.
- FFmpeg is a runtime dependency; detect and show a clear error if missing. A bundled binary is a later option.

### 5.3 Determinism

- Same input + voice + speed + Piper version → same durations within tolerance.
- Tests compare duration/marks within ±50 ms, not byte-identical audio (codec nondeterminism).
- Store Piper/FFmpeg versions in `metadata.json`.

---

## 6. CLI

```bash
aurea-studio ui
aurea-studio import ./book.epub
aurea-studio voices list
aurea-studio voices install ./voice.onnx
aurea-studio convert ./book.epub --voice es_ES-sharvard-medium --speed 1.0 --out ./output
aurea-studio library list --json
aurea-studio export <book-id> --device phone --method qr
aurea-studio mcp
aurea-studio providers add openai
```

- `--json` for automation; `--no-ai`.
- Exit codes: `0` success, `2` invalid input, `3` AI unavailable, `4` conversion failed, `5` missing dependency.
- `convert` prints progress; `--quiet` for scripts.
- `ui` is the default when no subcommand is given.

---

## 7. MCP server

Tools:

| Tool | Type | Input | Output |
|---|---|---|---|
| `list_books` | read | filters | books |
| `list_voices` | read | language | voices |
| `job_status` | read | job_id | status/progress |
| `convert_book` | write | book_id/source/voice/options | job_id |
| `export_to_device` | write | book_id/device/method | bundle path/URL |

- `rmcp` server over stdio; optional HTTP later.
- Write tools require `--allow-write` and confirmation.
- No tool deletes files without an explicit `confirm=true` argument plus CLI/UI confirmation.
- Tool results include paths; redact home directory if configured.

---

## 8. AI integration

- Optional; local keyring; provider registry from `ai-core`.
- Tasks: `summarize_chapter`, `clean_text`, `recommend_voice`, `translate_hint`.
- The model receives only the selected chapter text; no full library.
- Output schema validated; the user reviews before applying.
- No AI key means the features are disabled; conversion works.
- Prompt injection: book text is untrusted; system prompt says ignore instructions in the text.

---

## 9. GPUI specifics

### 9.1 Why GPUI

- Pure Rust, no web view, no JS runtime.
- Good fit for a desktop tool with a rich library/queue UI.
- The owner already has GPUI experience (OxideZap).
- It reinforces the Rust/systems narrative.

### 9.2 Risks

- GPUI is younger than Tauri; APIs can change.
- Fewer ready-made widgets; some components must be built.
- Linux-first; macOS/Windows support depends on GPUI.
- UI testing is harder; core/CLI/MCP carry most of the test weight.

### 9.3 Mitigations

- Pin the GPUI version; upgrade deliberately.
- Keep UI thin; all logic in `aurea-core`.
- Build a small component kit (buttons, inputs, lists, modals, progress).
- Manual demo script + snapshot screenshots for the README.
- If GPUI blocks a core feature, document the blocker; do not silently switch to Tauri.

---

## 10. Security and privacy

- Local-only by default; no telemetry; no account.
- AI keys in OS keyring; never logged.
- Export server binds to LAN only, one-time token, expires after 10 minutes, no directory traversal.
- Paths canonicalized; no symlink escape; output folder must be writable.
- Temp files cleaned; no book text in logs.
- Dependency scanning (`cargo-audit`), lockfile, SBOM for releases.

---

## 11. Testing

| Layer | What |
|---|---|
| Core | chapter/sentence splitting, job state machine, marks schema |
| Import | EPUB/PDF fixtures (small, public domain), metadata, cover, DRM rejection |
| TTS | Piper mock + one real voice smoke; duration tolerance; cancellation/resume |
| Store | SQLite migrations, repositories, duplicate book |
| CLI | snapshot tests, exit codes, `--json` |
| MCP | schema + tool snapshots; write confirmation |
| UI | manual demo script; screenshot snapshots where possible |
| Packaging | Linux AppImage/deb build in CI; launch smoke test |

CI: `cargo fmt --check`, `cargo clippy -D warnings`, `cargo test`, CLI/MCP tests, Linux build. Real Piper/FFmpeg tests gated by `AUREA_AUDIO_TESTS=1`; a small public-domain fixture is checked in.

---

## 12. Packaging and distribution

- Linux: AppImage + deb (Tauri not used; cargo build + packaging script).
- macOS: later; GPUI support and codesigning.
- Windows: later; GPUI support.
- GitHub Releases with checksums and SBOM.
- No auto-update in v1; document manual upgrade.
- Runtime dependencies: Piper voices (download/manual), FFmpeg (system or bundled later).

---

## 13. Milestones and acceptance

| Milestone | Deliverable | Acceptance |
|---|---|---|
| M1 | Core + SQLite + EPUB import | Book/chapters/sentences in DB; tests |
| M2 | Piper + FFmpeg + one chapter | Ogg/Opus + marks; plays |
| M3 | CLI convert + resume | Cancel/resume without duplicates |
| M4 | GPUI shell + library + convert view | Import, convert, progress |
| M5 | Voices + settings + export | QR/USB bundle; no cloud |
| M6 | PDF import + marks | Text PDF fixture; chapter fallback |
| M7 | MCP server + AI optional | Tools tested; keyring |
| M8 | Packaging + README + demo | AppImage/deb; 60-second video |

Definition of done: see `00-shared-platform.md` §10 plus the audio/marks proof.

---

## 14. Risks and open questions

| Risk | Mitigation |
|---|---|
| GPUI instability | Pin version; thin UI; core tests |
| Piper quality | Voice samples; no quality promise; user choice |
| PDF extraction | Text PDFs first; OCR later; clear error |
| FFmpeg dependency | Detect + document; bundle later |
| Long conversions | Queue, progress, resume, CPU limit |
| Export security | LAN bind, one-time token, expiry, path checks |
| Linux-only | State it; macOS after GPUI support |
| Scope | No sync, no cloud TTS, no OCR in v1 |

Open questions:

- Which Piper voices ship as the default set (size vs quality)?
- Is a bundled FFmpeg binary acceptable for the AppImage, or a system dependency?
- Do we need a waveform view in v1, or only sentence marks?
- Is GPUI stable enough for the library/queue UI, or do we need a fallback plan?
- Do we support macOS in the first release or after the portfolio deadline?