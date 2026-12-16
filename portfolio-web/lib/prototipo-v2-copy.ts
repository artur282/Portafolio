import type { Locale } from "@/content/types";

export type PrototypeV2SectionKey =
  | "profile"
  | "projects"
  | "demos"
  | "stack"
  | "experience"
  | "blog"
  | "contact";

export interface PrototypeV2Copy {
  brand: {
    role: string;
  };
  nav: {
    menu: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
    contactCta: string;
    language: string;
    profile: string;
    projects: string;
    demos: string;
    stack: string;
    experience: string;
    blog: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    ctaProjects: string;
    ctaContact: string;
    ctaCv: string;
    scrollCue: string;
  };
  media: {
    expand: string;
    close: string;
  };
  map: {
    title: string;
    figure: string;
    core: string;
    hint: string;
    descriptions: Record<PrototypeV2SectionKey, string>;
  };
  profile: {
    kicker: string;
    sheetTitle: string;
    focusLabel: string;
    backgroundLabel: string;
    cvNote: string;
  };
  projects: {
    kicker: string;
    title: string;
    caseLabel: string;
    piecesTitle: string;
    piecesHint: string;
    stackLabel: string;
    metricsLabel: string;
    repo: string;
    releases: string;
    cloneLabel: string;
    copied: string;
    copyFailed: string;
    noMedia: string;
  };
  demos: {
    kicker: string;
    title: string;
    tabsLabel: string;
    problem: string;
    features: string;
    stackWhy: string;
    media: string;
    repository: string;
    releases: string;
    noMedia: string;
  };
  stack: {
    kicker: string;
    title: string;
    hint: string;
    note: string;
  };
  experience: {
    kicker: string;
    title: string;
    current: string;
    impactLabel: string;
    evidenceKicker: string;
    evidenceTitle: string;
    evidenceNote: string;
    sourceLabel: string;
    note: string;
  };
  blog: {
    kicker: string;
    title: string;
    description: string;
    planned: string;
    note: string;
    read: string;
    filterLabel: string;
    allFilter: string;
    archiveHint: string;
    resultsLabel: string;
    rssLabel: string;
    copyLink: string;
    linkCopied: string;
    copyFailed: string;
    shareLabel: string;
  };
  contact: {
    kicker: string;
    title: string;
    availabilityLabel: string;
    emailCta: string;
    copyEmail: string;
    copied: string;
    copyFailed: string;
    linksTitle: string;
    cvTitle: string;
    cvNote: string;
    download: string;
    pending: string;
  };
  footer: {
    role: string;
    note: string;
    backTop: string;
  };
  search: {
    open: string;
    placeholder: string;
    empty: string;
    hint: string;
    close: string;
    sectionsLabel: string;
    projectsLabel: string;
    notesLabel: string;
  };
}

export const PROTOTYPE_V2_SECTIONS: Record<Locale, PrototypeV2SectionKey[]> = {
  es: ["profile", "projects", "demos", "stack", "experience", "blog", "contact"],
  en: ["profile", "projects", "demos", "stack", "experience", "blog", "contact"],
  de: ["profile", "projects", "demos", "stack", "experience", "blog", "contact"],
};

