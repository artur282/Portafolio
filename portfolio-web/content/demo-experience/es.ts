import type { DemoExperienceCopy } from "@/content/types";

export const esDemo: DemoExperienceCopy = {
  backToDemos: "Volver a las demos",
  openInteractive: "Abrir demo interactiva",
  interactiveDemo: "Demo interactiva",
  simulatedNote:
    "Simulación interactiva de la interfaz basada en las funciones publicadas; solo datos de ejemplo, sin backend en vivo ni cuentas reales conectadas.",
  startTour: "Iniciar recorrido guiado",
  restartTour: "Reiniciar recorrido",
  resetDemo: "Reiniciar demo",
  referenceCaptures: "Capturas de referencia de la versión publicada",
  tour: {
    next: "Siguiente",
    previous: "Anterior",
    done: "Listo",
    close: "Cerrar recorrido",
    progressText: "Paso {{current}} de {{total}}",
  },
  fin: {
    accounts: "Cuentas",
    netWorth: "Patrimonio neto",
    subscriptions: "Suscripciones / año",
    transactions: "Transacciones",
    date: "Fecha",
    merchant: "Comercio",
    amount: "Importe",
    filterAll: "Todas",
    filterSubs: "Suscripciones",
    filterIncome: "Ingresos",
    syncTitle: "Sincronización y registro de cambios",
    syncNow: "Sincronizar",
    resolveConflict: "Resolver conflicto",
    syncIdle: "Sincronizado",
    syncConflict: "Conflicto pendiente",
    syncResolved: "Conflicto resuelto",
    changeLog: "Registro de cambios",
    conflictLine:
      "Conflicto: dos ediciones sin conexión afectan la misma categoría; la versión del servidor es la autoridad y el conflicto se resuelve explícitamente.",
    importTitle: "Importar CSV / PDF",
    importCsv: "Importar CSV",
    confirmImport: "Confirmar importación",
    importPreview: "Vista previa · fila duplicada detectada",
    importDone: "Importación aplicada · 2 filas añadidas, 1 duplicada omitida",
    duplicateSkipped: "Duplicada · omitida",
    askTitle: "Preguntar a Fin (IA opcional)",
    askButton: "Preguntar",
    askQuestion: "¿Cuánto gasté en suscripciones este mes?",
    askAnswer:
      "Respuesta: 2 suscripciones detectadas en el período seleccionado, con citas a las transacciones de origen.",
    citations: "Citas: txn_018, txn_021",
  },
  studio: {
    library: "Biblioteca",
    importBook: "Importar EPUB / PDF",
    importHint:
      "El OCR es opcional para PDF escaneados; los capítulos se dividen localmente.",
    editor: "Editor de capítulos",
    chapterTitle: "Capítulo 1 · marcas por frase",
    pronunciationAdd: "Añadir regla de pronunciación",
    pronunciationRule: "Quijote → kihote · regla guardada",
    voices: "Voces locales de Piper",
    voiceLabel: "Voz",
    previewVoice: "Probar voz",
    previewPlaying: "Reproduciendo muestra · 0:03",
    convert: "Convertir capítulo",
    converting: "Convirtiendo capítulo…",
    done: "Capítulo listo · 68 % reducido",
    exportTitle: "Exportar para Áurea",
    exportButton: "Exportar paquete",
    exported: "Paquete exportado · sidecars + marcas por frase",
  },
  aurea: {
    library: "Biblioteca",
    offline: "100 % sin conexión",
    player: "Reproductor con lectura sincronizada",
    play: "Reproducir",
    pause: "Pausar",
    speed: "Velocidad",
    sleep: "Temporizador",
    sleepOff: "Desactivado",
    sleepTen: "10 min",
    sleepSentence: "Fin de la frase",
    importTitle: "Importar libro",
    importBook: "Importar EPUB / PDF",
    importOcr: "OCR en páginas escaneadas",
    importDone: "Libro listo · 4 capítulos · marcas por frase",
    voices: "Voces en el dispositivo",
    installed: "Instalada",
    download: "Descargar",
  },
  oxidezap: {
    accounts: "Cuentas",
    accountPersonal: "Personal",
    accountWork: "Trabajo",
    shell: "Entorno nativo",
    tray: "Bandeja",
    notifications: "Notificaciones",
    lock: "Bloquear",
    unlock: "Desbloquear",
    locked: "App bloqueada · contenido oculto",
    palette: "Paleta de comandos",
    security: "Bloqueo y privacidad",
    proxy: "Soporte de proxy",
    performance: "Modos de rendimiento",
    batterySaver: "Ahorro de batería",
    lowMemory: "Modo de baja memoria",
    on: "Activado",
    off: "Desactivado",
  },
  tours: {
    fin: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Fin: un solo lugar para cada cuenta",
        description:
          "El problema: cuentas, suscripciones, presupuestos y saldos multidivisa viven en apps y hojas de cálculo distintas. Fin los reúne en un libro autohospedado con su propia sincronización.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-summary"]',
        title: "Libro unificado de un vistazo",
        description:
          "Cuentas, patrimonio neto y suscripciones recurrentes comparten un modelo de datos; el dinero se guarda en unidades menores enteras y los saldos se derivan de las transacciones.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-moves"]',
        title: "Transacciones con filtros reales",
        description:
          "Esta tabla usa datos de ejemplo. Probá los botones de filtro: acotan el libro por suscripciones o ingresos igual que la PWA React publicada.",
        side: "bottom",
        align: "start",
        action: "fin-filter-subs",
      },
      {
        element: '[data-tour="fin-sync"]',
        title: "Sincronización offline-first sin conflictos ocultos",
        description:
          "Cada edición sin conexión pasa por un outbox con mutation_id; el servidor añade al registro de cambios y devuelve un cursor. Sincronizar muestra un conflicto explícito esperando resolución.",
        side: "bottom",
        align: "start",
        action: "fin-sync-conflict",
      },
      {
        element: '[data-tour="fin-import"]',
        title: "Importaciones con revisión",
        description:
          "Los extractos CSV o PDF se importan con OCR y detección de duplicados. Revisá las filas antes de confirmar para que una línea repetida nunca entre dos veces.",
        side: "bottom",
        align: "start",
        action: "fin-import-show",
      },
      {
        element: '[data-tour="fin-ask"]',
        title: "IA opcional con citas",
        description:
          "La pasarela de IA es opcional y viene desactivada por defecto. Cuando se activa, las respuestas apuntan a las transacciones de origen en lugar de inventar números.",
        side: "bottom",
        align: "start",
        action: "fin-ask-show",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Por qué este stack",
        description:
          "FastAPI + PostgreSQL garantizan contratos tipados e integridad transaccional; una sola UI TypeScript se publica como PWA React y Tauri 2; Kotlin/Compose cifra los datos Android con SQLCipher; Docker Compose + Caddy reducen el autohospedaje a un comando.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explorá el código publicado",
        description:
          "Ninguna aplicación se despliega en este portafolio. Abrí el repositorio o la última release para revisar código, tests y la versión etiquetada.",
        side: "top",
        align: "start",
      },
    ],
    "aurea-studio": [
      {
        element: '[data-tour="demo-intro"]',
        title: "Aurea Studio: taller de audiolibros de escritorio",
        description:
          "Preparar audiolibros EPUB/PDF en el teléfono es lento, agota la batería y complica la edición. Aurea Studio los prepara localmente en Linux, macOS o Windows.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="studio-library"]',
        title: "Importar y reparar libros",
        description:
          "EPUB y PDF con texto entran a la biblioteca SQLite local; los PDF escaneados pueden usar OCR opcional y los capítulos se dividen en frases editables. Probá importar un libro de ejemplo.",
        side: "bottom",
        align: "start",
        action: "studio-import",
      },
      {
        element: '[data-tour="studio-editor"]',
        title: "Editar capítulos y pronunciación",
        description:
          "Seleccioná una frase, corregí su texto o añadí una regla de pronunciación antes de sintetizar. La regla queda guardada para la cola de conversión.",
        side: "bottom",
        align: "start",
        action: "studio-sentence-next",
      },
      {
        element: '[data-tour="studio-voices"]',
        title: "Voces locales de Piper y conversión reanudable",
        description:
          "Las voces funcionan sin conexión con Piper y FFmpeg. Elegí una voz, probala y convertí el capítulo: la cola se puede reanudar e informa el progreso.",
        side: "bottom",
        align: "start",
        action: "studio-convert",
      },
      {
        element: '[data-tour="studio-export"]',
        title: "Un pipeline, tres exportaciones",
        description:
          "Exportá un paquete con marcas por frase para Áurea, o M4B / MP3 / Ogg-Opus. La CLI, la UI de escritorio y el servidor MCP usan el mismo pipeline en Rust.",
        side: "bottom",
        align: "start",
        action: "studio-export-bundle",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Por qué este stack",
        description:
          "Un workspace Rust comparte un núcleo entre UI, CLI y MCP; egui/eframe da builds estables multiplataforma tras la prueba GPUI del ADR 0004; Piper y FFmpeg mantienen el TTS offline; SQLite y rmcp persisten la biblioteca sin daemon.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explorá el código publicado",
        description:
          "Ningún binario de escritorio corre en esta página del navegador. Abrí el repositorio o la última release para revisar el workspace Rust y los activos de v1.12.0.",
        side: "top",
        align: "start",
      },
    ],
    aurea: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Áurea: audiolibros offline en Android",
        description:
          "Leer en el transporte o mientras hacés tareas es difícil, el TTS en la nube necesita red y cuentas, y los teléfonos son lentos para lotes largos. Áurea mueve todo el flujo de audiolibros al dispositivo.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="aurea-library"]',
        title: "Una biblioteca que funciona sin señal",
        description:
          "Libros, progreso, colecciones y continuar escuchando viven en una base Room; este marco de teléfono refleja la UI Compose publicada. Tocá un título para cargarlo en el reproductor.",
        side: "bottom",
        align: "start",
        action: "aurea-select-book",
      },
      {
        element: '[data-tour="aurea-player"]',
        title: "Lectura sincronizada por frase",
        description:
          "El reproductor resalta la frase actual sincronizada con el audio de Media3. Probá reproducir/pausar, la velocidad y el temporizador que puede detenerse al final de una frase.",
        side: "bottom",
        align: "start",
        action: "aurea-play",
      },
      {
        element: '[data-tour="aurea-import"]',
        title: "Importación y OCR en el teléfono",
        description:
          "Traé EPUB, PDF o un paquete de Aurea Studio desde el selector de Android; la limpieza de PDF y el OCR opcional ocurren localmente. Iniciá la importación de ejemplo para ver las etapas.",
        side: "bottom",
        align: "start",
        action: "aurea-import-start",
      },
      {
        element: '[data-tour="aurea-voices"]',
        title: "Voces en el dispositivo",
        description:
          "Las voces en español de Piper / sherpa-onnx se descargan con verificación SHA-256 y corren dentro de la app. No hay servidor ni cuenta: la síntesis sigue offline.",
        side: "bottom",
        align: "start",
        action: "aurea-download-voice",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Por qué este stack",
        description:
          "Kotlin y Jetpack Compose dan acceso Android nativo a SAF, Media3 y servicios en segundo plano; Room + WorkManager mantienen biblioteca y conversión reanudables; sherpa-onnx/Piper ejecutan TTS privado en el dispositivo; Media3 con Ogg/Opus mantiene el audio en 15,97 MB/h medidos.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explorá el código publicado",
        description:
          "Esta página no instala un APK. Abrí el repositorio o la última release para revisar la app Android y v1.5.5.",
        side: "top",
        align: "start",
      },
    ],
    oxidezap: [
      {
        element: '[data-tour="demo-intro"]',
        title: "OxideZap: WhatsApp Web nativo para Linux",
        description:
          "Una pestaña del navegador no tiene bandeja nativa, notificaciones, cuentas aisladas ni bloqueo de app, y los envoltorios Electron añaden otro navegador y Node. OxideZap es un shell Rust + GPUI sobre WebKitGTK del sistema.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="oxide-accounts"]',
        title: "Cuentas aisladas en una sola ventana",
        description:
          "Cada cuenta tiene su propio almacén de datos WebKit y contador de no leídos; cambiá entre Personal y Trabajo acá. Esta simulación no conecta ninguna sesión real de WhatsApp.",
        side: "bottom",
        align: "start",
        action: "oxide-account-work",
      },
      {
        element: '[data-tour="oxide-shell"]',
        title: "Funciones del shell nativo",
        description:
          "Bandeja, notificaciones, atajo global y paleta de comandos viven en el chrome nativo GPUI. Abrí la bandeja de ejemplo para ver cómo el shell expone el estado por cuenta.",
        side: "bottom",
        align: "start",
        action: "oxide-tray-open",
      },
      {
        element: '[data-tour="oxide-security"]',
        title: "Controles de bloqueo y privacidad",
        description:
          "El bloqueo de app oculta la webview a demanda y el soporte de proxy mantiene configurable la ruta de red. Tocá Bloquear para ver la capa y Desbloquear para recuperar la sesión.",
        side: "bottom",
        align: "start",
        action: "oxide-lock-on",
      },
      {
        element: '[data-tour="oxide-performance"]',
        title: "Modos de batería y memoria",
        description:
          "Los modos de baja memoria y ahorro de batería reducen trabajo en segundo plano en sesiones largas. Activá ahorro de batería para ver el estado; el empaquetado sale como Flatpak, AppImage y actualizaciones verificadas con SHA-256.",
        side: "bottom",
        align: "start",
        action: "oxide-battery-on",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Por qué este stack",
        description:
          "Rust + GPUI dibuja chrome nativo por GPU sin Electron, Node ni Chromium; WebKitGTK reutiliza el motor del sistema y aísla WhatsApp Web; X11/XWayland es el objetivo Linux-first explícito; Flatpak + AppImage dejan instalación y verificación en manos del usuario.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Explorá el código publicado",
        description:
          "Esta página del portafolio simula las interacciones del shell; la app publicada es solo Linux. Abrí el repositorio o la última release para revisar v0.1.8 y las pruebas de humo.",
        side: "top",
        align: "start",
      },
    ],
  },
};
