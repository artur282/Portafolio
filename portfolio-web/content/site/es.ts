import {
  CONTACT,
  CV_FILES,
  PROJECT_FACTS,
  SKILL_COMMANDS,
  SKILL_ITEMS,
} from "@/content/shared";
import type { SiteContent } from "@/content/types";

const fact = (id: string) => PROJECT_FACTS[id];

export const es: SiteContent = {
  locale: "es",
  profile: {
    name: CONTACT.name,
    handle: CONTACT.handle,
    role: "Ingeniero Backend e IA",
    headline:
      "Python (FastAPI, PostgreSQL, Docker) + Rust · RAG y búsqueda híbrida",
    location: "Valencia, España · desde febrero 2027",
    availability:
      "Abierto a roles backend / backend-IA en España desde febrero de 2027, y a roles remotos en la UE.",
    email: CONTACT.email,
    photo: "/images/luis-cruz.jpg",
    quote:
      "Prefiero un sistema medido y aburrido a una demo brillante que no sobrevive a una auditoría.",
    summary: [
      "Construyo APIs backend y sistemas de datos con Python (FastAPI, SQLAlchemy, PostgreSQL), y herramientas de sistema con Rust.",
      "Me interesa la parte difícil: aislamiento multi-tenant, consistencia de datos, rendimiento medido y código que otra persona pueda leer sin preguntarme nada.",
      "Diseño antes de codificar: esquema, contratos y trade-offs por escrito. CI desde el primer commit, tests de integración contra servicios reales y métricas antes que adjetivos.",
    ],
    workingStyle: [
      "Esquema, contratos y trade-offs escritos antes de la primera línea de código.",
      "CI desde el primer commit; tests de integración contra servicios reales, no mocks.",
      "Un número sin línea base es marketing. Si no está medido, no se publica.",
    ],
    languages: [
      { label: "Español", level: "nativo" },
      { label: "Inglés", level: "intermedio" },
      { label: "Alemán", level: "en progreso" },
    ],
    links: [
      { label: "github.com/artur282", href: CONTACT.github, kind: "profile" },
      { label: "linkedin.com/in/luis-c", href: CONTACT.linkedin, kind: "profile" },
      { label: "Hoja de ruta", href: CONTACT.hub, kind: "roadmap" },
    ],
    cv: CV_FILES,
  },
  projects: [
    {
      ...fact("caliber"),
      kind: "Laboratorio de calidad para búsqueda y RAG",
      statusLabel: "Plan publicado · 2026",
      pitch:
        "Un laboratorio de calidad para búsqueda y RAG: carga un corpus y preguntas de oro, ejecuta experimentos comparables y publica métricas reproducibles.",
      description:
        "El plan cubre recuperación textual, vectorial e híbrida detrás de un hash de configuración estable, con recall@5, recall@10, MRR y nDCG@10 en una consola de evidencia de una página. La demo de 60 segundos ejecutará tres configuraciones y mostrará la tabla.",
      metrics: [
        { label: "recall@5", value: null },
        { label: "recall@10", value: null },
        { label: "MRR", value: null },
        { label: "nDCG@10", value: null },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/Caliber`,
          kind: "repository",
        },
        {
          label: "wiki",
          href: `${CONTACT.github}/Caliber/wiki`,
          kind: "roadmap",
        },
      ],
      period: "Plan · 2026",
    },
    {
      ...fact("continuum"),
      kind: "Motor de ejecución durable",
      statusLabel: "Plan publicado · 2026",
      pitch:
        "Un motor de ejecución durable en Rust: workflows que sobreviven a caídas.",
      description:
        "El plan cubre un journal event-sourced, reintentos, timers durables, señales y efectos exactly-once verificados con tests de inyección de fallos. La demo de 60 segundos matará un worker a mitad del checkout y mostrará un solo cobro en el ledger.",
      metrics: [
        { label: "latencia p95", value: null },
        { label: "throughput", value: null },
        { label: "recuperación", value: null },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/Continuum`,
          kind: "repository",
        },
        {
          label: "wiki",
          href: `${CONTACT.github}/Continuum/wiki`,
          kind: "roadmap",
        },
      ],
      period: "Plan · 2026",
    },
    {
      ...fact("portslayer"),
      kind: "Utilidad de escritorio en Rust",
      statusLabel: "open source de soporte · releases publicadas",
      pitch: "Utilidad de escritorio para Linux que libera puertos.",
      description:
        "Un escáner de puertos con interfaz de bandeja del sistema, licencia MIT y releases publicadas.",
      metrics: [],
      links: [
        {
          label: "repositorio",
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
      category: "Lenguajes",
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
      category: "Datos",
      command: SKILL_COMMANDS.data,
      items: SKILL_ITEMS.data,
    },
    {
      id: "ai",
      category: "IA",
      command: SKILL_COMMANDS.ai,
      items: SKILL_ITEMS.ai,
    },
    {
      id: "infrastructure",
      category: "Infraestructura",
      command: SKILL_COMMANDS.infrastructure,
      items: SKILL_ITEMS.infrastructure,
    },
    {
      id: "practices",
      category: "Prácticas",
      command: SKILL_COMMANDS.practices,
      items: SKILL_ITEMS.practices,
    },
  ],
  experience: [
    {
      id: "alcaravan",
      company: "Sistemas Tecnológicos Alcaraván",
      role: "Analista",
      period: "sept 2025 — actualidad",
      location: "Venezuela",
      current: true,
      bullets: [
        "Colaboración directa en decisiones de arquitectura y definición de requisitos de producto, asegurando la escalabilidad del software.",
        "Ejecución de code reviews y mentoría técnica para garantizar código limpio y mantenible.",
        "Resolución de problemas complejos y cuellos de botella en flujos de datos y lógica de negocio.",
      ],
    },
    {
      id: "cedtec",
      company: "CEDTEC — Centro de Desarrollo Tecnológico",
      role: "Desarrollador Backend / Arquitecto de desarrollo",
      period: "nov 2024 — ago 2025",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      bullets: [
        "Diseñé y construí APIs REST con Python y FastAPI, usando SQLAlchemy async sobre PostgreSQL.",
        "Responsable del modelado de datos y la optimización de consultas: índices, planes de ejecución y migraciones versionadas.",
        "Contenerización de servicios con Docker para entornos reproducibles.",
        "Integración de Odoo ERP con módulos personalizados para procesos académicos y administrativos (~360 commits en el repositorio interno).",
        "Automatizaciones con IA (RAG) y mantenimiento de los repositorios internos del equipo.",
      ],
    },
    {
      id: "cantv",
      company: "CANTV — Compañía Anónima Nacional Teléfonos de Venezuela",
      role: "Soporte técnico",
      period: "mar 2024 — jun 2024",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      bullets: [
        "Diagnostiqué incidencias de conectividad y servicio; di soporte a usuarios finales, configuré equipos y documenté casos.",
      ],
    },
    {
      id: "siembra",
      company: "Siembra TV",
      role: "Técnico de master",
      period: "2020",
      location: "Venezuela",
      current: false,
      bullets: [
        "Operé el master de emisión: control de continuidad y de la señal.",
      ],
    },
  ],
  posts: [
    {
      id: "caliber-lab",
      title: "Construir un laboratorio reproducible de evaluación RAG",
      summary:
        "Por qué la misma configuración debe dar los mismos números, y cómo Caliber convierte experimentos de recuperación en evidencia en lugar de demos.",
      status: "planned",
      date: "Enero 2027",
      tags: ["RAG", "evaluación", "reproducibilidad"],
    },
    {
      id: "continuum-journal",
      title: "Ejecución durable: un journal event-sourced en Rust",
      summary:
        "Recuperación tras caídas como propiedad del diseño, efectos exactly-once y qué pueden demostrar los tests de inyección de fallos.",
      status: "planned",
      date: "Enero 2027",
      tags: ["Rust", "durabilidad", "sistemas"],
    },
  ],
  sections: {
    welcome: {
      description:
        "Una terminal, no un folleto. Todo se navega por comando o por teclado.",
    },
    about: {
      description:
        "Ingeniero backend en Python y Rust. Escribo el diseño antes que el código.",
    },
    projects: {
      description:
        "Dos sistemas planificados y tres repositorios anteriores. Cada enlace apunta a algo que existe.",
    },
    skills: {
      description:
        "Herramientas con las que he construido, agrupadas por su lugar en un sistema. Sin barras de porcentaje.",
    },
    experience: {
      description: "Dónde he trabajado y qué he tenido realmente a mi cargo.",
    },
    contact: {
      description:
        "El camino más corto es el email. Sin formulario de contacto en el medio.",
    },
    blog: {
      description:
        "Dos posts técnicos, escritos después de medir los sistemas que describen.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Ingeniero Backend e IA",
      description:
        "Portafolio en forma de terminal interactiva: ingeniería backend e IA en Python y Rust, con el estado real de cada proyecto.",
    },
    about: {
      title: "Sobre mí",
      description:
        "Ingeniero backend en Python y Rust: aislamiento multi-tenant, consistencia de datos y rendimiento medido.",
    },
    projects: {
      title: "Proyectos",
      description:
        "Planes de Caliber y Continuum publicados, más trabajo open source anterior con capacidades verificadas y sin métricas inventadas.",
    },
    skills: {
      title: "Habilidades",
      description:
        "Las herramientas de backend, datos, IA e infraestructura con las que están construidos los proyectos del sitio.",
    },
    experience: {
      title: "Experiencia",
      description:
        "Trabajo backend en CEDTEC, soporte técnico en CANTV y control de master en Siembra TV.",
    },
    contact: {
      title: "Contacto",
      description:
        "Email, GitHub y LinkedIn. Abierto a roles backend y backend-IA en España desde febrero de 2027 y en remoto para la UE.",
    },
    blog: {
      title: "Blog",
      description:
        "Dos posts técnicos sobre evaluación RAG reproducible y ejecución durable en Rust, previstos para enero de 2027.",
    },
  },
  ui: {
    nav: {
      help: "help",
      clear: "clear",
      language: "Idioma",
      sections: "Secciones",
      skip: "Saltar a la terminal",
      command: "Comando",
      terminal: "Terminal interactiva",
      output: "Salida de la terminal",
    },
    status: {
      open: "abierto",
      online: "en línea",
      openToWork: "abierto a oportunidades",
      available: "disponible desde febrero de 2027",
      short: "España · feb 2027 · remoto UE",
    },
    sidebar: {
      status: "estado",
      basedIn: "ubicación",
      links: "enlaces",
      roleShort: "Backend e IA",
    },
    common: {
      pending: "pendiente",
      planned: "planificado",
      copy: "copiar",
      copied: "copiado",
      repository: "repositorio",
      roadmap: "hoja de ruta",
      email: "email",
      location: "ubicación",
      availability: "disponibilidad",
      cv: "CV",
      language: "idioma",
    },
    welcome: {
      now: "ahora",
      building: "Planificando Caliber + Continuum",
      basedIn: "ubicado en",
      focus: "foco",
      focusValue: "Backend · datos · RAG · Rust",
      measured: "Medido, no prometido",
      moving: "Mudanza a España · feb 2027",
      suggestedPath: "ruta sugerida",
      hint: "Escribe help para ver los comandos, ls para listar secciones y cd <sección> para navegar. Tab autocompleta; ↑ ↓ recorren el historial.",
      targetDate: "Diciembre 2026",
    },
    about: {
      howIWork: "Cómo trabajo",
      languages: "Idiomas",
      rightNow: "Ahora mismo",
      rightNowBody:
        "Publicando dos planes: un laboratorio de calidad para búsqueda y RAG, y un motor de ejecución durable en Rust. El código vendrá en fases pequeñas y verificables.",
      focus: "Foco actual",
      focusBody:
        "Trabajo open source con resultados medidos. Cada proyecto cierra con README, ADRs y números que un revisor puede reproducir.",
    },
    projects: {
      previousWork: "trabajo previo",
      metricsNote:
        "Los números se publican solo cuando el README del proyecto los tiene. Caliber y Continuum están en etapa de plan, así que sus métricas siguen marcadas como pendientes — nunca estimadas.",
      clone: "git clone",
    },
    skills: {
      note: "Una habilidad es una herramienta con la que he construido algo, no un número. Si una tecnología no está aquí, no la estoy reclamando.",
      expand: "Expandir",
      collapse: "Contraer",
      hint: "Haz clic en una tarjeta de terminal para explorar el stack.",
    },
    experience: {
      note: "El puesto actual se marca con un nodo relleno. La línea de tiempo conserva solo lo que puedo explicar en una entrevista.",
    },
    contact: {
      direct: "Contacto directo",
      social: "Redes",
      write: "escribir",
      open: "abrir",
      read: "leer",
      cvPending: "pendiente",
      cvAvailable: "disponible",
      download: "descargar",
      cvNote:
        "PDF en español disponible (versión pública sin cédula, dirección, teléfono ni anexos). Las versiones en inglés y alemán están pendientes.",
      copyEmail: "Copiar email",
    },
    blog: {
      note: "Sin posts de relleno: un título aparece cuando el artículo está escrito, y el enlace cuando se publica. Ambos están previstos para enero de 2027.",
      planned: "planificado",
    },
    notFound: {
      title: "no encontrado",
      body: "Esa ruta existe en la barra de direcciones, no en esta terminal. Las secciones se listan con ls.",
      home: "cd ~",
    },
  },
};
