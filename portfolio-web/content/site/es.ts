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
      "Python (FastAPI, PostgreSQL, Docker) + Rust · Kotlin/Android · MCP e IA opcional",
    location: "Valencia, España · desde febrero 2027",
    availability:
      "Abierto a roles backend / backend-IA en España desde febrero de 2027, y a roles remotos en la UE.",
    email: CONTACT.email,
    quote:
      "Si no puedo reproducir una falla, no puedo prometer que esté corregida.",
    summary: [
      "Construyo APIs backend y sistemas de datos con Python (FastAPI, SQLAlchemy, PostgreSQL), y herramientas nativas con Rust y Kotlin/Android.",
      "Cuatro proyectos publicados: Fin (finanzas personales multiplataforma con sincronización propia), Aurea Studio (taller de audiolibros en escritorio con Rust), Áurea (audiolibros 100 % offline en Android) y OxideZap (cliente nativo de WhatsApp Web en Rust + GPUI).",
      "Me interesa la parte difícil: consistencia de datos, comportamiento local-first, rendimiento medido y código que otra persona pueda leer sin preguntarme nada. Diseño antes de codificar; CI desde el primer commit; métricas antes que adjetivos.",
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
      ...fact("fin"),
      kind: "Ecosistema de finanzas personales autoalojado",
      statusLabel: "Fase 1 · v0.1.4",
      pitch:
        "Tus finanzas personales en todos tus dispositivos, con sincronización propia y una VPS que se levanta con un comando.",
      description:
        "API FastAPI + PostgreSQL, PWA web, escritorio Tauri 2, Android Kotlin/Compose con SQLCipher y CLI + proxy MCP. Sync con change log autoritativo del servidor, outbox idempotente y conflictos explícitos; IA opcional con claves cifradas y Docker Compose para autoalojarlo.",
      metrics: [
        { label: "versión", value: "v0.1.4" },
        { label: "tests", value: "818" },
        { label: "rutas API", value: "42" },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/fin`,
          kind: "repository",
        },
        {
          label: "releases",
          href: `${CONTACT.github}/fin/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("aurea-studio"),
      kind: "Taller de audiolibros en escritorio con Rust",
      statusLabel: "M1–M8 · v1.12.0",
      pitch:
        "Prepara audiolibros EPUB y PDF en el escritorio con voces locales Piper, sin nube, y los entrega a Áurea.",
      description:
        "Workspace Rust con shell egui/eframe, importación EPUB/PDF con OCR opcional vía Poppler + Tesseract, voces locales Piper, biblioteca SQLite, cola reanudable, marcas por frase y exportación en bundle, M4B, MP3 u Ogg/Opus. CLI, UI y servidor MCP comparten el mismo pipeline en Linux, macOS y Windows.",
      metrics: [
        { label: "versión", value: "v1.12.0" },
        { label: "tests", value: "148" },
        { label: "plataformas", value: "3 SO" },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/aurea-studio`,
          kind: "repository",
        },
        {
          label: "releases",
          href: `${CONTACT.github}/aurea-studio/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("aurea"),
      kind: "Lector de audiolibros offline en Android",
      statusLabel: "v1.5.5",
      pitch:
        "Convierte EPUB y PDF en audiolibros 100 % offline en Android con read-along por frase.",
      description:
        "App nativa en Kotlin + Jetpack Compose: importa EPUB/PDF o bundles de Aurea Studio, sintetiza en el dispositivo con voces Piper/sherpa-onnx en español y reproduce Ogg/Opus con marcas por frase. Biblioteca Room, descarga de voces verificada por checksum, exportación M4B y sin red para convertir o reproducir.",
      metrics: [
        { label: "versión", value: "v1.5.5" },
        { label: "tests", value: "947" },
        { label: "tamaño", value: "15.97 MB/h" },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/aurea`,
          kind: "repository",
        },
        {
          label: "releases",
          href: `${CONTACT.github}/aurea/releases/latest`,
          kind: "download",
        },
      ],
      period: "2026",
    },
    {
      ...fact("oxidezap"),
      kind: "Cliente nativo de WhatsApp Web para Linux",
      statusLabel: "v0.1.8",
      pitch:
        "Cliente de escritorio ligero de WhatsApp Web para Linux, hecho en Rust y GPUI, sin Electron.",
      description:
        "Shell nativo en Rust + GPUI sobre WebKitGTK: ventanas aisladas multicuenta, bandeja, notificaciones, bloqueo de app, atajo global, proxy y actualizaciones firmadas. Sin Chromium ni Node.js embebidos; Linux X11/XWayland con releases Flatpak y AppImage.",
      metrics: [
        { label: "versión", value: "v0.1.8" },
        { label: "runtime", value: "Rust + GPUI" },
        { label: "motor", value: "WebKitGTK" },
      ],
      links: [
        {
          label: "repositorio",
          href: `${CONTACT.github}/oxidezap`,
          kind: "repository",
        },
        {
          label: "releases",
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
      statusLabel: "Fase 1 · v0.1.4",
      pitch:
        "Finanzas personales autoalojadas con sincronización propia y una VPS que se levanta con un comando.",
      problem:
        "Cuentas, suscripciones, presupuestos y saldos multicurrency viven en apps y planillas distintas; los agregadores bancarios exigen credenciales y confianza en la nube.",
      features: [
        {
          title: "Libro contable unificado",
          detail:
            "Cuentas, transacciones, categorías, suscripciones, presupuestos, metas, informes y pronóstico de caja en un solo lugar.",
        },
        {
          title: "Sincronización offline-first",
          detail:
            "Change log autoritativo del servidor con outbox, push idempotente, cursor de pull monótono y resolución explícita de conflictos.",
        },
        {
          title: "IA e importación opcionales",
          detail:
            "Importación CSV/PDF con OCR, captura de recibos y gateway de IA opcional con claves cifradas y límites de costo.",
        },
      ],
      stack: [
        {
          name: "FastAPI + PostgreSQL",
          why: "API async tipada, migraciones e integridad transaccional para dinero en unidades menores enteras.",
        },
        {
          name: "React PWA + Tauri 2",
          why: "Una sola UI TypeScript corre en navegador y escritorio; Tauri suma shell nativo Rust, espejo SQLite y llavero del SO.",
        },
        {
          name: "Kotlin / Jetpack Compose",
          why: "Cliente Android nativo con Room, WorkManager y SQLCipher para mantener cifrados los datos locales.",
        },
        {
          name: "Docker Compose + Caddy",
          why: "Un comando levanta API, web, PostgreSQL, TLS y backups programados en una VPS autoalojada.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/fin-demo.mp4",
          poster: "/demos/fin-dashboard.jpg",
          alt: "Recorrido de la demo de Fin con datos semilla",
          caption: "Recorrido de 59 segundos de la build Fase 1 publicada (v0.1.4).",
        },
        {
          kind: "image",
          src: "/demos/fin-dashboard.jpg",
          width: 900,
          height: 858,
          alt: "Dashboard de Fin con cuentas semilla y flujo de caja",
          caption: "Dashboard con cuentas semilla, saldos y flujo de caja mensual.",
        },
        {
          kind: "image",
          src: "/demos/fin-mobile.jpg",
          width: 390,
          height: 844,
          alt: "Dashboard móvil de Fin",
          caption: "El mismo libro contable en el cliente Android.",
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
        "Taller de audiolibros en escritorio con Rust: voces locales Piper, marcas por frase y exportación a Áurea.",
      problem:
        "Preparar audiolibros EPUB/PDF en el teléfono es lento, gasta batería y vuelve incómodos la previsualización de voces y la edición de capítulos.",
      features: [
        {
          title: "Importar y corregir",
          detail:
            "Importación EPUB y PDF de texto, OCR opcional para escaneos, edición de capítulos/frases y diccionario de pronunciación.",
        },
        {
          title: "Pipeline TTS local",
          detail:
            "Voces Piper, conversión reanudable y por lotes, Ogg/Opus con FFmpeg, vista de onda y audio de fondo.",
        },
        {
          title: "Exportar para Áurea",
          detail:
            "Bundle con marcas por frase, M4B o MP3 y sidecars Android; CLI, UI de escritorio y MCP comparten el pipeline.",
        },
      ],
      stack: [
        {
          name: "Rust workspace",
          why: "Un núcleo compartido para CLI, UI y MCP con parseo determinista, concurrencia segura y binarios nativos en tres SO.",
        },
        {
          name: "egui / eframe",
          why: "Shell de escritorio immediate-mode elegido tras la prueba de GPUI (ADR 0004) por builds cross-platform estables y tests visuales.",
        },
        {
          name: "Piper + FFmpeg",
          why: "TTS neuronal offline y codificación Ogg/Opus/M4B probada; convertir nunca requiere cuenta en la nube ni red.",
        },
        {
          name: "SQLite + rmcp",
          why: "Biblioteca y estado de trabajos local sin daemon, más un servidor MCP que reutiliza la misma capa de servicios.",
        },
      ],
      media: [
        {
          kind: "video",
          src: "/demos/aurea-studio-demo.mp4",
          poster: "/demos/aurea-studio-library.png",
          alt: "Demo de escritorio de Aurea Studio",
          caption: "Demo de 60 segundos de la build de escritorio v1.12.0 publicada.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-library.png",
          width: 1000,
          height: 660,
          alt: "Biblioteca de Aurea Studio",
          caption: "Biblioteca con libros, capítulos, voces y estado de conversión.",
        },
        {
          kind: "image",
          src: "/demos/aurea-studio-settings.png",
          width: 1000,
          height: 660,
          alt: "Ajustes de Aurea Studio",
          caption: "Ajustes de carpetas, valores por defecto, temas, audio de fondo y escala de UI.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea-studio",
      releaseHref: "https://github.com/artur282/aurea-studio/releases/latest",
    },
    {
      id: "aurea",
      name: "Áurea",
      statusLabel: "v1.5.5",
      pitch: "Audiolibros offline en Android con read-along por frase.",
      problem:
        "Leer viajando u ocupado es difícil; el TTS en la nube necesita red y cuenta, y el teléfono es lento para conversiones largas por lotes.",
      features: [
        {
          title: "Importar lo que tengas",
          detail:
            "EPUB/PDF vía SAF o bundle de Aurea Studio, con limpieza de PDF y OCR opcional para páginas escaneadas.",
        },
        {
          title: "TTS en el dispositivo",
          detail:
            "Voces Piper/sherpa-onnx en español descargadas con verificación SHA-256; la conversión es 100 % offline.",
        },
        {
          title: "Reproductor read-along",
          detail:
            "Resaltado por frase, temporizador al fin de frase, velocidad, marcadores, exportación M4B y biblioteca Room.",
        },
      ],
      stack: [
        {
          name: "Kotlin + Jetpack Compose",
          why: "UI Android nativa con Material 3 y acceso directo a SAF, Media3 y servicios en segundo plano.",
        },
        {
          name: "Room + WorkManager",
          why: "Biblioteca persistente y conversión reanudable en segundo plano que sobrevive la muerte del proceso.",
        },
        {
          name: "sherpa-onnx + Piper",
          why: "Voces VITS/Piper int8 dentro del proceso mantienen la síntesis privada e independiente de servidores.",
        },
        {
          name: "Media3 + Ogg/Opus",
          why: "Audio por capítulos de bajo bitrate medido en 15.97 MB/h, con marcas por frase y reproducción en fondo.",
        },
      ],
      media: [
        {
          kind: "image",
          src: "/demos/aurea-library.jpg",
          width: 480,
          height: 1256,
          alt: "Pantalla de biblioteca de Áurea",
          caption: "Biblioteca con portadas, progreso, colecciones y continuar escuchando.",
        },
        {
          kind: "image",
          src: "/demos/aurea-readalong.jpg",
          width: 386,
          height: 1600,
          alt: "Reproductor read-along de Áurea",
          caption: "Reproductor read-along que resalta la frase actual mientras suena el audio.",
        },
        {
          kind: "image",
          src: "/demos/aurea-import.jpg",
          width: 412,
          height: 1600,
          alt: "Pantalla de importación y OCR de Áurea",
          caption: "Revisión de importación con limpieza de PDF y opciones de OCR.",
        },
      ],
      repoHref: "https://github.com/artur282/aurea",
      releaseHref: "https://github.com/artur282/aurea/releases/latest",
    },
    {
      id: "oxidezap",
      name: "OxideZap",
      statusLabel: "v0.1.8",
      pitch: "WhatsApp Web nativo para Linux en Rust + GPUI, sin Electron.",
      problem:
        "WhatsApp Web en una pestaña no tiene bandeja nativa, notificaciones, cuentas aisladas ni bloqueo de app; los wrappers Electron cargan otro navegador y Node.",
      features: [
        {
          title: "Cuentas aisladas",
          detail:
            "Una ventana GPUI y un almacén WebKit por cuenta, con contadores de no leídos y tema o zoom por cuenta.",
        },
        {
          title: "Shell de escritorio nativo",
          detail:
            "Bandeja, notificaciones, bloqueo de app, atajo global, paleta de comandos, proxy y modos de bajo consumo o ahorro de batería.",
        },
        {
          title: "Empaquetado y updates",
          detail:
            "Flatpak, AppImage y actualizaciones verificadas con SHA-256, más un smoke test del overlay X11/WebKit.",
        },
      ],
      stack: [
        {
          name: "Rust + GPUI",
          why: "Chrome nativo renderizado por GPU en un solo código Rust; sin Electron, Node ni Chromium embebido.",
        },
        {
          name: "WebKitGTK",
          why: "Reutiliza el motor web que ya viene en Linux y aísla WhatsApp Web del shell nativo.",
        },
        {
          name: "X11 / XWayland",
          why: "Objetivo Linux-first explícito para gestión de ventanas, bandeja, notificaciones y el smoke test del overlay.",
        },
        {
          name: "Flatpak + AppImage",
          why: "Paquetes Linux instalables por usuario con artefactos de release reproducibles y verificación de checksum.",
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
      id: "native",
      category: "Escritorio y móvil nativo",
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
      impact:
        "Decisiones de arquitectura y requisitos de producto, con code reviews y mentoría técnica en un equipo activo.",
      stack: ["Arquitectura", "Requisitos", "Code review", "Mentoría", "Datos"],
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
      impact:
        "APIs REST y modelado de datos en PostgreSQL; integración Odoo y automatizaciones RAG (~360 commits internos).",
      stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker", "Odoo", "RAG"],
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
      impact:
        "Diagnóstico de conectividad, soporte a usuarios y documentación de casos para un servicio de telecomunicaciones.",
      stack: ["Redes", "Diagnóstico", "Soporte", "Documentación"],
      bullets: [
        "Diagnostiqué incidencias de conectividad y servicio; di soporte a usuarios finales, configuré equipos y documenté casos.",
      ],
    },
  ],
  evidence: [
    {
      value: "818",
      label: "tests automatizados en Fin",
      detail: "API, CLI, web, Android JVM y escritorio; suite documentada en el repositorio.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "42",
      label: "rutas OpenAPI en Fin",
      detail: "Contrato versionado y probado contra PostgreSQL real.",
      href: "https://github.com/artur282/fin",
    },
    {
      value: "148 / 947",
      label: "tests en Aurea Studio y Áurea",
      detail: "Rust/egui y Kotlin/Compose; pipeline de audiolibros offline.",
      href: "https://github.com/artur282/aurea-studio",
    },
    {
      value: "4",
      label: "releases públicas verificables",
      detail: "Fin v0.1.4 · Aurea Studio v1.12.0 · Áurea v1.5.5 · OxideZap v0.1.8.",
      href: "https://github.com/artur282",
    },
  ],
  posts: [
    {
      id: "fin-sync",
      title: "Sincronización autoritativa: outbox, idempotencia y conflictos",
      summary:
        "Cómo Fin mantiene honestos a los clientes offline con un change log, idempotencia por mutation_id y resolución explícita de conflictos en lugar de CRDT.",
      status: "published",
      noteId: "fin-sync",
      date: "Diciembre 2026",
      tags: ["FastAPI", "sync", "PostgreSQL"],
    },
    {
      id: "fin-hybrid-search",
      title: "Búsqueda híbrida para RAG: recuperar antes de generar",
      summary:
        "Por qué Fin combina coincidencia léxica, vectores y filtros antes de llamar al modelo, y cómo evalúa el recuperador con casos reproducibles.",
      status: "published",
      noteId: "fin-hybrid-search",
      date: "Diciembre 2026",
      tags: ["RAG", "pgvector", "PostgreSQL"],
    },
    {
      id: "aurea-audiobooks",
      title: "Audiolibros offline de extremo a extremo: Áurea + Aurea Studio",
      summary:
        "Cómo Áurea sintetiza audiolibros en Android con Piper y cómo Aurea Studio prepara el mismo bundle en escritorio, con marcas por frase y sin nube.",
      status: "published",
      noteId: "aurea-audiobooks",
      date: "Diciembre 2026",
      tags: ["Rust", "Android", "TTS"],
    },
  ],
  sections: {
    welcome: {
      description:
        "Una terminal, no un folleto. Todo se navega por comando o por teclado.",
    },
    about: {
      description:
        "Ingeniero backend en Python y Rust, con apps nativas de Android y escritorio. Escribo el diseño antes que el código.",
    },
    projects: {
      description:
        "Cuatro proyectos con releases publicadas y READMEs verificados. Cada enlace apunta a algo que existe.",
    },
    demos: {
      description:
        "Cuatro demos interactivas: recorridos guiados paso a paso por el problema, el flujo, las funciones y el stack de cada aplicación, simuladas en el navegador sin apps en vivo.",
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
        "Dos posts técnicos planificados a partir de los proyectos publicados: la sincronización de Fin y el pipeline de audiolibros offline.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Ingeniero Backend e IA",
      description:
        "Portafolio en forma de terminal interactiva: ingeniería backend, IA, Rust y Android, con el estado real de cada proyecto.",
    },
    about: {
      title: "Sobre mí",
      description:
        "Ingeniero backend en Python y Rust con apps nativas de escritorio y Android: consistencia de datos, comportamiento local-first y rendimiento medido.",
    },
    projects: {
      title: "Proyectos",
      description:
        "Fin, Aurea Studio, Áurea y OxideZap: proyectos publicados con releases etiquetadas, capacidades verificadas y sin métricas inventadas.",
    },
    demos: {
      title: "Demos",
      description:
        "Cuatro demos interactivas con recorridos guiados paso a paso por el problema, el flujo, las funciones y el stack de cada aplicación, simuladas en el navegador sin apps en vivo.",
    },
    skills: {
      title: "Habilidades",
      description:
        "Las herramientas de backend, nativo, datos, IA e infraestructura con las que están construidos los proyectos del sitio.",
    },
    experience: {
      title: "Experiencia",
      description:
        "Trabajo backend en CEDTEC y soporte técnico en CANTV, con foco en APIs, datos y sistemas confiables.",
    },
    contact: {
      title: "Contacto",
      description:
        "Email, GitHub y LinkedIn. Abierto a roles backend y backend-IA en España desde febrero de 2027 y en remoto para la UE.",
    },
    blog: {
      title: "Blog",
      description:
        "Tres notas técnicas interactivas sobre sincronización, búsqueda híbrida y el pipeline de audiolibros offline.",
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
      demo: "demo",
      email: "email",
      location: "ubicación",
      availability: "disponibilidad",
      cv: "CV",
      language: "idioma",
    },
    welcome: {
      now: "ahora",
      building: "Publicado: Fin · Aurea Studio · Áurea · OxideZap",
      basedIn: "ubicado en",
      focus: "foco",
      focusValue: "Backend · Rust · Android · MCP",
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
        "Mantengo cuatro repositorios publicados con releases etiquetadas: Fin, Aurea Studio, Áurea y OxideZap. Cada uno documenta su estado real, sus pruebas y sus limitaciones.",
      focus: "Foco actual",
      focusBody:
        "Trabajo open source con resultados medidos. Cada proyecto cierra con README, ADRs y números que un revisor puede reproducir.",
    },
    projects: {
      previousWork: "trabajo previo",
      metricsNote:
        "Los números salen del README de cada proyecto. Cada tarjeta enlaza al repositorio y a la última release; una métrica sin medir queda pendiente y nunca se estima.",
      clone: "git clone",
    },
    demos: {
      problem: "Problema",
      approach: "Qué hace",
      features: "Funcionalidades clave",
      stack: "Stack y por qué",
      why: "Por qué esta elección",
      media: "Demo",
      walkthrough: "Recorrido interactivo",
      repository: "Repositorio",
      latestRelease: "Última release",
      note: "En este sitio no se despliega ninguna aplicación ni cuenta real. Cada demo interactiva simula la release publicada con datos de ejemplo y un recorrido guiado con Driver.js; también incluye capturas reales y enlaces al repositorio.",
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
        "PDFs públicos en español, inglés y alemán (versión pública sin cédula, dirección, teléfono ni anexos).",
      copyEmail: "Copiar email",
    },
    blog: {
      note: "Sin posts de relleno: cada nota aparece cuando el artículo y su recorrido interactivo están terminados.",
      planned: "planificado",
    },
    notFound: {
      title: "no encontrado",
      body: "Esa ruta existe en la barra de direcciones, no en esta terminal. Las secciones se listan con ls.",
      home: "cd ~",
    },
  },
};