const es: PrototypeV2Copy = {
  brand: { role: "Backend + IA" },
  nav: {
    menu: "Secciones",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    skip: "Saltar al contenido",
    contactCta: "Hablemos",
    language: "Idioma",
    profile: "Perfil",
    projects: "Proyectos",
    demos: "Demos",
    stack: "Stack",
    experience: "Trayectoria",
    blog: "Notas",
    contact: "Contacto",
  },
  hero: {
    eyebrow: "Portafolio técnico · Backend, datos y apps nativas",
    ctaProjects: "Ver proyectos",
    ctaContact: "Hablemos",
    ctaCv: "Descargar CV",
    scrollCue: "Bajá para recorrer el sistema",
  },
  media: {
    expand: "Ampliar imagen",
    close: "Cerrar imagen",
  },
  map: {
    title: "Mapa del sistema",
    figure: "Fig. 00",
    core: "Núcleo",
    hint: "Elegí un módulo para recorrer el portafolio.",
    descriptions: {
      profile: "Principios de trabajo, enfoque y ficha profesional.",
      projects: "Cuatro sistemas publicados con arquitectura y métricas verificables.",
      demos: "Medios de release y decisiones de producto de las aplicaciones publicadas.",
      stack: "Herramientas agrupadas por su lugar en el sistema.",
      experience: "Trabajo, responsabilidades y decisiones técnicas.",
      blog: "Tres notas técnicas interactivas para recorrer decisiones de arquitectura.",
      contact: "Email directo, enlaces y CV.",
    },
  },
  profile: {
    kicker: "01 / Perfil",
    sheetTitle: "Ficha profesional",
    focusLabel: "Enfoque",
    backgroundLabel: "Contexto",
    cvNote: "PDFs públicos en español, inglés y alemán.",
  },
  projects: {
    kicker: "02 / Proyectos",
    title: "Cuatro sistemas, cuatro decisiones.",
    caseLabel: "Caso",
    piecesTitle: "Arquitectura interactiva",
    piecesHint: "Pasá el puntero o enfocá una pieza para leer por qué está ahí.",
    stackLabel: "Stack principal",
    metricsLabel: "Métricas verificadas",
    repo: "Repositorio",
    releases: "Última release",
    cloneLabel: "Clonar",
    copied: "Comando copiado",
    copyFailed: "No se pudo copiar",
    noMedia: "Sin captura publicada todavía.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Probar antes de leer el código.",
    tabsLabel: "Demos interactivas",
    problem: "Problema",
    features: "Funcionalidades clave",
    stackWhy: "Stack y por qué",
    media: "Media de la release",
    repository: "Repositorio",
    releases: "Última release",
    noMedia: "Esta demo no publica capturas todavía.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Herramientas por su lugar en el sistema.",
    hint: "Elegí una tecnología para ver su animación y cómo trabaja dentro del sistema.",
    note: "Una tecnología entra acá cuando construí algo con ella. Sin porcentajes ni barras de progreso.",
  },
  experience: {
    kicker: "05 / Trayectoria",
    title: "Dónde trabajé y qué tuve a mi cargo.",
    current: "Actual",
    impactLabel: "Impacto",
    evidenceKicker: "Evidencia verificable",
    evidenceTitle: "Números públicos, no promesas.",
    evidenceNote:
      "Datos tomados de los README y releases de los repositorios; cada tarjeta enlaza a su fuente.",
    sourceLabel: "Abrir fuente",
    note: "Solo incluyo responsabilidades que puedo explicar en una entrevista.",
  },
  blog: {
    kicker: "06 / Notas",
    title: "Notas para explicar decisiones.",
    description:
      "Tres notas técnicas interactivas explican decisiones reales de sincronización, búsqueda híbrida y audiolibros offline.",
    planned: "En preparación",
    note: "Cada nota abre un recorrido con simulaciones acotadas; no hay artículos de relleno.",
    read: "Leer nota",
    filterLabel: "Filtrar por tecnología",
    allFilter: "Todas",
    archiveHint: "Elegí una etiqueta o abrí una nota; cada una tiene enlace directo.",
    resultsLabel: "notas",
    rssLabel: "RSS",
    copyLink: "Copiar enlace",
    linkCopied: "Enlace copiado",
    copyFailed: "No se pudo copiar",
    shareLabel: "Enlace de la nota",
  },
  contact: {
    kicker: "07 / Contacto",
    title: "¿Un proyecto para diseñar, construir o mejorar?",
    availabilityLabel: "Disponibilidad",
    emailCta: "Escribir un email",
    copyEmail: "Copiar email",
    copied: "Email copiado",
    copyFailed: "No se pudo copiar",
    linksTitle: "Redes y enlaces",
    cvTitle: "Currículum",
    cvNote: "PDFs públicos en español, inglés y alemán.",
    download: "Descargar",
    pending: "Pendiente",
  },
  footer: {
    role: "Backend, datos y apps nativas.",
    note: "Dossier técnico · Portafolio interactivo",
    backTop: "Volver arriba",
  },
  search: {
    open: "Buscar",
    placeholder: "Buscar secciones, proyectos o notas…",
    empty: "Sin resultados.",
    hint: "↑↓ para moverte · Enter para abrir · Esc para cerrar",
    close: "Cerrar buscador",
    sectionsLabel: "Secciones",
    projectsLabel: "Proyectos",
    notesLabel: "Notas",
  },
};

