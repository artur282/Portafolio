import type { Locale } from "@/content/types";

export type PrototypeV2ProjectId = "fin" | "aurea-studio" | "aurea" | "oxidezap";

export interface V2ArchitectureNodeCopy {
  title: string;
  detail: string;
}

export interface V2ArchitectureStepCopy {
  title: string;
  detail: string;
}

export interface V2ArchitectureProjectCopy {
  nodes: V2ArchitectureNodeCopy[];
  edges: string[];
  steps: V2ArchitectureStepCopy[];
}

export interface V2ExplorerCopy {
  hint: string;
  selectedLabel: string;
  connectionsLabel: string;
  stepLabel: string;
  previous: string;
  next: string;
  resetView: string;
}

export interface V2TourCopy {
  start: string;
  restart: string;
  progressText: string;
  next: string;
  previous: string;
  done: string;
  close: string;
  steps: {
    map: { title: string; description: string };
    profile: { title: string; description: string };
    architecture: { title: string; description: string };
    demos: { title: string; description: string };
    note: { title: string; description: string };
    contact: { title: string; description: string };
  };
}

export interface V2NoteCopy {
  badge: string;
  open: string;
  close: string;
  dialogLabel: string;
  readingTime: string;
  sourceLabel: string;
  simulationNote: string;
}

export interface V2SyncLabCopy {
  kicker: string;
  title: string;
  description: string;
  panelA: string;
  panelB: string;
  panelServer: string;
  steps: V2ArchitectureStepCopy[];
  scenario: {
    a: string;
    b: string;
    server: string;
  }[];
  duplicateBadge: string;
  conflictTitle: string;
  conflictServer: string;
  conflictLocal: string;
  chooseServer: string;
  chooseLocal: string;
  resolvedServer: string;
  resolvedLocal: string;
  simulationNote: string;
}

export interface V2RiveCopy {
  kicker: string;
  title: string;
  description: string;
  load: string;
  loading: string;
  pendingTitle: string;
  pendingBody: string;
  scenarioLabel: string;
  scenarios: string[];
  labels: {
    title: string;
    first: string;
    second: string;
    third: string;
  };
  valuesLabel: string;
  staticTitle: string;
  sampleNote: string;
}

export interface V2InteractionCopy {
  explorer: V2ExplorerCopy;
  projects: Record<PrototypeV2ProjectId, V2ArchitectureProjectCopy>;
  tour: V2TourCopy;
  note: V2NoteCopy;
  syncLab: V2SyncLabCopy;
  rive: V2RiveCopy;
}

