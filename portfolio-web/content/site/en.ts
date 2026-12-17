import {
  CONTACT,
  CV_FILES,
  PROJECT_FACTS,
  SKILL_COMMANDS,
  SKILL_ITEMS,
} from "@/content/shared";
import type { SiteContent } from "@/content/types";

const fact = (id: string) => PROJECT_FACTS[id];

export const en: SiteContent = {
  locale: "en",
  profile: {
    name: CONTACT.name,
    handle: CONTACT.handle,
    role: "Backend & AI Engineer",
    headline:
      "Python (FastAPI, PostgreSQL, Docker) + Rust · Kotlin/Android · MCP and optional AI",
    location: "Valencia, Spain · from February 2027",
    availability:
      "Open to backend / backend-AI roles in Spain from February 2027, and to remote roles across the EU.",
    email: CONTACT.email,
    quote:
      "If I can't reproduce a failure, I can't claim it's fixed.",
    summary: [
      "I build backend APIs and data systems with Python (FastAPI, SQLAlchemy, PostgreSQL), and native tools with Rust and Kotlin/Android.",
      "Four shipped projects: Fin (multi-platform personal finance with its own sync), Aurea Studio (Rust desktop audiobook workshop), Áurea (100% offline Android audiobooks) and OxideZap (native WhatsApp Web client in Rust + GPUI).",
      "I care about the hard part: data consistency, local-first behavior, measured performance and code another person can read without asking me anything. Design before coding; CI from the first commit; metrics before adjectives.",
    ],
    workingStyle: [
      "Schema, contracts and trade-offs written before the first line of code.",
      "CI from the first commit; integration tests against real services, not mocks.",
      "A number without a baseline is marketing. If it is not measured, it is not published.",
    ],
    languages: [
      { label: "Spanish", level: "native" },
      { label: "English", level: "intermediate" },
      { label: "German", level: "in progress" },
    ],
    links: [
      { label: "github.com/artur282", href: CONTACT.github, kind: "profile" },
      { label: "linkedin.com/in/luis-c", href: CONTACT.linkedin, kind: "profile" },
      { label: "Portfolio roadmap", href: CONTACT.hub, kind: "roadmap" },
    ],
    cv: CV_FILES,
  },
  projects: [
    {
      ...fact("fin"),
      kind: "Self-hosted personal finance ecosystem",
      statusLabel: "Phase 1 · v0.1.4",
      pitch:
        "Your personal finances on every device, with your own sync and a VPS you can start with one command.",
      description:
        "FastAPI + PostgreSQL API, web PWA, Tauri 2 desktop, Kotlin/Compose Android with SQLCipher and a CLI + MCP proxy. Server-authoritative change-log sync with an idempotent outbox and explicit conflicts; optional AI with encrypted keys and Docker Compose for self-hosting.",
      metrics: [
        { label: "Release", value: "v0.1.4" },
        { label: "Tests", value: "818" },
        { label: "API paths", value: "42" },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/fin`,
          kind: "repository",
        },
        {
          label: "Releases",
          href: `${CONTACT.github}/fin/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("aurea-studio"),
      kind: "Desktop audiobook workshop in Rust",
      statusLabel: "M1–M8 · v1.12.0",
      pitch:
        "Prepares EPUB and PDF audiobooks on the desktop with local Piper voices, no cloud, and hands them to Áurea.",
      description:
        "Rust workspace with an egui/eframe shell, EPUB/PDF import including optional OCR with Poppler + Tesseract, local Piper voices, SQLite library, resumable queue, per-sentence marks and bundle, M4B, MP3 or Ogg/Opus export. CLI, UI and MCP server share the same pipeline on Linux, macOS and Windows.",
      metrics: [
        { label: "Release", value: "v1.12.0" },
        { label: "Tests", value: "148" },
        { label: "Platforms", value: "3 OS" },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/aurea-studio`,
          kind: "repository",
        },
        {
          label: "Releases",
          href: `${CONTACT.github}/aurea-studio/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("aurea"),
      kind: "Offline Android audiobook reader",
      statusLabel: "v1.5.5",
      pitch:
        "Turns EPUB and PDF into 100% offline audiobooks on Android with per-sentence read-along.",
      description:
        "Native Kotlin + Jetpack Compose app: imports EPUB/PDF or Aurea Studio bundles, synthesizes on-device with Piper/sherpa-onnx Spanish voices and plays Ogg/Opus with per-sentence marks. Room library, checksum-verified voice downloads, M4B export and no network required for conversion or playback.",
      metrics: [
        { label: "Release", value: "v1.5.5" },
        { label: "Tests", value: "947" },
        { label: "Output", value: "15.97 MB/h" },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/aurea`,
          kind: "repository",
        },
        {
          label: "Releases",
          href: `${CONTACT.github}/aurea/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("oxidezap"),
      kind: "Native WhatsApp Web client for Linux",
      statusLabel: "v0.1.8",
      pitch:
        "A lightweight Linux WhatsApp Web desktop client built with Rust and GPUI, without Electron.",
      description:
        "Native Rust + GPUI chrome around WebKitGTK: isolated multi-account windows, tray, notifications, app lock, global shortcut, proxy and signed updates. No bundled Chromium or Node.js runtime; Linux X11/XWayland with Flatpak and AppImage releases.",
      metrics: [
        { label: "Release", value: "v0.1.8" },
        { label: "Runtime", value: "Rust + GPUI" },
        { label: "Engine", value: "WebKitGTK" },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/oxidezap`,
          kind: "repository",
        },
        {
          label: "Releases",
          href: `${CONTACT.github}/oxidezap/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
  ],
  demos: [
    {
      id: "fin",
      name: "Fin",
      statusLabel: "Phase 1 · v0.1.4",
      pitch:
        "Self-hosted personal finance with its own sync and a VPS you can start with one command.",
      problem:
        "Accounts, subscriptions, budgets and multi-currency balances live in different apps and spreadsheets; bank aggregators demand credentials and cloud trust.",
      features: [
        {
          title: "Unified ledger",
          detail:
            "Accounts, transactions, categories, subscriptions, budgets, goals, reports and cashflow forecast in one workspace.",
        },
        {
          title: "Offline-first sync",
          detail:
            "Server-authoritative change log with outbox, idempotent push, monotonic pull cursor and explicit conflict resolution.",
        },
        {
          title: "Optional AI and imports",
          detail:
            "CSV/PDF import with OCR, receipt capture and an optional AI gateway with encrypted keys and cost caps.",
        },
      ],
      stack: [
        {
          name: "FastAPI + PostgreSQL",
          why: "Typed async API, migrations and transactional integrity for money stored as integer minor units.",
        },
        {
          name: "React PWA + Tauri 2",
          why: "One TypeScript UI ships to browser and desktop; Tauri adds a small native Rust shell, SQLite mirror and OS keyring.",
        },
        {
          name: "Kotlin / Jetpack Compose",
          why: "Native Android client with Room, WorkManager and SQLCipher so local data stays encrypted on device.",
        },
        {
          name: "Docker Compose + Caddy",
          why: "One command brings up API, web, PostgreSQL, TLS and scheduled backups on a self-hosted VPS.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/fin-demo.mp4",
          poster: "/demos/fin-dashboard.jpg",
          alt: "Fin seeded demo walkthrough",
          caption: "59-second walkthrough of the shipped Phase 1 build (v0.1.4).",
        },
        {
          kind: "image",
          src: "/demos/fin-dashboard.jpg",
          width: 900,
          height: 858,
          alt: "Fin dashboard with seeded accounts and cashflow",
          caption: "Dashboard with seeded accounts, balances and monthly cashflow.",
        },
        {
          kind: "image",
          src: "/demos/fin-mobile.jpg",
          width: 390,
          height: 844,
          alt: "Fin mobile dashboard",
          caption: "The same ledger on the Android client.",
        },
      ],
      repoHref: "https://github.com/artur282/fin",
      releaseHref: "https://github.com/artur282/fin/releases/latest",
    },
    {
      id: "aurea-studio",
      name: "Aurea Studio",
      statusLabel: "M1–M8 · v1.12.0",
      pitch:
        "Desktop audiobook workshop in Rust: local Piper voices, sentence marks and export to Áurea.",
      problem:
        "Preparing EPUB/PDF audiobooks on a phone is slow, drains the battery and makes voice preview and chapter edits awkward.",
      features: [
        {
          title: "Import and repair",
          detail:
            "EPUB and text-PDF import, optional OCR for scans, chapter/sentence editing and a pronunciation dictionary.",
        },
        {
          title: "Local TTS pipeline",
          detail:
            "Piper voices, resumable and batch conversion, FFmpeg Ogg/Opus, waveform preview and background audio.",
        },
        {
          title: "Export for Áurea",
          detail:
            "Bundle with per-sentence marks, M4B or MP3, and Android sidecars; CLI, desktop UI and MCP share the pipeline.",
        },
      ],
      stack: [
        {
          name: "Rust workspace",
          why: "One shared core for CLI, UI and MCP with deterministic parsing, safe concurrency and native binaries on three OSes.",
        },
        {
          name: "egui / eframe",
          why: "Thin immediate-mode desktop shell chosen after the GPUI probe (ADR 0004) for stable cross-platform builds and visual snapshot tests.",
        },
        {
          name: "Piper + FFmpeg",
          why: "Offline neural TTS and proven Ogg/Opus/M4B encoding; conversion never needs a cloud account or network.",
        },
        {
          name: "SQLite + rmcp",
          why: "Local library and job state without a daemon, plus an MCP server that reuses the same service layer.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/aurea-studio-demo.mp4",
          poster: "/demos/aurea-studio-library.png",
          alt: "Aurea Studio desktop demo",
          caption: "60-second demo of the shipped v1.12.0 desktop build.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-library.png",
          width: 1000,
          height: 660,
          alt: "Aurea Studio library screen",
          caption: "Library with books, chapters, voices and conversion state.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-settings.png",
          width: 1000,
          height: 660,
          alt: "Aurea Studio settings screen",
          caption: "Settings for folders, defaults, themes, background audio and UI scale.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea-studio",
      releaseHref: "https://github.com/artur282/aurea-studio/releases/latest",
    },
    {
      id: "aurea",
      name: "Áurea",
      statusLabel: "v1.5.5",
      pitch: "Offline Android audiobooks with per-sentence read-along.",
      problem:
        "Reading while commuting or doing chores is hard; cloud TTS needs network and accounts, and a phone is slow for long batch conversions.",
      features: [
        {
          title: "Import anything local",
          detail:
            "EPUB/PDF via SAF or an Aurea Studio bundle, with PDF cleanup and optional OCR for scanned pages.",
        },
        {
          title: "On-device TTS",
          detail:
            "Piper/sherpa-onnx Spanish voices downloaded with SHA-256 verification; conversion is 100% offline.",
        },
        {
          title: "Read-along player",
          detail:
            "Per-sentence highlight, sleep timer to sentence end, speed control, markers, M4B export and a Room library.",
        },
      ],
      stack: [
        {
          name: "Kotlin + Jetpack Compose",
          why: "Native Android UI with Material 3 and direct access to SAF, Media3 and background services.",
        },
        {
          name: "Room + WorkManager",
          why: "Persistent library and resumable background conversion that survives process death.",
        },
        {
          name: "sherpa-onnx + Piper",
          why: "In-process VITS/Piper int8 voices keep synthesis private and independent from any server.",
        },
        {
          name: "Media3 + Ogg/Opus",
          why: "Low-bitrate chapter audio at 15.97 MB/h measured, with per-sentence marks and background playback.",
        },
      ],
      media: [
        {
          kind: "image",
          src: "/demos/aurea-library.jpg",
          width: 480,
          height: 1256,
          alt: "Áurea library screen",
          caption: "Library with covers, progress, collections and continue listening.",
        },
        {
          kind: "image",
          src: "/demos/aurea-readalong.jpg",
          width: 386,
          height: 1600,
          alt: "Áurea read-along player",
          caption: "Read-along player highlighting the current sentence while audio plays.",
        },
        {
          kind: "image",
          src: "/demos/aurea-import.jpg",
          width: 412,
          height: 1600,
          alt: "Áurea import and OCR screen",
          caption: "Import review with PDF cleanup and OCR options.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea",
      releaseHref: "https://github.com/artur282/aurea/releases/latest",
    },
    {
      id: "oxidezap",
      name: "OxideZap",
      statusLabel: "v0.1.8",
      pitch: "Native WhatsApp Web for Linux in Rust + GPUI, without Electron.",
      problem:
        "WhatsApp Web in a browser tab lacks a native tray, notifications, isolated accounts and app lock; Electron wrappers ship a second browser and Node runtime.",
      features: [
        {
          title: "Isolated accounts",
          detail:
            "One GPUI window and one WebKit data store per account, with unread counts and per-account theme or zoom.",
        },
        {
          title: "Native desktop shell",
          detail:
            "Tray, notifications, app lock, global shortcut, command palette, proxy support and low-memory or battery modes.",
        },
        {
          title: "Packaging and updates",
          detail:
            "Flatpak, AppImage and SHA-256-verified updates, plus a smoke test for the X11/WebKit overlay.",
        },
      ],
      stack: [
        {
          name: "Rust + GPUI",
          why: "Native GPU-rendered chrome in one Rust codebase; no Electron, Node or bundled Chromium.",
        },
        {
          name: "WebKitGTK",
          why: "Reuses the system web engine already installed on Linux and isolates WhatsApp Web from the native shell.",
        },
        {
          name: "X11 / XWayland",
          why: "Explicit Linux-first target for window management, tray, notifications and the overlay smoke test.",
        },
        {
          name: "Flatpak + AppImage",
          why: "User-installable Linux packages with reproducible release assets and checksum verification.",
        },
      ],
      media: [],
      repoHref: "https://github.com/artur282/oxidezap",
      releaseHref: "https://github.com/artur282/oxidezap/releases/latest",
    },
  ],
  skillGroups: [
    {
      id: "languages",
      category: "Languages",
      command: SKILL_COMMANDS.languages,
      items: SKILL_ITEMS.languages,
    },
    {
      id: "backend",
      category: "Backend",
      command: SKILL_COMMANDS.backend,
      items: SKILL_ITEMS.backend,
    },
    {
      id: "native",
      category: "Native desktop & mobile",
      command: SKILL_COMMANDS.native,
      items: SKILL_ITEMS.native,
    },
    {
      id: "frontend",
      category: "Frontend",
      command: SKILL_COMMANDS.frontend,
      items: SKILL_ITEMS.frontend,
    },
    {
      id: "data",
      category: "Data",
      command: SKILL_COMMANDS.data,
      items: SKILL_ITEMS.data,
    },
    {
      id: "ai",
      category: "AI",
      command: SKILL_COMMANDS.ai,
      items: SKILL_ITEMS.ai,
    },
    {
      id: "infrastructure",
      category: "Infrastructure",
      command: SKILL_COMMANDS.infrastructure,
      items: SKILL_ITEMS.infrastructure,
    },
    {
      id: "practices",
      category: "Practices",
      command: SKILL_COMMANDS.practices,
      items: SKILL_ITEMS.practices,
    },
  ],
  experience: [
    {
      id: "alcaravan",
      company: "Sistemas Tecnológicos Alcaraván",
      role: "Analyst",
      period: "Sept 2025 — present",
      location: "Venezuela",
      current: true,
      impact:
        "Architecture decisions and product requirements, with code reviews and technical mentoring in an active team.",
      stack: ["Architecture", "Requirements", "Code review", "Mentoring", "Data"],
      bullets: [
        "Worked directly on architecture decisions and product requirements, keeping the software scalable.",
        "Ran code reviews and mentored engineers to keep the code clean and maintainable.",
        "Solved complex problems and bottlenecks in data flows and business logic.",
      ],
    },
    {
      id: "cedtec",
      company: "CEDTEC — Centro de Desarrollo Tecnológico",
      role: "Backend Developer / Development Architect",
      period: "Nov 2024 — Aug 2025",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      impact:
        "REST APIs and data modelling on PostgreSQL; Odoo integration and RAG automations (~360 commits in the internal repository).",
      stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "Odoo", "RAG"],
      bullets: [
        "Designed and built REST APIs with Python and FastAPI, using async SQLAlchemy over PostgreSQL.",
        "Owned data modelling and query optimisation: indexes, execution plans and versioned migrations.",
        "Containerised services with Docker for reproducible environments.",
        "Integrated Odoo ERP with custom modules for academic and administrative processes (~360 commits in the internal repository).",
        "Built AI automations with RAG and maintained the team's internal repositories.",
      ],
    },
    {
      id: "cantv",
      company: "CANTV — Compañía Anónima Nacional Teléfonos de Venezuela",
      role: "Technical Support",
      period: "Mar 2024 — Jun 2024",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      impact:
        "Connectivity diagnostics, end-user support and case documentation for a telecommunications service.",
      stack: ["Networks", "Diagnostics", "Support", "Documentation"],
      bullets: [
        "Diagnosed connectivity and service incidents; supported end users, configured equipment and documented cases.",
      ],
    },
  ],
  evidence: [
    {
      value: "818",
      label: "Automated tests in Fin",
      detail: "API, CLI, web, Android JVM and desktop; suite documented in the repository.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "42",
      label: "OpenAPI paths in Fin",
      detail: "Versioned contract tested against a real PostgreSQL database.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "148 / 947",
      label: "Tests in Aurea Studio and Áurea",
      detail: "Rust/egui and Kotlin/Compose; offline audiobook pipeline.",
      href: "https://github.com/artur282/aurea-studio",
    },
    {
      value: "4",
      label: "Verifiable public releases",
      detail: "Fin v0.1.4 · Aurea Studio v1.12.0 · Áurea v1.5.5 · OxideZap v0.1.8.",
      href: "https://github.com/artur282",
    },
  ],
  posts: [
    {
      id: "fin-sync",
      title: "Server-authoritative sync: outbox, idempotency and conflicts",
      summary:
        "How Fin keeps offline clients honest with a change log, mutation_id idempotency and explicit conflict resolution instead of CRDTs.",
      status: "published",
      noteId: "fin-sync",
      date: "December 2026",
      tags: ["FastAPI", "sync", "PostgreSQL"],
    },
    {
      id: "fin-hybrid-search",
      title: "Hybrid retrieval for RAG: retrieve before you generate",
      summary:
        "Why Fin combines lexical matching, vectors and filters before calling the model, and how it evaluates retrieval with reproducible cases.",
      status: "published",
      noteId: "fin-hybrid-search",
      date: "December 2026",
      tags: ["RAG", "pgvector", "PostgreSQL"],
    },
    {
      id: "aurea-audiobooks",
      title: "Offline audiobooks end to end: Áurea + Aurea Studio",
      summary:
        "How Áurea synthesizes audiobooks on Android with Piper and how Aurea Studio prepares the same bundle on the desktop, with sentence marks and no cloud.",
      status: "published",
      noteId: "aurea-audiobooks",
      date: "December 2026",
      tags: ["Rust", "Android", "TTS"],
    },
  ],
  sections: {
    welcome: {
      description:
        "A terminal, not a brochure. Everything here is navigable by command or by keyboard.",
    },
    about: {
      description:
        "Backend engineer in Python and Rust, with native Android and desktop apps. I write the design down before the code.",
    },
    projects: {
      description:
        "Four shipped projects with tagged releases and verified READMEs. Every link points at something that exists.",
    },
    demos: {
      description:
        "Four interactive demos: guided, step-by-step tours of each application's problem, workflow, features and stack choices, simulated in the browser with no live app deployed.",
    },
    skills: {
      description:
        "Tools I have built with, grouped by where they sit in a system. No percentage bars.",
    },
    experience: {
      description: "Where I have worked and what I actually owned.",
    },
    contact: {
      description: "The shortest path is email. No contact form in the middle.",
    },
    blog: {
      description:
        "Two technical posts planned from the shipped projects: Fin's sync protocol and the offline audiobook pipeline.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Backend & AI Engineer",
      description:
        "Interactive terminal portfolio: backend, AI, Rust and Android engineering, with the real state of every project.",
    },
    about: {
      title: "About",
      description:
        "Backend engineer in Python and Rust with native desktop and Android apps: data consistency, local-first behavior and measured performance.",
    },
    projects: {
      title: "Projects",
      description:
        "Fin, Aurea Studio, Áurea and OxideZap: shipped projects with tagged releases, verified capabilities and no invented metrics.",
    },
    demos: {
      title: "Demos",
      description:
        "Four interactive demos of Fin, Aurea Studio, Áurea and OxideZap: guided step-by-step tours of each problem, workflow, features and stack choices, simulated in the browser.",
    },
    skills: {
      title: "Skills",
      description:
        "The backend, native, data, AI and infrastructure tools used to build the projects on this site.",
    },
    experience: {
      title: "Experience",
      description:
        "Backend work at CEDTEC and technical support at CANTV, focused on APIs, data and reliable systems.",
    },
    contact: {
      title: "Contact",
      description:
        "Email, GitHub and LinkedIn. Open to backend and backend-AI roles in Spain from February 2027 and remote across the EU.",
    },
    blog: {
      title: "Blog",
      description:
        "Three interactive technical notes on sync, hybrid retrieval and the offline audiobook pipeline.",
    },
  },
  ui: {
    nav: {
      help: "help",
      clear: "clear",
      language: "Language",
      sections: "Sections",
      skip: "Skip to terminal",
      command: "Command",
      terminal: "Interactive terminal",
      output: "Terminal output",
    },
    status: {
      open: "open",
      online: "online",
      openToWork: "open to work",
      available: "available from February 2027",
      short: "Spain · Feb 2027 · remote EU",
    },
    sidebar: {
      status: "Status",
      basedIn: "Based in",
      links: "Links",
      roleShort: "Backend & AI",
    },
    common: {
      pending: "Pending",
      planned: "Planned",
      copy: "Copy",
      copied: "Copied",
      repository: "Repository",
      roadmap: "Roadmap",
      demo: "Demo",
      email: "Email",
      location: "Location",
      availability: "Availability",
      cv: "CV",
      language: "language",
    },
    welcome: {
      now: "now",
      building: "Shipped: Fin · Aurea Studio · Áurea · OxideZap",
      basedIn: "based in",
      focus: "focus",
      focusValue: "Backend · Rust · Android · MCP",
      measured: "Measured, not claimed",
      moving: "Moving to Spain · Feb 2027",
      suggestedPath: "suggested path",
      hint: "Type help for the command list, ls to list sections, and cd <section> to move around. Tab autocompletes; ↑ ↓ walk the history.",
      targetDate: "December 2026",
    },
    about: {
      howIWork: "How I work",
      languages: "Languages",
      rightNow: "Right now",
      rightNowBody:
        "Maintaining four shipped repositories with tagged releases: Fin, Aurea Studio, Áurea and OxideZap. Each one documents its real state, tests and limitations.",
      focus: "Current focus",
      focusBody:
        "Open-source work with measured outcomes. Every project closes with a README, ADRs and numbers a reviewer can reproduce.",
    },
    projects: {
      previousWork: "previous work",
      metricsNote:
        "Numbers come from each project's README. Every card links to the repository and latest release; an unmeasured metric stays pending and is never estimated.",
      clone: "git clone",
    },
    demos: {
      problem: "Problem",
      approach: "What it does",
      features: "Key features",
      stack: "Stack and why",
      why: "Why this choice",
      media: "Demo",
      walkthrough: "Interactive walkthrough",
      repository: "Repository",
      latestRelease: "Latest release",
      note: "No live application or account is deployed on this site. Each interactive demo simulates the shipped release with sample data and a Driver.js guided tour; real reference captures and repository links are included too.",
    },
    skills: {
      note: "A skill is a tool I have used to build something, not a number. If a technology is not here, I am not claiming it.",
      expand: "Expand",
      collapse: "Collapse",
      hint: "Click a terminal card to explore the stack.",
    },
    experience: {
      note: "Current role marked with a filled node. The timeline keeps only what can be explained in an interview.",
    },
    contact: {
      direct: "Direct contact",
      social: "Social links",
      write: "write",
      open: "open",
      read: "read",
      cvPending: "pending",
      cvAvailable: "available",
      download: "download",
      cvNote:
        "Public PDFs in Spanish, English and German (public version without ID, address, phone or annexes).",
      copyEmail: "Copy email",
    },
    blog: {
      note: "No placeholder posts: each note appears once the article and its interactive walkthrough are finished.",
      planned: "planned",
    },
    notFound: {
      title: "not found",
      body: "That route exists in the URL bar, not in this terminal. The sections are listed by ls.",
      home: "cd ~",
    },
  },
};