const en: PrototypeV2Copy = {
  brand: { role: "Backend + AI" },
  nav: {
    menu: "Sections",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    contactCta: "Let's talk",
    language: "Language",
    profile: "Profile",
    projects: "Projects",
    demos: "Demos",
    stack: "Stack",
    experience: "Experience",
    blog: "Notes",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Technical portfolio · Backend, data and native apps",
    ctaProjects: "View projects",
    ctaContact: "Let's talk",
    ctaCv: "Download résumé",
    scrollCue: "Scroll to explore the system",
  },
  media: {
    expand: "Enlarge image",
    close: "Close image",
  },
  map: {
    title: "System map",
    figure: "Fig. 00",
    core: "Core",
    hint: "Pick a module to explore the portfolio.",
    descriptions: {
      profile: "Working principles, focus and professional sheet.",
      projects: "Four published systems with architecture and verifiable metrics.",
      demos: "Release media and product decisions for the shipped applications.",
      stack: "Tools grouped by their role in the system.",
      experience: "Work, responsibilities and technical decisions.",
      blog: "Three interactive technical notes walking through architecture decisions.",
      contact: "Direct email, links and résumé.",
    },
  },
  profile: {
    kicker: "01 / Profile",
    sheetTitle: "Professional sheet",
    focusLabel: "Focus",
    backgroundLabel: "Background",
    cvNote: "Public PDFs in Spanish, English and German.",
  },
  projects: {
    kicker: "02 / Projects",
    title: "Four systems, four decisions.",
    caseLabel: "Case",
    piecesTitle: "Interactive architecture",
    piecesHint: "Hover or focus a piece to read why it is there.",
    stackLabel: "Core stack",
    metricsLabel: "Verified metrics",
    repo: "Repository",
    releases: "Latest release",
    cloneLabel: "Clone",
    copied: "Command copied",
    copyFailed: "Could not copy",
    noMedia: "No published screenshot yet.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Try before reading the code.",
    tabsLabel: "Interactive demos",
    problem: "Problem",
    features: "Key features",
    stackWhy: "Stack and why",
    media: "Release media",
    repository: "Repository",
    releases: "Latest release",
    noMedia: "This demo has no published screenshots yet.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Tools by their role in the system.",
    hint: "Pick a technology to see its own animation and how it works inside the system.",
    note: "A technology belongs here when I built something with it. No percentages or progress bars.",
  },
  experience: {
    kicker: "05 / Experience",
    title: "Where I worked and what I owned.",
    current: "Current",
    impactLabel: "Impact",
    evidenceKicker: "Verifiable evidence",
    evidenceTitle: "Public numbers, not promises.",
    evidenceNote:
      "Figures come from the repository READMEs and releases; every card links to its source.",
    sourceLabel: "Open source",
    note: "I only list responsibilities I can explain in an interview.",
  },
  blog: {
    kicker: "06 / Notes",
    title: "Notes that explain decisions.",
    description:
      "Three interactive technical notes explain real decisions in sync, hybrid retrieval and offline audiobooks.",
    planned: "In progress",
    note: "Each note opens an interactive walkthrough with bounded simulations; no filler articles.",
    read: "Read note",
    filterLabel: "Filter by technology",
    allFilter: "All",
    archiveHint: "Pick a tag or open a note; each one has a direct link.",
    resultsLabel: "notes",
    rssLabel: "RSS",
    copyLink: "Copy link",
    linkCopied: "Link copied",
    copyFailed: "Could not copy",
    shareLabel: "Note link",
  },
  contact: {
    kicker: "07 / Contact",
    title: "A project to design, build or improve?",
    availabilityLabel: "Availability",
    emailCta: "Send an email",
    copyEmail: "Copy email",
    copied: "Email copied",
    copyFailed: "Could not copy",
    linksTitle: "Links",
    cvTitle: "Résumé",
    cvNote: "Public PDFs in Spanish, English and German.",
    download: "Download",
    pending: "Pending",
  },
  footer: {
    role: "Backend, data and native apps.",
    note: "Technical dossier · Interactive portfolio",
    backTop: "Back to top",
  },
  search: {
    open: "Search",
    placeholder: "Search sections, projects or notes…",
    empty: "No results.",
    hint: "↑↓ to move · Enter to open · Esc to close",
    close: "Close search",
    sectionsLabel: "Sections",
    projectsLabel: "Projects",
    notesLabel: "Notes",
  },
};

