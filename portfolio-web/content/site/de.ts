import {
  CONTACT,
  CV_FILES,
  PROJECT_FACTS,
  SKILL_COMMANDS,
  SKILL_ITEMS,
} from "@/content/shared";
import type { SiteContent } from "@/content/types";

const fact = (id: string) => PROJECT_FACTS[id];

export const de: SiteContent = {
  locale: "de",
  profile: {
    name: CONTACT.name,
    handle: CONTACT.handle,
    role: "Backend- & KI-Ingenieur",
    headline:
      "Python (FastAPI, PostgreSQL, Docker) + Rust · Kotlin/Android · MCP und optionale KI",
    location: "Valencia, Spanien · ab Februar 2027",
    availability:
      "Offen für Backend-/Backend-KI-Rollen in Spanien ab Februar 2027 und für Remote-Rollen in der EU.",
    email: CONTACT.email,
    quote:
      "Wenn ich einen Fehler nicht reproduzieren kann, kann ich nicht behaupten, dass er behoben ist.",
    summary: [
      "Ich baue Backend-APIs und Datensysteme mit Python (FastAPI, SQLAlchemy, PostgreSQL) und native Werkzeuge mit Rust und Kotlin/Android.",
      "Vier veröffentlichte Projekte: Fin (Plattformübergreifende Finanzverwaltung mit eigener Synchronisierung), Aurea Studio (Rust-Desktop-Werkstatt für Hörbücher), Áurea (100 % Offline-Hörbücher für Android) und OxideZap (nativer WhatsApp-Web-Client in Rust + GPUI).",
      "Mich interessiert der schwierige Teil: Datenkonsistenz, Local-First-Verhalten, gemessene Performance und Code, den eine andere Person ohne Rückfragen lesen kann. Design vor Code; CI ab dem ersten Commit; Messwerte statt Adjektive.",
    ],
    workingStyle: [
      "Schema, Verträge und Trade-offs stehen vor der ersten Codezeile.",
      "CI ab dem ersten Commit; Integrationstests gegen echte Dienste, nicht gegen Mocks.",
      "Eine Zahl ohne Vergleichsbasis ist Marketing. Was nicht gemessen ist, wird nicht veröffentlicht.",
    ],
    languages: [
      { label: "Spanisch", level: "Muttersprache" },
      { label: "Englisch", level: "Mittelstufe" },
      { label: "Deutsch", level: "in Arbeit" },
    ],
    links: [
      { label: "github.com/artur282", href: CONTACT.github, kind: "profile" },
      { label: "linkedin.com/in/luis-c", href: CONTACT.linkedin, kind: "profile" },
      { label: "Portfolio-Roadmap", href: CONTACT.hub, kind: "roadmap" },
    ],
    cv: CV_FILES,
  },
  projects: [
    {
      ...fact("fin"),
      kind: "Selbstgehostetes Finanz-Ökosystem",
      statusLabel: "Phase 1 · v0.1.4",
      pitch:
        "Deine Finanzen auf allen Geräten, mit eigener Synchronisierung und einer VPS, die mit einem Befehl startet.",
      description:
        "FastAPI- + PostgreSQL-API, Web-PWA, Tauri-2-Desktop, Kotlin/Compose-Android mit SQLCipher und CLI + MCP-Proxy. Serverseitig autoritativer Change-Log-Sync mit idempotenter Outbox und expliziten Konflikten; optionale KI mit verschlüsselten Schlüsseln und Docker Compose zum Selbsthosten.",
      metrics: [
        { label: "Release", value: "v0.1.4" },
        { label: "Tests", value: "818" },
        { label: "API-Pfade", value: "42" },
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
      kind: "Desktop-Hörbuchwerkstatt in Rust",
      statusLabel: "M1–M8 · v1.12.0",
      pitch:
        "Bereitet EPUB- und PDF-Hörbücher auf dem Desktop mit lokalen Piper-Stimmen ohne Cloud vor und übergibt sie an Áurea.",
      description:
        "Rust-Workspace mit egui/eframe-Shell, EPUB/PDF-Import inklusive optionalem OCR über Poppler + Tesseract, lokalen Piper-Stimmen, SQLite-Bibliothek, fortsetzbarer Warteschlange, Satzmarken und Export als Bundle, M4B, MP3 oder Ogg/Opus. CLI, UI und MCP-Server teilen dieselbe Pipeline unter Linux, macOS und Windows.",
      metrics: [
        { label: "Release", value: "v1.12.0" },
        { label: "Tests", value: "148" },
        { label: "Plattformen", value: "3 OS" },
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
      kind: "Offline-Hörbuch-Reader für Android",
      statusLabel: "v1.5.5",
      pitch:
        "Verwandelt EPUB und PDF auf Android in 100 % Offline-Hörbücher mit Read-Along pro Satz.",
      description:
        "Native Kotlin- + Jetpack-Compose-App: importiert EPUB/PDF oder Aurea-Studio-Bundles, synthetisiert auf dem Gerät mit Piper/sherpa-onnx-Stimmen auf Spanisch und spielt Ogg/Opus mit Satzmarken ab. Room-Bibliothek, checksummengeprüfte Stimmen-Downloads, M4B-Export und kein Netzwerk für Konvertierung oder Wiedergabe.",
      metrics: [
        { label: "Release", value: "v1.5.5" },
        { label: "Tests", value: "947" },
        { label: "Größe", value: "15.97 MB/h" },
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
      kind: "Nativer WhatsApp-Web-Client für Linux",
      statusLabel: "v0.1.8",
      pitch:
        "Ein leichtgewichtiger WhatsApp-Web-Desktop-Client für Linux, gebaut mit Rust und GPUI, ohne Electron.",
      description:
        "Nativer Rust- + GPUI-Rahmen um WebKitGTK: isolierte Multi-Account-Fenster, Tray, Benachrichtigungen, App-Sperre, globales Shortcut, Proxy und signierte Updates. Kein eingebettetes Chromium oder Node.js; Linux X11/XWayland mit Flatpak- und AppImage-Releases.",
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
        "Selbstgehostete Finanzverwaltung mit eigener Synchronisierung und einer VPS, die mit einem Befehl startet.",
      problem:
        "Konten, Abos, Budgets und Mehrwährungssalden verteilen sich auf verschiedene Apps und Tabellen; Bank-Aggregatoren verlangen Zugangsdaten und Cloud-Vertrauen.",
      features: [
        {
          title: "Einheitliches Hauptbuch",
          detail:
            "Konten, Transaktionen, Kategorien, Abos, Budgets, Ziele, Berichte und Cashflow-Prognose an einem Ort.",
        },
        {
          title: "Offline-First-Sync",
          detail:
            "Serverseitig autoritativer Change-Log mit Outbox, idempotentem Push, monotonem Pull-Cursor und expliziter Konfliktlösung.",
        },
        {
          title: "Optionale KI und Importe",
          detail:
            "CSV/PDF-Import mit OCR, Beleg-Erfassung und optionalem KI-Gateway mit verschlüsselten Schlüsseln und Kostenlimits.",
        },
      ],
      stack: [
        {
          name: "FastAPI + PostgreSQL",
          why: "Typisierte Async-API, Migrationen und transaktionale Integrität für Geld in ganzzahligen Minor Units.",
        },
        {
          name: "React PWA + Tauri 2",
          why: "Eine TypeScript-UI für Browser und Desktop; Tauri ergänzt eine kleine native Rust-Shell, SQLite-Spiegel und OS-Keyring.",
        },
        {
          name: "Kotlin / Jetpack Compose",
          why: "Nativer Android-Client mit Room, WorkManager und SQLCipher, damit lokale Daten verschlüsselt bleiben.",
        },
        {
          name: "Docker Compose + Caddy",
          why: "Ein Befehl startet API, Web, PostgreSQL, TLS und geplante Backups auf einer selbstgehosteten VPS.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/fin-demo.mp4",
          poster: "/demos/fin-dashboard.jpg",
          alt: "Fin-Demo mit Seed-Daten",
          caption: "59-Sekunden-Rundgang des veröffentlichten Phase-1-Builds (v0.1.4).",
        },
        {
          kind: "image",
          src: "/demos/fin-dashboard.jpg",
          width: 900,
          height: 858,
          alt: "Fin-Dashboard mit Seed-Konten und Cashflow",
          caption: "Dashboard mit Seed-Konten, Salden und monatlichem Cashflow.",
        },
        {
          kind: "image",
          src: "/demos/fin-mobile.jpg",
          width: 390,
          height: 844,
          alt: "Mobiles Fin-Dashboard",
          caption: "Dasselbe Hauptbuch im Android-Client.",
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
        "Desktop-Hörbuchwerkstatt in Rust: lokale Piper-Stimmen, Satzmarken und Export nach Áurea.",
      problem:
        "EPUB/PDF-Hörbücher auf dem Smartphone vorzubereiten ist langsam, belastet den Akku und macht Stimmvorschau und Kapitelbearbeitung umständlich.",
      features: [
        {
          title: "Importieren und reparieren",
          detail:
            "EPUB- und Text-PDF-Import, optionales OCR für Scans, Kapitel-/Satzbearbeitung und Aussprachewörterbuch.",
        },
        {
          title: "Lokale TTS-Pipeline",
          detail:
            "Piper-Stimmen, fortsetzbare und Batch-Konvertierung, FFmpeg Ogg/Opus, Wellenformvorschau und Hintergrundaudio.",
        },
        {
          title: "Export für Áurea",
          detail:
            "Bundle mit Satzmarken, M4B oder MP3 und Android-Sidecars; CLI, Desktop-UI und MCP teilen dieselbe Pipeline.",
        },
      ],
      stack: [
        {
          name: "Rust-Workspace",
          why: "Ein gemeinsamer Kern für CLI, UI und MCP mit deterministischem Parsing, sicherer Nebenläufigkeit und nativen Binaries auf drei OS.",
        },
        {
          name: "egui / eframe",
          why: "Dünne Immediate-Mode-Shell nach dem GPUI-Probe gewählt (ADR 0004) für stabile Cross-Platform-Builds und visuelle Snapshot-Tests.",
        },
        {
          name: "Piper + FFmpeg",
          why: "Offline-neuronales TTS und erprobte Ogg/Opus/M4B-Kodierung; Konvertierung braucht nie Cloud-Konto oder Netzwerk.",
        },
        {
          name: "SQLite + rmcp",
          why: "Lokale Bibliothek und Job-Status ohne Daemon sowie ein MCP-Server auf derselben Service-Schicht.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/aurea-studio-demo.mp4",
          poster: "/demos/aurea-studio-library.png",
          alt: "Aurea-Studio-Desktop-Demo",
          caption: "60-Sekunden-Demo des veröffentlichten Desktop-Builds v1.12.0.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-library.png",
          width: 1000,
          height: 660,
          alt: "Aurea-Studio-Bibliothek",
          caption: "Bibliothek mit Büchern, Kapiteln, Stimmen und Konvertierungsstatus.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-settings.png",
          width: 1000,
          height: 660,
          alt: "Aurea-Studio-Einstellungen",
          caption: "Einstellungen für Ordner, Standards, Themes, Hintergrundaudio und UI-Skalierung.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea-studio",
      releaseHref: "https://github.com/artur282/aurea-studio/releases/latest",
    },
    {
      id: "aurea",
      name: "Áurea",
      statusLabel: "v1.5.5",
      pitch: "Offline-Hörbücher für Android mit Read-Along pro Satz.",
      problem:
        "Lesen unterwegs oder bei Hausarbeit ist schwierig; Cloud-TTS braucht Netz und Konto, und das Smartphone ist langsam für lange Batch-Konvertierungen.",
      features: [
        {
          title: "Alles Lokale importieren",
          detail:
            "EPUB/PDF über SAF oder ein Aurea-Studio-Bundle, mit PDF-Bereinigung und optionalem OCR für gescannte Seiten.",
        },
        {
          title: "TTS auf dem Gerät",
          detail:
            "Spanische Piper/sherpa-onnx-Stimmen mit SHA-256-Prüfung; die Konvertierung ist 100 % offline.",
        },
        {
          title: "Read-Along-Player",
          detail:
            "Satzweise Hervorhebung, Sleep-Timer bis Satzende, Geschwindigkeit, Markierungen, M4B-Export und Room-Bibliothek.",
        },
      ],
      stack: [
        {
          name: "Kotlin + Jetpack Compose",
          why: "Native Android-UI mit Material 3 und direktem Zugriff auf SAF, Media3 und Hintergrunddienste.",
        },
        {
          name: "Room + WorkManager",
          why: "Persistente Bibliothek und fortsetzbare Hintergrundkonvertierung, die den Prozess-Tod überlebt.",
        },
        {
          name: "sherpa-onnx + Piper",
          why: "VITS/Piper-int8-Stimmen im Prozess halten die Synthese privat und unabhängig von Servern.",
        },
        {
          name: "Media3 + Ogg/Opus",
          why: "Kapitel-Audio mit niedriger Bitrate, gemessen 15.97 MB/h, mit Satzmarken und Hintergrundwiedergabe.",
        },
      ],
      media: [
        {
          kind: "image",
          src: "/demos/aurea-library.jpg",
          width: 480,
          height: 1256,
          alt: "Áurea-Bibliotheksbildschirm",
          caption: "Bibliothek mit Covern, Fortschritt, Sammlungen und Weiterhören.",
        },
        {
          kind: "image",
          src: "/demos/aurea-readalong.jpg",
          width: 386,
          height: 1600,
          alt: "Áurea-Read-Along-Player",
          caption: "Read-Along-Player, der den aktuellen Satz während der Wiedergabe hervorhebt.",
        },
        {
          kind: "image",
          src: "/demos/aurea-import.jpg",
          width: 412,
          height: 1600,
          alt: "Áurea-Import- und OCR-Bildschirm",
          caption: "Importvorschau mit PDF-Bereinigung und OCR-Optionen.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea",
      releaseHref: "https://github.com/artur282/aurea/releases/latest",
    },
    {
      id: "oxidezap",
      name: "OxideZap",
      statusLabel: "v0.1.8",
      pitch: "Nativer WhatsApp-Web-Client für Linux in Rust + GPUI, ohne Electron.",
      problem:
        "WhatsApp Web im Browser-Tab hat kein natives Tray, Benachrichtigungen, isolierte Konten oder App-Sperre; Electron-Wrapper bringen einen zweiten Browser und Node mit.",
      features: [
        {
          title: "Isolierte Konten",
          detail:
            "Ein GPUI-Fenster und ein WebKit-Datenspeicher pro Konto, mit Ungelesen-Zählern und eigenem Theme oder Zoom.",
        },
        {
          title: "Native Desktop-Shell",
          detail:
            "Tray, Benachrichtigungen, App-Sperre, globales Shortcut, Befehlspalette, Proxy sowie Low-Memory- und Batteriesparmodus.",
        },
        {
          title: "Paketierung und Updates",
          detail:
            "Flatpak, AppImage und SHA-256-geprüfte Updates plus Smoke-Test für das X11/WebKit-Overlay.",
        },
      ],
      stack: [
        {
          name: "Rust + GPUI",
          why: "Nativer GPU-gerenderter Chrome in einer Rust-Codebasis; kein Electron, Node oder eingebettetes Chromium.",
        },
        {
          name: "WebKitGTK",
          why: "Nutzt die ohnehin in Linux vorhandene Web-Engine und isoliert WhatsApp Web von der nativen Shell.",
        },
        {
          name: "X11 / XWayland",
          why: "Explizites Linux-First-Ziel für Fensterverwaltung, Tray, Benachrichtigungen und den Overlay-Smoke-Test.",
        },
        {
          name: "Flatpak + AppImage",
          why: "Benutzerinstallierbare Linux-Pakete mit reproduzierbaren Release-Artefakten und Checksummenprüfung.",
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
      category: "Sprachen",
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
      category: "Nativ für Desktop & Mobil",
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
      category: "Daten",
      command: SKILL_COMMANDS.data,
      items: SKILL_ITEMS.data,
    },
    {
      id: "ai",
      category: "KI",
      command: SKILL_COMMANDS.ai,
      items: SKILL_ITEMS.ai,
    },
    {
      id: "infrastructure",
      category: "Infrastruktur",
      command: SKILL_COMMANDS.infrastructure,
      items: SKILL_ITEMS.infrastructure,
    },
    {
      id: "practices",
      category: "Praxis",
      command: SKILL_COMMANDS.practices,
      items: SKILL_ITEMS.practices,
    },
  ],
  experience: [
    {
      id: "alcaravan",
      company: "Sistemas Tecnológicos Alcaraván",
      role: "Analyst",
      period: "Sept. 2025 — heute",
      location: "Venezuela",
      current: true,
      impact:
        "Architekturentscheidungen und Produktanforderungen mit Code Reviews und technischem Mentoring in einem aktiven Team.",
      stack: ["Architektur", "Anforderungen", "Code Review", "Mentoring", "Daten"],
      bullets: [
        "Direkte Mitarbeit an Architekturentscheidungen und Produktanforderungen zur Skalierbarkeit der Software.",
        "Code Reviews und technisches Mentoring für sauberen, wartbaren Code.",
        "Lösung komplexer Probleme und Engpässe in Datenflüssen und Geschäftslogik.",
      ],
    },
    {
      id: "cedtec",
      company: "CEDTEC — Centro de Desarrollo Tecnológico",
      role: "Backend-Entwickler / Entwicklungsarchitekt",
      period: "Nov. 2024 — Aug. 2025",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      impact:
        "REST-APIs und Datenmodellierung auf PostgreSQL; Odoo-Integration und RAG-Automatisierungen (~360 Commits im internen Repository).",
      stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "Odoo", "RAG"],
      bullets: [
        "REST-APIs mit Python und FastAPI entwickelt, mit async SQLAlchemy über PostgreSQL.",
        "Datenmodellierung und Query-Optimierung verantwortet: Indizes, Ausführungspläne und versionierte Migrationen.",
        "Services mit Docker für reproduzierbare Umgebungen containerisiert.",
        "Odoo-ERP mit eigenen Modulen für akademische und administrative Prozesse integriert (~360 Commits im internen Repository).",
        "KI-Automatisierungen mit RAG gebaut und die internen Repositories des Teams gepflegt.",
      ],
    },
    {
      id: "cantv",
      company: "CANTV — Compañía Anónima Nacional Teléfonos de Venezuela",
      role: "Technischer Support",
      period: "März 2024 — Juni 2024",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      impact:
        "Diagnose von Konnektivitätsstörungen, Endnutzer-Support und Falldokumentation für einen Telekommunikationsdienst.",
      stack: ["Netzwerke", "Diagnose", "Support", "Dokumentation"],
      bullets: [
        "Konnektivitäts- und Service-Störungen diagnostiziert; Endnutzer unterstützt, Geräte konfiguriert und Fälle dokumentiert.",
      ],
    },
  ],
  evidence: [
    {
      value: "818",
      label: "Automatisierte Tests in Fin",
      detail: "API, CLI, Web, Android-JVM und Desktop; Suite im Repository dokumentiert.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "42",
      label: "OpenAPI-Routen in Fin",
      detail: "Versionierter Vertrag, getestet gegen echtes PostgreSQL.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "148 / 947",
      label: "Tests in Aurea Studio und Áurea",
      detail: "Rust/egui und Kotlin/Compose; Offline-Hörbuch-Pipeline.",
      href: "https://github.com/artur282/aurea-studio",
    },
    {
      value: "4",
      label: "Nachprüfbare öffentliche Releases",
      detail: "Fin v0.1.4 · Aurea Studio v1.12.0 · Áurea v1.5.5 · OxideZap v0.1.8.",
      href: "https://github.com/artur282",
    },
  ],
  posts: [
    {
      id: "fin-sync",
      title: "Serverseitig autoritative Synchronisierung: Outbox, Idempotenz und Konflikte",
      summary:
        "Wie Fin Offline-Clients mit Change-Log, Idempotenz über mutation_id und expliziter Konfliktlösung statt CRDT ehrlich hält.",
      status: "published",
      noteId: "fin-sync",
      date: "Dezember 2026",
      tags: ["FastAPI", "sync", "PostgreSQL"],
    },
    {
      id: "fin-hybrid-search",
      title: "Hybrides Retrieval für RAG: erst abrufen, dann generieren",
      summary:
        "Warum Fin lexikalisches Matching, Vektoren und Filter vor dem Modellaufruf kombiniert und wie es den Abruf mit reproduzierbaren Fällen bewertet.",
      status: "published",
      noteId: "fin-hybrid-search",
      date: "Dezember 2026",
      tags: ["RAG", "pgvector", "PostgreSQL"],
    },
    {
      id: "aurea-audiobooks",
      title: "Offline-Hörbücher von Ende zu Ende: Áurea + Aurea Studio",
      summary:
        "Wie Áurea Hörbücher auf Android mit Piper synthetisiert und wie Aurea Studio dasselbe Bundle auf dem Desktop vorbereitet — mit Satzmarken und ohne Cloud.",
      status: "published",
      noteId: "aurea-audiobooks",
      date: "Dezember 2026",
      tags: ["Rust", "Android", "TTS"],
    },
  ],
  sections: {
    welcome: {
      description:
        "Eine Terminal, keine Broschüre. Alles ist per Befehl oder Tastatur erreichbar.",
    },
    about: {
      description:
        "Backend-Entwickler mit Python und Rust und nativen Android- und Desktop-Apps. Ich schreibe das Design vor dem Code.",
    },
    projects: {
      description:
        "Vier veröffentlichte Projekte mit getaggten Releases und geprüften READMEs. Jeder Link zeigt auf etwas, das existiert.",
    },
    demos: {
      description:
        "Vier interaktive Demos mit geführten Schritt-für-Schritt-Touren durch Problem, Ablauf, Funktionen und Stack-Entscheidungen jeder Anwendung – im Browser simuliert, ohne Live-App.",
    },
    skills: {
      description:
        "Werkzeuge, mit denen ich gebaut habe, gruppiert nach ihrer Rolle im System. Keine Prozentbalken.",
    },
    experience: {
      description:
        "Wo ich gearbeitet und was ich tatsächlich verantwortet habe.",
    },
    contact: {
      description:
        "Der kürzeste Weg ist E-Mail. Kein Kontaktformular dazwischen.",
    },
    blog: {
      description:
        "Drei interaktive technische Notizen zu Synchronisierung, hybridem Retrieval und der Offline-Hörbuch-Pipeline.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Backend- & KI-Ingenieur",
      description:
        "Portfolio als interaktives Terminal: Backend-, KI-, Rust- und Android-Engineering mit dem echten Stand jedes Projekts.",
    },
    about: {
      title: "Über mich",
      description:
        "Backend-Entwickler mit Python und Rust und nativen Desktop- und Android-Apps: Datenkonsistenz, Local-First-Verhalten und gemessene Performance.",
    },
    projects: {
      title: "Projekte",
      description:
        "Fin, Aurea Studio, Áurea und OxideZap: veröffentlichte Projekte mit getaggten Releases, belegten Fähigkeiten und ohne erfundene Metriken.",
    },
    demos: {
      title: "Demos",
      description:
        "Vier interaktive Demos zu Fin, Aurea Studio, Áurea und OxideZap: geführte Schritt-für-Schritt-Touren durch Problem, Ablauf, Funktionen und Stack-Entscheidungen, im Browser simuliert.",
    },
    skills: {
      title: "Fähigkeiten",
      description:
        "Die Backend-, Native-, Daten-, KI- und Infrastruktur-Werkzeuge, mit denen die Projekte dieser Seite gebaut sind.",
    },
    experience: {
      title: "Erfahrung",
      description:
        "Backend-Arbeit bei CEDTEC und technischer Support bei CANTV mit Fokus auf APIs, Daten und zuverlässige Systeme.",
    },
    contact: {
      title: "Kontakt",
      description:
        "E-Mail, GitHub und LinkedIn. Offen für Backend- und Backend-KI-Rollen in Spanien ab Februar 2027 und remote in der EU.",
    },
    blog: {
      title: "Blog",
      description:
        "Drei interaktive technische Notizen zu Synchronisierung, hybridem Retrieval und der Offline-Hörbuch-Pipeline.",
    },
  },
  ui: {
    nav: {
      help: "help",
      clear: "clear",
      language: "Sprache",
      sections: "Bereiche",
      skip: "Zur Terminal springen",
      command: "Befehl",
      terminal: "Interaktives Terminal",
      output: "Terminal-Ausgabe",
    },
    status: {
      open: "offen",
      online: "online",
      openToWork: "offen für neue Aufgaben",
      available: "verfügbar ab Februar 2027",
      short: "Spanien · Feb. 2027 · Remote EU",
    },
    sidebar: {
      status: "Status",
      basedIn: "Standort",
      links: "Links",
      roleShort: "Backend & KI",
    },
    common: {
      pending: "Ausstehend",
      planned: "Geplant",
      copy: "Kopieren",
      copied: "Kopiert",
      repository: "Repository",
      roadmap: "Roadmap",
      demo: "Demo",
      email: "E-Mail",
      location: "Standort",
      availability: "Verfügbarkeit",
      cv: "CV",
      language: "Sprache",
    },
    welcome: {
      now: "jetzt",
      building: "Veröffentlicht: Fin · Aurea Studio · Áurea · OxideZap",
      basedIn: "Standort",
      focus: "Fokus",
      focusValue: "Backend · Rust · Android · MCP",
      measured: "Gemessen, nicht behauptet",
      moving: "Umzug nach Spanien · Feb. 2027",
      suggestedPath: "empfohlener Pfad",
      hint: "Tippe help für die Befehlsliste, ls für die Bereiche und cd <Bereich>, um zu navigieren. Tab vervollständigt; ↑ ↓ durchsuchen die Historie.",
      targetDate: "Dezember 2026",
    },
    about: {
      howIWork: "So arbeite ich",
      languages: "Sprachen",
      rightNow: "Aktuell",
      rightNowBody:
        "Ich pflege vier veröffentlichte Repositories mit getaggten Releases: Fin, Aurea Studio, Áurea und OxideZap. Jedes dokumentiert seinen echten Stand, seine Tests und seine Grenzen.",
      focus: "Aktueller Fokus",
      focusBody:
        "Open-Source-Arbeit mit gemessenen Ergebnissen. Jedes Projekt endet mit README, ADRs und Zahlen, die eine Prüferin reproduzieren kann.",
    },
    projects: {
      previousWork: "frühere Arbeit",
      metricsNote:
        "Zahlen stammen aus dem README des jeweiligen Projekts. Jede Karte verlinkt Repository und letztes Release; eine nicht gemessene Metrik bleibt ausstehend und wird niemals geschätzt.",
      clone: "git clone",
    },
    demos: {
      problem: "Problem",
      approach: "Was es tut",
      features: "Kernfunktionen",
      stack: "Stack und warum",
      why: "Warum diese Wahl",
      media: "Demo",
      walkthrough: "Interaktiver Rundgang",
      repository: "Repository",
      latestRelease: "Letztes Release",
      note: "Auf dieser Seite wird keine Live-Anwendung und kein echtes Konto deployt. Jede interaktive Demo simuliert das veröffentlichte Release mit Beispieldaten und einer geführten Driver.js-Tour; echte Referenzaufnahmen und Repository-Links sind ebenfalls enthalten.",
    },
    skills: {
      note: "Eine Fähigkeit ist ein Werkzeug, mit dem ich etwas gebaut habe, keine Zahl. Wenn eine Technologie hier fehlt, beanspruche ich sie nicht.",
      expand: "Erweitern",
      collapse: "Einklappen",
      hint: "Klicke auf eine Terminal-Karte, um den Stack zu erkunden.",
    },
    experience: {
      note: "Die aktuelle Rolle ist mit einem gefüllten Knoten markiert. Die Timeline enthält nur, was ich in einem Interview erklären kann.",
    },
    contact: {
      direct: "Direkter Kontakt",
      social: "Social Links",
      write: "schreiben",
      open: "öffnen",
      read: "lesen",
      cvPending: "ausstehend",
      cvAvailable: "verfügbar",
      download: "herunterladen",
      cvNote:
        "Öffentliche PDFs auf Spanisch, Englisch und Deutsch (öffentliche Version ohne Ausweis, Adresse, Telefon oder Anhänge).",
      copyEmail: "E-Mail kopieren",
    },
    blog: {
      note: "Keine Füllbeiträge: Jede Notiz erscheint, sobald Artikel und interaktiver Rundgang fertig sind.",
      planned: "geplant",
    },
    notFound: {
      title: "nicht gefunden",
      body: "Diese Route existiert in der Adressleiste, nicht in diesem Terminal. Die Bereiche listet ls auf.",
      home: "cd ~",
    },
  },
};
