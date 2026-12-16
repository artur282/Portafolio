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
    demo: string;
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
    openDemo: string;
    repository: string;
    releases: string;
    noMedia: string;
  };
  stack: {
    kicker: string;
    title: string;
    note: string;
  };
  experience: {
    kicker: string;
    title: string;
    current: string;
    note: string;
  };
  blog: {
    kicker: string;
    title: string;
    description: string;
    planned: string;
    note: string;
    read: string;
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
  map: {
    title: "Mapa del sistema",
    figure: "Fig. 00",
    core: "Núcleo",
    hint: "Elegí un módulo para recorrer el portafolio.",
    descriptions: {
      profile: "Principios de trabajo, enfoque y ficha profesional.",
      projects: "Cuatro sistemas publicados con arquitectura y métricas verificables.",
      demos: "Recorridos interactivos sobre las aplicaciones publicadas.",
      stack: "Herramientas agrupadas por su lugar en el sistema.",
      experience: "Trabajo, responsabilidades y decisiones técnicas.",
      blog: "Notas técnicas en preparación.",
      contact: "Email directo, enlaces y CV.",
    },
  },
  profile: {
    kicker: "01 / Perfil",
    sheetTitle: "Ficha profesional",
    focusLabel: "Enfoque",
    backgroundLabel: "Contexto",
    cvNote:
      "PDF público en español disponible. Las versiones en inglés y alemán están pendientes.",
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
    demo: "Abrir demo interactiva",
    cloneLabel: "Clonar",
    copied: "Comando copiado",
    copyFailed: "No se pudo copiar",
    noMedia: "Sin captura publicada; la demo interactiva recorre la app.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Probar antes de leer el código.",
    tabsLabel: "Demos interactivas",
    problem: "Problema",
    features: "Funcionalidades clave",
    stackWhy: "Stack y por qué",
    media: "Media de la release",
    openDemo: "Abrir demo interactiva",
    repository: "Repositorio",
    releases: "Última release",
    noMedia:
      "Esta demo no publica capturas; el recorrido interactivo muestra la app simulada.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Herramientas por su lugar en el sistema.",
    note: "Una tecnología entra acá cuando construí algo con ella. Sin porcentajes ni barras de progreso.",
  },
  experience: {
    kicker: "05 / Trayectoria",
    title: "Dónde trabajé y qué tuve a mi cargo.",
    current: "Actual",
    note: "Solo incluyo responsabilidades que puedo explicar en una entrevista.",
  },
  blog: {
    kicker: "06 / Notas",
    title: "Notas para explicar decisiones.",
    description:
      "Una nota técnica ya se puede recorrer en formato interactivo; el resto aparece cuando el texto está terminado.",
    planned: "En preparación",
    note: "Sin artículos de relleno: una entrada aparece cuando el artículo está terminado.",
    read: "Leer nota",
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
    cvNote:
      "PDF público en español disponible. Las versiones en inglés y alemán están pendientes.",
    download: "Descargar",
    pending: "Pendiente",
  },
  footer: {
    role: "Backend, datos y apps nativas.",
    note: "Dossier técnico · Prototipo local v2",
    backTop: "Volver arriba",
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
  map: {
    title: "System map",
    figure: "Fig. 00",
    core: "Core",
    hint: "Pick a module to explore the portfolio.",
    descriptions: {
      profile: "Working principles, focus and professional sheet.",
      projects: "Four published systems with architecture and verifiable metrics.",
      demos: "Interactive walkthroughs of the published applications.",
      stack: "Tools grouped by their role in the system.",
      experience: "Work, responsibilities and technical decisions.",
      blog: "Technical notes in progress.",
      contact: "Direct email, links and résumé.",
    },
  },
  profile: {
    kicker: "01 / Profile",
    sheetTitle: "Professional sheet",
    focusLabel: "Focus",
    backgroundLabel: "Background",
    cvNote: "Public PDF available in Spanish. English and German versions are pending.",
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
    demo: "Open interactive demo",
    cloneLabel: "Clone",
    copied: "Command copied",
    copyFailed: "Could not copy",
    noMedia: "No published screenshot; the interactive demo walks through the app.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Try before reading the code.",
    tabsLabel: "Interactive demos",
    problem: "Problem",
    features: "Key features",
    stackWhy: "Stack and why",
    media: "Release media",
    openDemo: "Open interactive demo",
    repository: "Repository",
    releases: "Latest release",
    noMedia:
      "This demo has no published screenshots; the interactive walkthrough shows the simulated app.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Tools by their role in the system.",
    note: "A technology belongs here when I built something with it. No percentages or progress bars.",
  },
  experience: {
    kicker: "05 / Experience",
    title: "Where I worked and what I owned.",
    current: "Current",
    note: "I only list responsibilities I can explain in an interview.",
  },
  blog: {
    kicker: "06 / Notes",
    title: "Notes that explain decisions.",
    description:
      "One technical note is already available as an interactive walkthrough; the rest appear once the text is finished.",
    planned: "In progress",
    note: "No filler posts: an entry appears once the article is finished.",
    read: "Read note",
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
    cvNote: "Public PDF available in Spanish. English and German versions are pending.",
    download: "Download",
    pending: "Pending",
  },
  footer: {
    role: "Backend, data and native apps.",
    note: "Technical dossier · Local prototype v2",
    backTop: "Back to top",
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
  map: {
    title: "Systemkarte",
    figure: "Fig. 00",
    core: "Kern",
    hint: "Wähle ein Modul, um das Portfolio zu erkunden.",
    descriptions: {
      profile: "Arbeitsprinzipien, Fokus und berufliches Profil.",
      projects: "Vier veröffentlichte Systeme mit Architektur und überprüfbaren Kennzahlen.",
      demos: "Interaktive Rundgänge durch die veröffentlichten Anwendungen.",
      stack: "Werkzeuge nach ihrer Rolle im System gruppiert.",
      experience: "Stationen, Verantwortung und technische Entscheidungen.",
      blog: "Technische Notizen in Vorbereitung.",
      contact: "Direkte E-Mail, Links und Lebenslauf.",
    },
  },
  profile: {
    kicker: "01 / Profil",
    sheetTitle: "Berufliches Profil",
    focusLabel: "Fokus",
    backgroundLabel: "Kontext",
    cvNote: "Öffentliches PDF auf Spanisch verfügbar. Englische und deutsche Versionen folgen.",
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
    demo: "Interaktive Demo öffnen",
    cloneLabel: "Klonen",
    copied: "Befehl kopiert",
    copyFailed: "Kopieren fehlgeschlagen",
    noMedia: "Kein veröffentlichter Screenshot; die interaktive Demo führt durch die App.",
  },
  demos: {
    kicker: "03 / Demos",
    title: "Ausprobieren, bevor der Code gelesen wird.",
    tabsLabel: "Interaktive Demos",
    problem: "Problem",
    features: "Kernfunktionen",
    stackWhy: "Stack und Begründung",
    media: "Release-Medien",
    openDemo: "Interaktive Demo öffnen",
    repository: "Repository",
    releases: "Letztes Release",
    noMedia:
      "Diese Demo veröffentlicht keine Screenshots; der interaktive Rundgang zeigt die simulierte App.",
  },
  stack: {
    kicker: "04 / Stack",
    title: "Werkzeuge nach ihrer Rolle im System.",
    note: "Eine Technologie steht hier, wenn ich damit etwas gebaut habe. Ohne Prozentwerte oder Fortschrittsbalken.",
  },
  experience: {
    kicker: "05 / Werdegang",
    title: "Wo ich gearbeitet und was ich verantwortet habe.",
    current: "Aktuell",
    note: "Ich nenne nur Aufgaben, die ich in einem Interview erklären kann.",
  },
  blog: {
    kicker: "06 / Notizen",
    title: "Notizen, die Entscheidungen erklären.",
    description:
      "Eine technische Notiz ist bereits als interaktiver Rundgang verfügbar; weitere folgen, sobald der Text fertig ist.",
    planned: "In Vorbereitung",
    note: "Keine Füllbeiträge: Ein Eintrag erscheint, sobald der Artikel fertig ist.",
    read: "Notiz lesen",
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
    cvNote: "Öffentliches PDF auf Spanisch verfügbar. Englische und deutsche Versionen folgen.",
    download: "Herunterladen",
    pending: "Ausstehend",
  },
  footer: {
    role: "Backend, Daten und native Apps.",
    note: "Technisches Dossier · Lokaler Prototyp v2",
    backTop: "Nach oben",
  },
};

export const PROTOTYPE_V2_COPY: Record<Locale, PrototypeV2Copy> = {
  es,
  en,
  de,
};