const de: PrototypeV2Copy = {
  brand: { role: "Backend + KI" },
  nav: {
    menu: "Abschnitte",
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
    skip: "Zum Inhalt springen",
    contactCta: "Sprechen wir",
    language: "Sprache",
    profile: "Profil",
    projects: "Projekte",
    demos: "Demos",
    stack: "Stack",
    experience: "Werdegang",
    blog: "Notizen",
    contact: "Kontakt",
  },
  hero: {
    eyebrow: "Technisches Portfolio · Backend, Daten und native Apps",
    ctaProjects: "Projekte ansehen",
    ctaContact: "Sprechen wir",
    ctaCv: "Lebenslauf herunterladen",
    scrollCue: "Scrollen, um das System zu erkunden",
  },
  media: {
    expand: "Bild vergrößern",
    close: "Bild schließen",
  },
  map: {
    title: "Systemkarte",
    figure: "Fig. 00",
    core: "Kern",
    hint: "Wähle ein Modul, um das Portfolio zu erkunden.",
    descriptions: {
      profile: "Arbeitsprinzipien, Fokus und berufliches Profil.",
      projects: "Vier veröffentlichte Systeme mit Architektur und überprüfbaren Kennzahlen.",
      demos: "Release-Medien und Produktentscheidungen der veröffentlichten Anwendungen.",
      stack: "Werkzeuge nach ihrer Rolle im System gruppiert.",
      experience: "Stationen, Verantwortung und technische Entscheidungen.",
      blog: "Drei interaktive technische Notizen zu Architekturentscheidungen.",
      contact: "Direkte E-Mail, Links und Lebenslauf.",
    },
  },
  profile: {
    kicker: "01 / Profil",
    sheetTitle: "Berufliches Profil",
    focusLabel: "Fokus",
    backgroundLabel: "Kontext",
    cvNote: "Öffentliche PDFs auf Spanisch, Englisch und Deutsch.",
  },
  projects: {
    kicker: "02 / Projekte",
    title: "Vier Systeme, vier Entscheidungen.",
    caseLabel: "Fall",
    piecesTitle: "Interaktive Architektur",
    piecesHint:
      "Mit dem Zeiger über einen Baustein fahren oder fokussieren, um die Begründung zu lesen.",
    stackLabel: "Kern-Stack",
    metricsLabel: "Überprüfte Kennzahlen",
    repo: "Repository",
    releases: "Letztes Release",
    cloneLabel: "Klonen",
    copied: "Befehl kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    noMedia: "Noch kein veröffentlichter Screenshot.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Ausprobieren, bevor der Code gelesen wird.",
    tabsLabel: "Interaktive Demos",
    problem: "Problem",
    features: "Kernfunktionen",
    stackWhy: "Stack und Begründung",
    media: "Release-Medien",
    repository: "Repository",
    releases: "Letztes Release",
    noMedia: "Diese Demo veröffentlicht noch keine Screenshots.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Werkzeuge nach ihrer Rolle im System.",
    hint: "Wähle eine Technologie, um ihre eigene Animation und ihre Rolle im System zu sehen.",
    note: "Eine Technologie steht hier, wenn ich damit etwas gebaut habe. Ohne Prozentwerte oder Fortschrittsbalken.",
  },
  experience: {
    kicker: "05 / Werdegang",
    title: "Wo ich gearbeitet und was ich verantwortet habe.",
    current: "Aktuell",
    impactLabel: "Wirkung",
    evidenceKicker: "Nachprüfbare Evidenz",
    evidenceTitle: "Öffentliche Zahlen statt Versprechen.",
    evidenceNote:
      "Zahlen aus den READMEs und Releases der Repositories; jede Karte verlinkt ihre Quelle.",
    sourceLabel: "Quelle öffnen",
    note: "Ich nenne nur Aufgaben, die ich in einem Interview erklären kann.",
  },
  blog: {
    kicker: "06 / Notizen",
    title: "Notizen, die Entscheidungen erklären.",
    description:
      "Drei interaktive technische Notizen erklären reale Entscheidungen zu Synchronisierung, hybridem Retrieval und Offline-Hörbüchern.",
    planned: "In Vorbereitung",
    note: "Jede Notiz öffnet einen Rundgang mit klar begrenzten Simulationen; keine Füllartikel.",
    read: "Notiz lesen",
    filterLabel: "Nach Technologie filtern",
    allFilter: "Alle",
    archiveHint: "Wähle ein Tag oder öffne eine Notiz; jede hat einen direkten Link.",
    resultsLabel: "Notizen",
    rssLabel: "RSS",
    copyLink: "Link kopieren",
    linkCopied: "Link kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    shareLabel: "Notiz-Link",
  },
  contact: {
    kicker: "07 / Kontakt",
    title: "Ein Projekt zu entwerfen, zu bauen oder zu verbessern?",
    availabilityLabel: "Verfügbarkeit",
    emailCta: "E-Mail schreiben",
    copyEmail: "E-Mail kopieren",
    copied: "E-Mail kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    linksTitle: "Links",
    cvTitle: "Lebenslauf",
    cvNote: "Öffentliche PDFs auf Spanisch, Englisch und Deutsch.",
    download: "Herunterladen",
    pending: "Ausstehend",
  },
  footer: {
    role: "Backend, Daten und native Apps.",
    note: "Technisches Dossier · Interaktives Portfolio",
    backTop: "Nach oben",
  },
  search: {
    open: "Suchen",
    placeholder: "Abschnitte, Projekte oder Notizen suchen…",
    empty: "Keine Ergebnisse.",
    hint: "↑↓ bewegen · Enter öffnen · Esc schließen",
    close: "Suche schließen",
    sectionsLabel: "Abschnitte",
    projectsLabel: "Projekte",
    notesLabel: "Notizen",
  },
};

export const PROTOTYPE_V2_COPY: Record<Locale, PrototypeV2Copy> = {
  es,
  en,
  de,
};