const es: V2InteractionCopy = {
  explorer: {
    hint: "Elegí un nodo para leer su responsabilidad o seguí los pasos del recorrido.",
    selectedLabel: "Nodo seleccionado",
    connectionsLabel: "Conexiones",
    stepLabel: "Recorrido",
    previous: "Anterior",
    next: "Siguiente",
    resetView: "Centrar vista",
  },
  projects: {
    fin: {
      nodes: [
        {
          title: "Clientes",
          detail:
            "PWA web, escritorio Tauri y Android comparten la misma API. Cada cliente guarda un espejo local y una outbox para cambios pendientes.",
        },
        {
          title: "API FastAPI",
          detail:
            "Valida contratos y reglas de negocio antes de escribir. Las operaciones de dinero se resuelven en transacciones atómicas.",
        },
        {
          title: "PostgreSQL + change log",
          detail:
            "Conserva el libro contable y un registro ordenado de cambios. Ese change log es la fuente autoritativa para sincronizar.",
        },
        {
          title: "Sync idempotente",
          detail:
            "Cada mutación lleva un mutation_id: reintentar un push no duplica el efecto. El pull usa un cursor monótono y los conflictos se muestran.",
        },
      ],
      edges: ["peticiones", "transacciones", "change log"],
      steps: [
        {
          title: "Escribir en cualquier cliente",
          detail:
            "El cliente guarda la edición en su outbox local y la envía a la API cuando recupera conexión.",
        },
        {
          title: "Confirmar en el servidor",
          detail:
            "La API valida y persiste el cambio; PostgreSQL conserva el libro y el orden de los cambios.",
        },
        {
          title: "Converger sin duplicados",
          detail:
            "El sync replica cambios con idempotencia, avanza el cursor de cada cliente y expone conflictos en lugar de sobrescribir.",
        },
      ],
    },
    "aurea-studio": {
      nodes: [
        {
          title: "Importador EPUB/PDF",
          detail:
            "Extrae capítulos y frases del libro. Para PDF escaneados puede sumar OCR opcional con Poppler y Tesseract.",
        },
        {
          title: "Pipeline Rust",
          detail:
            "Coordina importación, edición de frases y trabajos en una cola reanudable. CLI, UI de escritorio y MCP comparten el mismo núcleo.",
        },
        {
          title: "Piper + SQLite",
          detail:
            "Sintetiza voz local con voces Piper y conserva biblioteca, preferencias y estado de cada trabajo en SQLite.",
        },
        {
          title: "Exportador Áurea",
          detail:
            "Empaqueta Ogg/Opus o M4B con marcas por frase y un bundle listo para importar en Áurea.",
        },
      ],
      edges: ["capítulos", "frases y trabajos", "audio"],
      steps: [
        {
          title: "Importar el libro",
          detail:
            "El importador separa capítulos y frases; el pipeline crea un trabajo reanudable en la cola.",
        },
        {
          title: "Sintetizar localmente",
          detail:
            "Piper genera audio con las voces instaladas y SQLite registra el avance sin depender de la nube.",
        },
        {
          title: "Empaquetar para Áurea",
          detail:
            "El exportador escribe Ogg/Opus o M4B con marcas por frase para continuar la lectura en Android.",
        },
      ],
    },
    aurea: {
      nodes: [
        {
          title: "Lector Jetpack Compose",
          detail:
            "Interfaz nativa con Media3 para reproducir, ajustar velocidad y resaltar la frase que se está leyendo.",
        },
        {
          title: "Importador de libros",
          detail:
            "Acepta EPUB, PDF o bundles de Aurea Studio y deja el texto organizado en frases para sintetizar.",
        },
        {
          title: "Motor TTS offline",
          detail:
            "Piper y sherpa-onnx sintetizan en el dispositivo. Las voces se descargan con verificación de checksum y se pueden usar sin red.",
        },
        {
          title: "Room + audio local",
          detail:
            "Room organiza biblioteca, voces y progreso; el audio Ogg/Opus y sus marcas permanecen en el dispositivo.",
        },
      ],
      edges: ["elige libro", "frases", "Ogg/Opus + marcas"],
      steps: [
        {
          title: "Elegir un libro",
          detail:
            "El usuario importa EPUB, PDF o un bundle; el importador separa el texto en frases.",
        },
        {
          title: "Sintetizar sin red",
          detail:
            "El motor TTS convierte las frases en audio local con las voces ya descargadas.",
        },
        {
          title: "Leer con seguimiento",
          detail:
            "Room y Media3 reproducen Ogg/Opus con marcas y resaltan la frase actual sin conexión.",
        },
      ],
    },
    oxidezap: {
      nodes: [
        {
          title: "Shell Rust + GPUI",
          detail:
            "Dibuja ventanas, bandeja, notificaciones y atajos globales con interfaz nativa en Rust.",
        },
        {
          title: "WebKitGTK",
          detail:
            "Renderiza WhatsApp Web en el webview del sistema, sin empaquetar Chromium ni Node.js.",
        },
        {
          title: "Cuentas aisladas",
          detail:
            "Cada cuenta usa su propio webview y almacenamiento para separar sesiones personal y laboral.",
        },
        {
          title: "Seguridad local",
          detail:
            "Bloqueo de app, proxy y permisos viven en el shell; Flatpak y AppImage distribuyen releases firmadas.",
        },
      ],
      edges: ["ventana nativa", "sesión aislada", "bloqueo y proxy"],
      steps: [
        {
          title: "Abrir la app",
          detail:
            "El shell Rust crea una ventana GPUI y aloja WhatsApp Web dentro de WebKitGTK.",
        },
        {
          title: "Separar cuentas",
          detail:
            "Cada cuenta corre en un webview aislado con su propio almacenamiento y sesión.",
        },
        {
          title: "Proteger y distribuir",
          detail:
            "El shell aplica bloqueo, atajos y proxy; las releases se publican como Flatpak y AppImage.",
        },
      ],
    },
  },
  tour: {
    start: "Recorrido guiado",
    restart: "Repetir recorrido",
    progressText: "Paso {{current}} de {{total}}",
    next: "Siguiente",
    previous: "Anterior",
    done: "Terminar",
    close: "Cerrar recorrido",
    steps: {
      map: {
        title: "Mapa del sistema",
        description:
          "Un núcleo conecta las siete secciones. Pasá por un nodo o elegilo para saltar a esa parte del dossier.",
      },
      profile: {
        title: "Perfil profesional",
        description:
          "Ficha y principios de trabajo: qué construyo, cómo lo verifico y qué decisiones puedo defender en una entrevista.",
      },
      architecture: {
        title: "Arquitectura interactiva",
        description:
          "Cada proyecto tiene un diagrama React Flow: seleccioná nodos o seguí los pasos para entender su flujo.",
      },
      demos: {
        title: "Demos",
        description:
          "Compará problema, funciones y decisiones de stack; abrí la demo simulada cuando quieras probar la aplicación.",
      },
      note: {
        title: "Nota interactiva en MDX",
        description:
          "La primera nota técnica combina texto MDX, un laboratorio de sincronización con Motion y una visualización Rive.",
      },
      contact: {
        title: "Contacto",
        description:
          "Email directo, enlaces y CV. El recorrido termina acá; podés volver arriba cuando quieras.",
      },
    },
  },
  note: {
    badge: "Disponible en MDX",
    open: "Abrir nota interactiva",
    close: "Cerrar nota",
    dialogLabel: "Nota técnica interactiva",
    readingTime: "5 min de lectura",
    sourceLabel: "Fuente",
    simulationNote: "Simulación didáctica con datos de ejemplo; no ejecuta la aplicación real.",
  },
  syncLab: {
    kicker: "Laboratorio de sincronización",
    title: "Seguí un cambio desde el cliente hasta el servidor",
    description:
      "Tres pasos para ver por qué un reintento no duplica gastos y por qué un conflicto se muestra en lugar de pisar datos.",
    panelA: "Cliente A",
    panelB: "Cliente B",
    panelServer: "Servidor",
    steps: [
      {
        title: "1 · Escribir sin conexión",
        detail:
          "Editá un gasto en el cliente A: queda en su outbox con un mutation_id. El servidor todavía no lo conoce.",
      },
      {
        title: "2 · Reintentar el push",
        detail:
          "Si la respuesta se pierde, el cliente reenvía el mismo mutation_id. El servidor reconoce el duplicado y mantiene un solo efecto.",
      },
      {
        title: "3 · Resolver un conflicto",
        detail:
          "Si el cliente edita sobre una versión vieja, el servidor responde conflicto. Elegí qué valor conservar; nada se sobrescribe en silencio.",
      },
    ],
    scenario: [
      {
        a: "Gasto 42 → outbox · m_42",
        b: "Aún muestra el valor anterior",
        server: "Sin cambios · cursor 107",
      },
      {
        a: "Reintento con el mismo m_42",
        b: "Espera el pull",
        server: "Secuencia 108 · un solo efecto",
      },
      {
        a: "Base 7 · propone 42",
        b: "Base 7 · espera",
        server: "Actual 8 · valor 50",
      },
    ],
    duplicateBadge: "Reintento ignorado: sin duplicados",
    conflictTitle: "Conflicto visible",
    conflictServer: "Valor del servidor: 50",
    conflictLocal: "Propuesta local: 42",
    chooseServer: "Conservar 50",
    chooseLocal: "Reenviar 42",
    resolvedServer: "Decisión registrada: se conserva 50 y el cliente actualiza su base.",
    resolvedLocal: "Decisión registrada: 42 se enviará como cambio nuevo desde la versión 8.",
    simulationNote: "Simulación didáctica; no modifica datos reales.",
  },
  rive: {
    kicker: "Visualización interactiva · Rive",
    title: "Variaciones mensuales del libro",
    description:
      "El panel usa data binding de Rive con datos de ejemplo. Probá tres escenarios para ver cómo cambian las categorías.",
    load: "Activar panel Rive",
    loading: "Cargando visualización...",
    pendingTitle: "Visualización bajo demanda",
    pendingBody:
      "El runtime y el archivo Rive se cargan recién al activar el panel para no sumar peso al inicio.",
    scenarioLabel: "Escenario",
    scenarios: ["Mes estable", "Suscripciones detectadas", "Ahorro automático"],
    labels: {
      title: "Fin · libro",
      first: "Ingresos",
      second: "Gastos",
      third: "Ahorro",
    },
    valuesLabel: "Variaciones de ejemplo",
    staticTitle: "Resumen estático del escenario",
    sampleNote: "Simulación con datos de ejemplo; no representa métricas del proyecto.",
  },
};

