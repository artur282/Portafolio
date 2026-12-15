import type { DemoExperienceCopy } from "@/content/types";

export const enDemo: DemoExperienceCopy = {
  backToDemos: "Back to demos",
  openInteractive: "Open interactive demo",
  interactiveDemo: "Interactive demo",
  simulatedNote:
    "Interactive UI simulation driven by the shipped feature set; sample data only, no live backend or real account is connected.",
  startTour: "Start guided tour",
  restartTour: "Restart tour",
  resetDemo: "Reset demo",
  referenceCaptures: "Reference captures from the shipped build",
  tour: {
    next: "Next",
    previous: "Previous",
    done: "Done",
    close: "Close tour",
    progressText: "Step {{current}} of {{total}}",
  },
  fin: {
    accounts: "Accounts",
    netWorth: "Net worth",
    subscriptions: "Subscriptions / year",
    transactions: "Transactions",
    date: "Date",
    merchant: "Merchant",
    amount: "Amount",
    filterAll: "All",
    filterSubs: "Subscriptions",
    filterIncome: "Income",
    syncTitle: "Sync and change log",
    syncNow: "Sync now",
    resolveConflict: "Resolve conflict",
    syncIdle: "Synced",
    syncConflict: "Conflict pending",
    syncResolved: "Conflict resolved",
    changeLog: "Change log",
    conflictLine:
      "Conflict: two offline edits target the same category; the server version is authoritative and the conflict is resolved explicitly.",
    importTitle: "Import CSV / PDF",
    importCsv: "Import CSV",
    confirmImport: "Confirm import",
    importPreview: "Preview · duplicate row detected",
    importDone: "Import committed · 2 rows added, 1 duplicate skipped",
    duplicateSkipped: "Duplicate · skipped",
    askTitle: "Ask Fin (optional AI)",
    askButton: "Ask",
    askQuestion: "How much did I spend on subscriptions this month?",
    askAnswer:
      "Answer: 2 subscriptions detected in the selected period, with citations to the source transactions.",
    citations: "Citations: txn_018, txn_021",
  },
  studio: {
    library: "Library",
    importBook: "Import EPUB / PDF",
    importHint: "OCR is optional for scanned PDFs; chapters are split locally.",
    editor: "Chapter editor",
    chapterTitle: "Chapter 1 · Sentence marks",
    pronunciationAdd: "Add pronunciation rule",
    pronunciationRule: "Quijote → kihote · rule saved",
    voices: "Local Piper voices",
    voiceLabel: "Voice",
    previewVoice: "Preview voice",
    previewPlaying: "Playing sample · 0:03",
    convert: "Convert chapter",
    converting: "Converting chapter…",
    done: "Chapter ready · 68% reduced",
    exportTitle: "Export for Áurea",
    exportButton: "Export bundle",
    exported: "Bundle exported · sidecars + per-sentence marks",
  },
  aurea: {
    library: "Library",
    offline: "100% offline",
    player: "Read-along player",
    play: "Play",
    pause: "Pause",
    speed: "Speed",
    sleep: "Sleep timer",
    sleepOff: "Off",
    sleepTen: "10 min",
    sleepSentence: "End of sentence",
    importTitle: "Import book",
    importBook: "Import EPUB / PDF",
    importOcr: "OCR scanned pages",
    importDone: "Book ready · 4 chapters · per-sentence marks",
    voices: "On-device voices",
    installed: "Installed",
    download: "Download",
  },
  oxidezap: {
    accounts: "Accounts",
    accountPersonal: "Personal",
    accountWork: "Work",
    shell: "Native shell",
    tray: "Tray",
    notifications: "Notifications",
    lock: "Lock",
    unlock: "Unlock",
    locked: "App locked · content hidden",
    palette: "Command palette",
    security: "Lock and privacy",
    proxy: "Proxy support",
    performance: "Performance modes",
    batterySaver: "Battery saver",
    lowMemory: "Low-memory mode",
    on: "On",
    off: "Off",
  },
  tours: {
    fin: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Fin: one place for every account",
        description:
          "The problem: accounts, subscriptions, budgets and multi-currency balances live in different apps and spreadsheets. Fin keeps them in a self-hosted ledger with its own sync.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-summary"]',
        title: "Unified ledger at a glance",
        description:
          "Accounts, net worth and recurring subscriptions share one data model; money is stored as integer minor units and balances are derived from transactions.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-moves"]',
        title: "Transactions with real filters",
        description:
          "This table is sample data. Try the filter chips: they narrow the ledger by subscriptions or income just like the shipped React PWA.",
        side: "bottom",
        align: "start",
        action: "fin-filter-subs",
      },
      {
        element: '[data-tour="fin-sync"]',
        title: "Offline-first sync, no hidden conflicts",
        description:
          "Every offline edit goes through an outbox with a mutation_id; the server appends to a change log and returns a cursor. Sync now shows an explicit conflict waiting for resolution.",
        side: "bottom",
        align: "start",
        action: "fin-sync-conflict",
      },
      {
        element: '[data-tour="fin-import"]',
        title: "Imports with review",
        description:
          "CSV or PDF statements can be imported with OCR and duplicate detection. Preview rows before confirming so a repeated line never lands twice.",
        side: "bottom",
        align: "start",
        action: "fin-import-show",
      },
      {
        element: '[data-tour="fin-ask"]',
        title: "Optional AI with citations",
        description:
          "The AI gateway is optional and disabled by default. When enabled, answers point back to the source transactions instead of inventing numbers.",
        side: "bottom",
        align: "start",
        action: "fin-ask-show",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Why this stack",
        description:
          "FastAPI + PostgreSQL enforce typed contracts and transactional integrity; one TypeScript UI ships as React PWA and Tauri 2; Kotlin/Compose keeps Android data encrypted with SQLCipher; Docker Compose + Caddy make self-hosting one command.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explore the shipped code",
        description:
          "No app is deployed on this portfolio site. Open the repository or the latest release to inspect the code, tests and tagged build.",
        side: "top",
        align: "start",
      },
    ],
    "aurea-studio": [
      {
        element: '[data-tour="demo-intro"]',
        title: "Aurea Studio: a desktop audiobook workshop",
        description:
          "Preparing EPUB/PDF audiobooks on a phone is slow, drains battery and makes editing awkward. Aurea Studio prepares them locally on Linux, macOS or Windows.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="studio-library"]',
        title: "Import and repair books",
        description:
          "EPUB and text PDFs enter the local SQLite library; scanned PDFs can use optional OCR and chapters are split into editable sentences. Try importing a sample book.",
        side: "bottom",
        align: "start",
        action: "studio-import",
      },
      {
        element: '[data-tour="studio-editor"]',
        title: "Edit chapters and pronunciation",
        description:
          "Select a sentence, correct its text or add a pronunciation rule before synthesis. The authored rule survives into the conversion queue.",
        side: "bottom",
        align: "start",
        action: "studio-sentence-next",
      },
      {
        element: '[data-tour="studio-voices"]',
        title: "Local Piper voices, resumable conversion",
        description:
          "Voices run offline through Piper and FFmpeg. Pick a voice, preview it, then convert the chapter: the queue is resumable and reports progress.",
        side: "bottom",
        align: "start",
        action: "studio-convert",
      },
      {
        element: '[data-tour="studio-export"]',
        title: "One pipeline, three exports",
        description:
          "Export a bundle with per-sentence marks for Áurea, or M4B / MP3 / Ogg-Opus. The CLI, desktop UI and MCP server all call the same Rust pipeline.",
        side: "bottom",
        align: "start",
        action: "studio-export-bundle",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Why this stack",
        description:
          "A Rust workspace shares one core across UI, CLI and MCP; egui/eframe gives stable cross-platform builds after the GPUI probe in ADR 0004; Piper and FFmpeg keep TTS offline; SQLite and rmcp persist the library without a daemon.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explore the shipped code",
        description:
          "No desktop binary runs in this browser page. Open the repository or latest release to inspect the Rust workspace and the v1.12.0 assets.",
        side: "top",
        align: "start",
      },
    ],
    aurea: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Áurea: offline Android audiobooks",
        description:
          "Reading while commuting or doing chores is hard, cloud TTS needs network and accounts, and phones are slow for long batch conversions. Áurea moves the whole audiobook flow on-device.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="aurea-library"]',
        title: "A library that works without signal",
        description:
          "Books, progress, collections and continue-listening live in a Room database; this phone frame mirrors the shipped Compose UI. Tap a title to load it in the player.",
        side: "bottom",
        align: "start",
        action: "aurea-select-book",
      },
      {
        element: '[data-tour="aurea-player"]',
        title: "Per-sentence read-along",
        description:
          "The player highlights the current sentence in sync with Media3 audio. Try play/pause, speed and the sleep timer that can stop at the end of a sentence.",
        side: "bottom",
        align: "start",
        action: "aurea-play",
      },
      {
        element: '[data-tour="aurea-import"]',
        title: "Import and OCR on the phone",
        description:
          "Bring EPUB, PDF or an Aurea Studio bundle through Android's storage picker; PDF cleanup and optional OCR happen locally. Start the sample import to watch the stages.",
        side: "bottom",
        align: "start",
        action: "aurea-import-start",
      },
      {
        element: '[data-tour="aurea-voices"]',
        title: "On-device voices",
        description:
          "Piper / sherpa-onnx Spanish voices are downloaded with SHA-256 verification and run inside the app. There is no server and no account; synthesis stays offline.",
        side: "bottom",
        align: "start",
        action: "aurea-download-voice",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Why this stack",
        description:
          "Kotlin and Jetpack Compose give native Android access to SAF, Media3 and background services; Room + WorkManager keep the library and conversion resumable; sherpa-onnx/Piper run private on-device TTS; Media3 with Ogg/Opus keeps audio at a measured 15.97 MB/h.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explore the shipped code",
        description:
          "No APK is installed by this page. Open the repository or latest release to inspect the Android app and v1.5.5.",
        side: "top",
        align: "start",
      },
    ],
    oxidezap: [
      {
        element: '[data-tour="demo-intro"]',
        title: "OxideZap: native WhatsApp Web for Linux",
        description:
          "A browser tab lacks native tray, notifications, isolated accounts and app lock, while Electron wrappers ship a second browser and Node runtime. OxideZap is a Rust + GPUI shell on top of system WebKitGTK.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="oxide-accounts"]',
        title: "Isolated accounts in one window",
        description:
          "Each account gets its own WebKit data store and unread count; switch between Personal and Work here. Nothing connects to a real WhatsApp session in this simulation.",
        side: "bottom",
        align: "start",
        action: "oxide-account-work",
      },
      {
        element: '[data-tour="oxide-shell"]',
        title: "Native shell features",
        description:
          "Tray, notifications, global shortcut and command palette live in the native GPUI chrome. Open the tray sample to see how the shell exposes per-account state.",
        side: "bottom",
        align: "start",
        action: "oxide-tray-open",
      },
      {
        element: '[data-tour="oxide-security"]',
        title: "Lock and privacy controls",
        description:
          "App lock hides the webview on demand, and proxy support keeps the network path configurable. Click Lock to see the overlay, then Unlock to bring the session back.",
        side: "bottom",
        align: "start",
        action: "oxide-lock-on",
      },
      {
        element: '[data-tour="oxide-performance"]',
        title: "Battery and memory modes",
        description:
          "Low-memory and battery-saver modes reduce background work on long sessions. Toggle battery saver to see the status change; packaging ships as Flatpak, AppImage and SHA-256-verified updates.",
        side: "bottom",
        align: "start",
        action: "oxide-battery-on",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Why this stack",
        description:
          "Rust + GPUI renders native GPU chrome without Electron, Node or Chromium; WebKitGTK reuses the system engine and isolates WhatsApp Web; X11/XWayland is the explicit Linux-first target; Flatpak + AppImage keep installation and checksum verification user-owned.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explore the shipped code",
        description:
          "This portfolio page simulates the shell interactions; the shipped app is Linux-only. Open the repository or latest release to inspect v0.1.8 and the smoke tests.",
        side: "top",
        align: "start",
      },
    ],
  },
};
