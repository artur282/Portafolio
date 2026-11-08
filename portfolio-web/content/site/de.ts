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
      "Python (FastAPI, PostgreSQL, Docker) + Rust · RAG und hybride Suche",
    location: "Valencia, Spanien · ab Februar 2027",
    availability:
      "Offen für Backend-/Backend-KI-Rollen in Spanien ab Februar 2027 und für Remote-Rollen in der EU.",
    email: CONTACT.email,
    photo: "/images/luis-cruz.jpg",
    quote:
      "Lieber ein gemessenes, langweiliges System als eine glänzende Demo, die kein Audit übersteht.",
    summary: [
      "Ich baue Backend-APIs und Datensysteme mit Python (FastAPI, SQLAlchemy, PostgreSQL) und Systemtools mit Rust.",
      "Mich interessiert der schwierige Teil: Mandantentrennung, Datenkonsistenz, gemessene Performance und Code, den eine andere Person ohne Rückfragen lesen kann.",
      "Design vor Code: Schema, Verträge und Trade-offs schriftlich. CI ab dem ersten Commit, Integrationstests gegen echte Dienste und Messwerte statt Adjektive.",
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
      ...fact("caliber"),
      kind: "Qualitätslabor für Suche und RAG",
      statusLabel: "Plan veröffentlicht · 2026",
      pitch:
        "Ein Qualitätslabor für Suche und RAG: Korpus und Goldfragen laden, vergleichbare Experimente ausführen und reproduzierbare Metriken veröffentlichen.",
      description:
        "Der Plan umfasst Text-, Vektor- und Hybrid-Retrieval hinter einem stabilen Konfigurations-Hash, mit Recall@5, Recall@10, MRR und nDCG@10 in einer einseitigen Evidenzkonsole. Die 60-Sekunden-Demo wird drei Konfigurationen ausführen und die Tabelle zeigen.",
      metrics: [
        { label: "Recall@5", value: null },
        { label: "Recall@10", value: null },
        { label: "MRR", value: null },
        { label: "nDCG@10", value: null },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/Caliber`,
          kind: "repository",
        },
        {
          label: "Wiki",
          href: `${CONTACT.github}/Caliber/wiki`,
          kind: "roadmap",
        },
      ],
      period: "Plan · 2026",
    },
    {
      ...fact("continuum"),
      kind: "Durable Execution Engine",
      statusLabel: "Plan veröffentlicht · 2026",
      pitch:
        "Eine durable Execution Engine in Rust: Workflows, die Abstürze überleben.",
      description:
        "Der Plan umfasst ein event-sourced Journal, Retries, durable Timer, Signale und Exactly-once-Effekte, verifiziert durch Crash-Injection-Tests. Die 60-Sekunden-Demo wird einen Worker mitten im Checkout töten und genau eine Buchung im Ledger zeigen.",
      metrics: [
        { label: "p95-Latenz", value: null },
        { label: "Durchsatz", value: null },
        { label: "Recovery-Zeit", value: null },
      ],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/Continuum`,
          kind: "repository",
        },
        {
          label: "Wiki",
          href: `${CONTACT.github}/Continuum/wiki`,
          kind: "roadmap",
        },
      ],
      period: "Plan · 2026",
    },
    {
      ...fact("portslayer"),
      kind: "Rust-Desktop-Tool",
      statusLabel: "begleitendes Open Source · veröffentlichte Releases",
      pitch: "Linux-Desktop-Tool, das Ports freigibt.",
      description:
        "Ein Portscanner mit System-Tray-Oberfläche, MIT-Lizenz und veröffentlichten Releases.",
      metrics: [],
      links: [
        {
          label: "Repository",
          href: `${CONTACT.github}/PortSlayer`,
          kind: "repository",
        },
      ],
      period: "2026",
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
      bullets: [
        "Konnektivitäts- und Service-Störungen diagnostiziert; Endnutzer unterstützt, Geräte konfiguriert und Fälle dokumentiert.",
      ],
    },
    {
      id: "siembra",
      company: "Siembra TV",
      role: "Master-Control-Techniker",
      period: "2020",
      location: "Venezuela",
      current: false,
      bullets: [
        "Master Control im Sendebetrieb bedient: Kontinuität und Signalsteuerung.",
      ],
    },
  ],
  posts: [
    {
      id: "caliber-lab",
      title: "Ein reproduzierbares RAG-Evaluierungslabor bauen",
      summary:
        "Warum dieselbe Konfiguration dieselben Zahlen bedeuten muss und wie Caliber Retrieval-Experimente in Evidenz statt in Demos verwandelt.",
      status: "planned",
      date: "Januar 2027",
      tags: ["RAG", "Evaluierung", "Reproduzierbarkeit"],
    },
    {
      id: "continuum-journal",
      title: "Durable Execution: ein event-sourced Journal in Rust",
      summary:
        "Crash-Recovery als Designeigenschaft, Exactly-once-Effekte und was Crash-Injection-Tests beweisen können.",
      status: "planned",
      date: "Januar 2027",
      tags: ["Rust", "Durability", "Systeme"],
    },
  ],
  sections: {
    welcome: {
      description:
        "Eine Terminal, keine Broschüre. Alles ist per Befehl oder Tastatur erreichbar.",
    },
    about: {
      description:
        "Backend-Entwickler mit Python und Rust. Ich schreibe das Design vor dem Code.",
    },
    projects: {
      description:
        "Zwei geplante Systeme und drei frühere Repositories. Jeder Link zeigt auf etwas, das existiert.",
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
        "Zwei technische Posts, geschrieben nachdem die beschriebenen Systeme gemessen sind.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Backend- & KI-Ingenieur",
      description:
        "Portfolio als interaktives Terminal: Backend- und KI-Engineering mit Python und Rust, mit dem echten Stand jedes Projekts.",
    },
    about: {
      title: "Über mich",
      description:
        "Backend-Entwickler mit Python und Rust: Mandantentrennung, Datenkonsistenz und gemessene Performance.",
    },
    projects: {
      title: "Projekte",
      description:
        "Caliber- und Continuum-Pläne veröffentlicht, dazu frühere Open-Source-Arbeit mit belegten Fähigkeiten und ohne erfundene Metriken.",
    },
    skills: {
      title: "Fähigkeiten",
      description:
        "Die Backend-, Daten-, KI- und Infrastruktur-Werkzeuge, mit denen die Projekte dieser Seite gebaut sind.",
    },
    experience: {
      title: "Erfahrung",
      description:
        "Backend-Arbeit bei CEDTEC, technischer Support bei CANTV und Master Control bei Siembra TV.",
    },
    contact: {
      title: "Kontakt",
      description:
        "E-Mail, GitHub und LinkedIn. Offen für Backend- und Backend-KI-Rollen in Spanien ab Februar 2027 und remote in der EU.",
    },
    blog: {
      title: "Blog",
      description:
        "Zwei technische Posts über reproduzierbare RAG-Evaluierung und durable Execution in Rust, geplant für Januar 2027.",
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
      pending: "ausstehend",
      planned: "geplant",
      copy: "kopieren",
      copied: "kopiert",
      repository: "Repository",
      roadmap: "Roadmap",
      email: "E-Mail",
      location: "Standort",
      availability: "Verfügbarkeit",
      cv: "CV",
      language: "Sprache",
    },
    welcome: {
      now: "jetzt",
      building: "Caliber + Continuum in Planung",
      basedIn: "Standort",
      focus: "Fokus",
      focusValue: "Backend · Daten · RAG · Rust",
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
        "Zwei Pläne veröffentlichen: ein Qualitätslabor für Suche und RAG und eine durable Execution Engine in Rust. Der Code folgt in kleinen, verifizierbaren Phasen.",
      focus: "Aktueller Fokus",
      focusBody:
        "Open-Source-Arbeit mit gemessenen Ergebnissen. Jedes Projekt endet mit README, ADRs und Zahlen, die eine Prüferin reproduzieren kann.",
    },
    projects: {
      previousWork: "frühere Arbeit",
      metricsNote:
        "Zahlen werden erst veröffentlicht, wenn das README des Projekts sie enthält. Caliber und Continuum sind in der Planungsphase, daher bleiben ihre Metriken als ausstehend markiert — niemals geschätzt.",
      clone: "git clone",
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
        "Spanisches PDF verfügbar (öffentliche Version ohne Ausweis, Adresse, Telefon oder Anhänge). Englische und deutsche Versionen sind ausstehend.",
      copyEmail: "E-Mail kopieren",
    },
    blog: {
      note: "Keine Platzhalter-Posts: Ein Titel erscheint, wenn der Artikel geschrieben ist, und der Link, wenn er veröffentlicht wird. Beides ist für Januar 2027 geplant.",
      planned: "geplant",
    },
    notFound: {
      title: "nicht gefunden",
      body: "Diese Route existiert in der Adressleiste, nicht in diesem Terminal. Die Bereiche listet ls auf.",
      home: "cd ~",
    },
  },
};