const en: V2InteractionCopy = {
  explorer: {
    hint: "Pick a node to read its responsibility or follow the walkthrough steps.",
    selectedLabel: "Selected node",
    connectionsLabel: "Connections",
    stepLabel: "Walkthrough",
    previous: "Previous",
    next: "Next",
    resetView: "Center view",
  },
  projects: {
    fin: {
      nodes: [
        {
          title: "Clients",
          detail:
            "Web PWA, Tauri desktop and Android share the same API. Each client keeps a local mirror and an outbox for pending changes.",
        },
        {
          title: "FastAPI",
          detail:
            "Validates contracts and business rules before writing. Money operations resolve inside atomic transactions.",
        },
        {
          title: "PostgreSQL + change log",
          detail:
            "Stores the ledger and an ordered record of changes. That change log is the authoritative source for sync.",
        },
        {
          title: "Idempotent sync",
          detail:
            "Every mutation carries a mutation_id: retrying a push never duplicates the effect. Pull uses a monotonic cursor and conflicts stay visible.",
        },
      ],
      edges: ["requests", "transactions", "change log"],
      steps: [
        {
          title: "Write from any client",
          detail:
            "The client stores the edit in its local outbox and sends it to the API when connectivity returns.",
        },
        {
          title: "Confirm on the server",
          detail:
            "The API validates and persists the change; PostgreSQL keeps the ledger and the order of changes.",
        },
        {
          title: "Converge without duplicates",
          detail:
            "Sync replays changes idempotently, advances each client cursor and surfaces conflicts instead of overwriting them.",
        },
      ],
    },
    "aurea-studio": {
      nodes: [
        {
          title: "EPUB/PDF importer",
          detail:
            "Extracts chapters and sentences. For scanned PDFs it can add optional OCR with Poppler and Tesseract.",
        },
        {
          title: "Rust pipeline",
          detail:
            "Coordinates import, sentence editing and resumable queue jobs. CLI, desktop UI and MCP share the same core.",
        },
        {
          title: "Piper + SQLite",
          detail:
            "Synthesizes local speech with Piper voices and stores library, preferences and job state in SQLite.",
        },
        {
          title: "Áurea exporter",
          detail:
            "Packages Ogg/Opus or M4B with sentence marks and a bundle ready to import into Áurea.",
        },
      ],
      edges: ["chapters", "sentences and jobs", "audio"],
      steps: [
        {
          title: "Import the book",
          detail:
            "The importer splits chapters and sentences; the pipeline creates a resumable queue job.",
        },
        {
          title: "Synthesize locally",
          detail:
            "Piper generates audio with installed voices and SQLite records progress without cloud services.",
        },
        {
          title: "Package for Áurea",
          detail:
            "The exporter writes Ogg/Opus or M4B with sentence marks to continue reading on Android.",
        },
      ],
    },
    aurea: {
      nodes: [
        {
          title: "Jetpack Compose reader",
          detail:
            "Native interface with Media3 to play, change speed and highlight the sentence currently being read.",
        },
        {
          title: "Book importer",
          detail:
            "Accepts EPUB, PDF or Aurea Studio bundles and organizes the text into sentences for synthesis.",
        },
        {
          title: "Offline TTS engine",
          detail:
            "Piper and sherpa-onnx synthesize on device. Voices download with checksum verification and work without a network.",
        },
        {
          title: "Room + local audio",
          detail:
            "Room organizes library, voices and progress; Ogg/Opus audio and sentence marks stay on the device.",
        },
      ],
      edges: ["pick a book", "sentences", "Ogg/Opus + marks"],
      steps: [
        {
          title: "Choose a book",
          detail:
            "The user imports EPUB, PDF or a bundle; the importer splits the text into sentences.",
        },
        {
          title: "Synthesize offline",
          detail:
            "The TTS engine turns sentences into local audio with already downloaded voices.",
        },
        {
          title: "Read with tracking",
          detail:
            "Room and Media3 play Ogg/Opus with marks and highlight the current sentence without a connection.",
        },
      ],
    },
    oxidezap: {
      nodes: [
        {
          title: "Rust + GPUI shell",
          detail:
            "Draws windows, tray, notifications and global shortcuts with a native Rust interface.",
        },
        {
          title: "WebKitGTK",
          detail:
            "Renders WhatsApp Web in the system webview without bundling Chromium or Node.js.",
        },
        {
          title: "Isolated accounts",
          detail:
            "Each account gets its own webview and storage to keep personal and work sessions separate.",
        },
        {
          title: "Local security",
          detail:
            "App lock, proxy and permissions live in the shell; Flatpak and AppImage ship signed releases.",
        },
      ],
      edges: ["native window", "isolated session", "lock and proxy"],
      steps: [
        {
          title: "Open the app",
          detail:
            "The Rust shell creates a GPUI window and hosts WhatsApp Web inside WebKitGTK.",
        },
        {
          title: "Separate accounts",
          detail:
            "Each account runs in an isolated webview with its own storage and session.",
        },
        {
          title: "Protect and distribute",
          detail:
            "The shell applies lock, shortcuts and proxy; releases ship as Flatpak and AppImage.",
        },
      ],
    },
  },
  tour: {
    start: "Guided tour",
    restart: "Replay tour",
    progressText: "Step {{current}} of {{total}}",
    next: "Next",
    previous: "Previous",
    done: "Done",
    close: "Close tour",
    steps: {
      map: {
        title: "System map",
        description:
          "One core connects the seven sections. Hover a node or pick one to jump into that part of the dossier.",
      },
      profile: {
        title: "Professional profile",
        description:
          "Professional sheet and working principles: what I build, how I verify it and which decisions I can defend in an interview.",
      },
      architecture: {
        title: "Interactive architecture",
        description:
          "Every project has a React Flow diagram: select nodes or follow the steps to understand its flow.",
      },
      demos: {
        title: "Demos",
        description:
          "Compare problem, features and stack choices; open the simulated demo whenever you want to try the application.",
      },
      note: {
        title: "Interactive MDX note",
        description:
          "The first technical note combines MDX prose, a Motion sync lab and a Rive visualization.",
      },
      contact: {
        title: "Contact",
        description:
          "Direct email, links and résumé. The tour ends here; you can return to the top at any time.",
      },
    },
  },
  note: {
    badge: "Available in MDX",
    open: "Open interactive note",
    close: "Close note",
    dialogLabel: "Interactive technical note",
    readingTime: "5 min read",
    sourceLabel: "Source",
    simulationNote: "Didactic simulation with sample data; it does not run the real application.",
  },
  syncLab: {
    kicker: "Synchronization lab",
    title: "Follow one change from client to server",
    description:
      "Three steps to see why a retry never duplicates an expense and why a conflict is shown instead of overwriting data.",
    panelA: "Client A",
    panelB: "Client B",
    panelServer: "Server",
    steps: [
      {
        title: "1 · Write offline",
        detail:
          "Edit an expense on client A: it lands in the outbox with a mutation_id. The server does not know about it yet.",
      },
      {
        title: "2 · Retry the push",
        detail:
          "If the response is lost, the client resends the same mutation_id. The server recognizes the duplicate and keeps one effect.",
      },
      {
        title: "3 · Resolve a conflict",
        detail:
          "If a client edits against an old version, the server returns a conflict. Choose which value to keep; nothing is overwritten silently.",
      },
    ],
    scenario: [
      {
        a: "Expense 42 → outbox · m_42",
        b: "Still shows the previous value",
        server: "No changes · cursor 107",
      },
      {
        a: "Retry with the same m_42",
        b: "Waiting for pull",
        server: "Sequence 108 · one effect",
      },
      {
        a: "Base 7 · proposes 42",
        b: "Base 7 · waiting",
        server: "Current 8 · value 50",
      },
    ],
    duplicateBadge: "Retry ignored: no duplicates",
    conflictTitle: "Visible conflict",
    conflictServer: "Server value: 50",
    conflictLocal: "Local proposal: 42",
    chooseServer: "Keep 50",
    chooseLocal: "Resend 42",
    resolvedServer: "Decision recorded: keep 50 and the client updates its base.",
    resolvedLocal: "Decision recorded: 42 will be sent as a new change from version 8.",
    simulationNote: "Didactic simulation; it does not modify real data.",
  },
  rive: {
    kicker: "Interactive visualization · Rive",
    title: "Monthly ledger variations",
    description:
      "The panel uses Rive data binding with sample data. Try three scenarios to see how the categories change.",
    load: "Activate Rive panel",
    loading: "Loading visualization...",
    pendingTitle: "Visualization on demand",
    pendingBody:
      "The runtime and Rive file load only when you activate the panel so they do not add initial page weight.",
    scenarioLabel: "Scenario",
    scenarios: ["Steady month", "Subscriptions found", "Automatic savings"],
    labels: {
      title: "Fin · ledger",
      first: "Income",
      second: "Expenses",
      third: "Savings",
    },
    valuesLabel: "Sample variations",
    staticTitle: "Static scenario summary",
    sampleNote: "Simulation with sample data; it does not represent project metrics.",
  },
};

const de: V2InteractionCopy = {
  explorer: {
    hint: "Wähle einen Knoten für seine Aufgabe oder folge den Schritten des Rundgangs.",
    selectedLabel: "Ausgewählter Knoten",
    connectionsLabel: "Verbindungen",
    stepLabel: "Rundgang",
    previous: "Zurück",
    next: "Weiter",
    resetView: "Ansicht zentrieren",
  },
  projects: {
    fin: {
      nodes: [
        {
          title: "Endgeräte",
          detail:
            "Web-PWA, Tauri-Desktop und Android nutzen dieselbe API. Jeder Client hält einen lokalen Spiegel und eine Outbox für ausstehende Änderungen.",
        },
        {
          title: "FastAPI",
          detail:
            "Prüft Verträge und Geschäftsregeln vor dem Schreiben. Geldoperationen laufen in atomaren Transaktionen.",
        },
        {
          title: "PostgreSQL + Change Log",
          detail:
            "Speichert das Finanzbuch und ein geordnetes Änderungsprotokoll. Der Change Log ist die autoritative Quelle für die Synchronisierung.",
        },
        {
          title: "Idempotenter Sync",
          detail:
            "Jede Mutation trägt eine mutation_id: Ein erneuter Push erzeugt keine doppelte Wirkung. Pull nutzt einen monotonen Cursor; Konflikte bleiben sichtbar.",
        },
      ],
      edges: ["Anfragen", "Transaktionen", "Change Log"],
      steps: [
        {
          title: "In einem Client schreiben",
          detail:
            "Der Client legt die Änderung in der lokalen Outbox ab und sendet sie an die API, sobald Verbindung besteht.",
        },
        {
          title: "Auf dem Server bestätigen",
          detail:
            "Die API validiert und persistiert die Änderung; PostgreSQL speichert Buch und Reihenfolge.",
        },
        {
          title: "Ohne Duplikate konvergieren",
          detail:
            "Der Sync überträgt Änderungen idempotent, bewegt den Cursor jedes Clients und zeigt Konflikte statt sie zu überschreiben.",
        },
      ],
    },
    "aurea-studio": {
      nodes: [
        {
          title: "EPUB/PDF-Import",
          detail:
            "Liest Kapitel und Sätze aus. Für gescannte PDFs kann optional OCR mit Poppler und Tesseract ergänzt werden.",
        },
        {
          title: "Rust-Pipeline",
          detail:
            "Koordiniert Import, Satzbearbeitung und fortsetzbare Warteschlangenjobs. CLI, Desktop-UI und MCP nutzen denselben Kern.",
        },
        {
          title: "Piper + SQLite",
          detail:
            "Synthetisiert lokale Sprache mit Piper-Stimmen und speichert Bibliothek, Einstellungen und Jobstatus in SQLite.",
        },
        {
          title: "Áurea-Export",
          detail:
            "Verpackt Ogg/Opus oder M4B mit Satzmarken und ein Bundle, das direkt in Áurea importiert werden kann.",
        },
      ],
      edges: ["Kapitel", "Sätze und Jobs", "Audio"],
      steps: [
        {
          title: "Buch importieren",
          detail:
            "Der Import teilt Kapitel und Sätze; die Pipeline erstellt einen fortsetzbaren Job in der Warteschlange.",
        },
        {
          title: "Lokal synthetisieren",
          detail:
            "Piper erzeugt Audio mit installierten Stimmen und SQLite hält den Fortschritt ohne Cloud fest.",
        },
        {
          title: "Für Áurea verpacken",
          detail:
            "Der Export schreibt Ogg/Opus oder M4B mit Satzmarken für das Weiterlesen unter Android.",
        },
      ],
    },
    aurea: {
      nodes: [
        {
          title: "Jetpack-Compose-Reader",
          detail:
            "Native Oberfläche mit Media3 zum Abspielen, Ändern der Geschwindigkeit und Hervorheben des aktuellen Satzes.",
        },
        {
          title: "Buchimport",
          detail:
            "Nimmt EPUB, PDF oder Aurea-Studio-Bundles an und ordnet den Text für die Synthese in Sätze.",
        },
        {
          title: "Offline-TTS-Engine",
          detail:
            "Piper und sherpa-onnx synthetisieren auf dem Gerät. Stimmen werden per Checksum geprüft und funktionieren ohne Netz.",
        },
        {
          title: "Room + lokales Audio",
          detail:
            "Room organisiert Bibliothek, Stimmen und Fortschritt; Ogg/Opus-Audio und Satzmarken bleiben auf dem Gerät.",
        },
      ],
      edges: ["Buch wählen", "Sätze", "Ogg/Opus + Marken"],
      steps: [
        {
          title: "Buch auswählen",
          detail:
            "Der Nutzer importiert EPUB, PDF oder ein Bundle; der Import teilt den Text in Sätze.",
        },
        {
          title: "Offline synthetisieren",
          detail:
            "Die TTS-Engine wandelt Sätze mit bereits geladenen Stimmen in lokales Audio um.",
        },
        {
          title: "Mit Verfolgung lesen",
          detail:
            "Room und Media3 spielen Ogg/Opus mit Marken ab und markieren den aktuellen Satz ohne Verbindung.",
        },
      ],
    },
    oxidezap: {
      nodes: [
        {
          title: "Rust- + GPUI-Shell",
          detail:
            "Zeichnet Fenster, Tray, Benachrichtigungen und globale Tastenkürzel mit nativer Rust-Oberfläche.",
        },
        {
          title: "WebKitGTK",
          detail:
            "Rendert WhatsApp Web in der System-Webview, ohne Chromium oder Node.js mitzuliefern.",
        },
        {
          title: "Getrennte Konten",
          detail:
            "Jedes Konto erhält eine eigene Webview und Speicher, damit private und berufliche Sitzungen getrennt bleiben.",
        },
        {
          title: "Lokale Sicherheit",
          detail:
            "App-Sperre, Proxy und Berechtigungen liegen in der Shell; Flatpak und AppImage liefern signierte Releases.",
        },
      ],
      edges: ["natives Fenster", "getrennte Sitzung", "Sperre und Proxy"],
      steps: [
        {
          title: "App öffnen",
          detail:
            "Die Rust-Shell erstellt ein GPUI-Fenster und hostet WhatsApp Web in WebKitGTK.",
        },
        {
          title: "Konten trennen",
          detail:
            "Jedes Konto läuft in einer isolierten Webview mit eigenem Speicher und eigener Sitzung.",
        },
        {
          title: "Schützen und verteilen",
          detail:
            "Die Shell setzt Sperre, Kürzel und Proxy durch; Releases erscheinen als Flatpak und AppImage.",
        },
      ],
    },
  },
  tour: {
    start: "Geführter Rundgang",
    restart: "Rundgang wiederholen",
    progressText: "Schritt {{current}} von {{total}}",
    next: "Weiter",
    previous: "Zurück",
    done: "Fertig",
    close: "Rundgang schließen",
    steps: {
      map: {
        title: "Systemkarte",
        description:
          "Ein Kern verbindet die sieben Abschnitte. Fahre über einen Knoten oder wähle ihn, um zu diesem Teil des Dossiers zu springen.",
      },
      profile: {
        title: "Berufliches Profil",
        description:
          "Profil und Arbeitsprinzipien: was ich baue, wie ich es prüfe und welche Entscheidungen ich im Interview erklären kann.",
      },
      architecture: {
        title: "Interaktive Architektur",
        description:
          "Jedes Projekt hat ein React-Flow-Diagramm: Wähle Knoten oder folge den Schritten, um den Ablauf zu verstehen.",
      },
      demos: {
        title: "Demos",
        description:
          "Vergleiche Problem, Funktionen und Stack-Entscheidungen; öffne die simulierte Demo, um die Anwendung auszuprobieren.",
      },
      note: {
        title: "Interaktive MDX-Notiz",
        description:
          "Die erste technische Notiz verbindet MDX-Text, ein Motion-Sync-Labor und eine Rive-Visualisierung.",
      },
      contact: {
        title: "Kontakt",
        description:
          "Direkte E-Mail, Links und Lebenslauf. Der Rundgang endet hier; du kannst jederzeit nach oben zurückkehren.",
      },
    },
  },
  note: {
    badge: "In MDX verfügbar",
    open: "Interaktive Notiz öffnen",
    close: "Notiz schließen",
    dialogLabel: "Interaktive technische Notiz",
    readingTime: "5 Min. Lesezeit",
    sourceLabel: "Quelle",
    simulationNote: "Didaktische Simulation mit Beispieldaten; sie führt nicht die echte Anwendung aus.",
  },
  syncLab: {
    kicker: "Synchronisierungslabor",
    title: "Verfolge eine Änderung vom Client zum Server",
    description:
      "Drei Schritte zeigen, warum ein erneuter Versuch keine Ausgabe doppelt und warum ein Konflikt sichtbar bleibt.",
    panelA: "Client A",
    panelB: "Client B",
    panelServer: "Server",
    steps: [
      {
        title: "1 · Offline schreiben",
        detail:
          "Ändere eine Ausgabe in Client A: Sie landet mit einer mutation_id in der Outbox. Der Server kennt sie noch nicht.",
      },
      {
        title: "2 · Push wiederholen",
        detail:
          "Geht die Antwort verloren, sendet der Client dieselbe mutation_id erneut. Der Server erkennt das Duplikat und behält eine Wirkung.",
      },
      {
        title: "3 · Konflikt lösen",
        detail:
          "Bearbeitet ein Client eine alte Version, antwortet der Server mit Konflikt. Wähle den Wert; nichts wird still überschrieben.",
      },
    ],
    scenario: [
      {
        a: "Ausgabe 42 → Outbox · m_42",
        b: "Zeigt noch den alten Wert",
        server: "Keine Änderung · Cursor 107",
      },
      {
        a: "Erneuter Versuch mit m_42",
        b: "Wartet auf Pull",
        server: "Sequenz 108 · eine Wirkung",
      },
      {
        a: "Basis 7 · schlägt 42 vor",
        b: "Basis 7 · wartet",
        server: "Aktuell 8 · Wert 50",
      },
    ],
    duplicateBadge: "Erneuter Versuch ignoriert: keine Duplikate",
    conflictTitle: "Sichtbarer Konflikt",
    conflictServer: "Serverwert: 50",
    conflictLocal: "Lokaler Vorschlag: 42",
    chooseServer: "50 behalten",
    chooseLocal: "42 erneut senden",
    resolvedServer: "Entscheidung gespeichert: 50 bleibt, der Client aktualisiert seine Basis.",
    resolvedLocal: "Entscheidung gespeichert: 42 wird als neue Änderung ab Version 8 gesendet.",
    simulationNote: "Didaktische Simulation; sie ändert keine echten Daten.",
  },
  rive: {
    kicker: "Interaktive Visualisierung · Rive",
    title: "Monatliche Variationen im Buch",
    description:
      "Das Panel nutzt Rive-Datenbindung mit Beispieldaten. Probiere drei Szenarien und sieh, wie sich die Kategorien ändern.",
    load: "Rive-Panel aktivieren",
    loading: "Visualisierung wird geladen...",
    pendingTitle: "Visualisierung auf Abruf",
    pendingBody:
      "Runtime und Rive-Datei werden erst beim Aktivieren geladen, damit die Startseite nicht schwerer wird.",
    scenarioLabel: "Szenario",
    scenarios: ["Ruhiger Monat", "Abos erkannt", "Automatisches Sparen"],
    labels: {
      title: "Fin · Buch",
      first: "Einnahmen",
      second: "Ausgaben",
      third: "Sparen",
    },
    valuesLabel: "Beispielhafte Variationen",
    staticTitle: "Statische Szenario-Zusammenfassung",
    sampleNote: "Simulation mit Beispieldaten; sie stellt keine Projektkennzahlen dar.",
  },
};

export const V2_INTERACTION_COPY: Record<Locale, V2InteractionCopy> = {
  es,
  en,
  de,
};

export const V2_SCENARIO_VALUES: number[][] = [
  [18, -7, 11],
  [10, -22, 4],
  [24, -5, 19],
];
