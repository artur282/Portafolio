import type { DemoExperienceCopy } from "@/content/types";

export const deDemo: DemoExperienceCopy = {
  backToDemos: "Zurück zu den Demos",
  openInteractive: "Interaktive Demo öffnen",
  interactiveDemo: "Interaktive Demo",
  simulatedNote:
    "Interaktive UI-Simulation auf Basis der veröffentlichten Funktionen; nur Beispieldaten, kein Live-Backend und keine echten Konten verbunden.",
  startTour: "Geführte Tour starten",
  restartTour: "Tour neu starten",
  resetDemo: "Demo zurücksetzen",
  referenceCaptures: "Referenzaufnahmen aus dem veröffentlichten Build",
  tour: {
    next: "Weiter",
    previous: "Zurück",
    done: "Fertig",
    close: "Tour schließen",
    progressText: "Schritt {{current}} von {{total}}",
  },
  fin: {
    accounts: "Konten",
    netWorth: "Nettovermögen",
    subscriptions: "Abonnements / Jahr",
    transactions: "Transaktionen",
    date: "Datum",
    merchant: "Händler",
    amount: "Betrag",
    filterAll: "Alle",
    filterSubs: "Abonnements",
    filterIncome: "Einnahmen",
    syncTitle: "Synchronisierung und Änderungsprotokoll",
    syncNow: "Jetzt synchronisieren",
    resolveConflict: "Konflikt lösen",
    syncIdle: "Synchronisiert",
    syncConflict: "Konflikt ausstehend",
    syncResolved: "Konflikt gelöst",
    changeLog: "Änderungsprotokoll",
    conflictLine:
      "Konflikt: Zwei Offline-Änderungen betreffen dieselbe Kategorie; die Serverversion ist maßgeblich und der Konflikt wird explizit gelöst.",
    importTitle: "CSV / PDF importieren",
    importCsv: "CSV importieren",
    confirmImport: "Import bestätigen",
    importPreview: "Vorschau · doppelte Zeile erkannt",
    importDone: "Import übernommen · 2 Zeilen hinzugefügt, 1 Duplikat übersprungen",
    duplicateSkipped: "Duplikat · übersprungen",
    askTitle: "Fin fragen (optionale KI)",
    askButton: "Fragen",
    askQuestion: "Wie viel habe ich diesen Monat für Abonnements ausgegeben?",
    askAnswer:
      "Antwort: 2 Abonnements im gewählten Zeitraum erkannt, mit Verweisen auf die Quelltransaktionen.",
    citations: "Belege: txn_018, txn_021",
  },
  studio: {
    library: "Bibliothek",
    importBook: "EPUB / PDF importieren",
    importHint:
      "OCR ist für gescannte PDFs optional; Kapitel werden lokal geteilt.",
    editor: "Kapitel-Editor",
    chapterTitle: "Kapitel 1 · Satzmarken",
    pronunciationAdd: "Ausspracheregel hinzufügen",
    pronunciationRule: "Quijote → kihote · Regel gespeichert",
    voices: "Lokale Piper-Stimmen",
    voiceLabel: "Stimme",
    previewVoice: "Stimme testen",
    previewPlaying: "Beispiel wird abgespielt · 0:03",
    convert: "Kapitel konvertieren",
    converting: "Kapitel wird konvertiert…",
    done: "Kapitel fertig · 68 % reduziert",
    exportTitle: "Für Áurea exportieren",
    exportButton: "Paket exportieren",
    exported: "Paket exportiert · Sidecars + Satzmarken",
  },
  aurea: {
    library: "Bibliothek",
    offline: "100 % offline",
    player: "Read-Along-Player",
    play: "Abspielen",
    pause: "Pause",
    speed: "Geschwindigkeit",
    sleep: "Schlaftimer",
    sleepOff: "Aus",
    sleepTen: "10 Min.",
    sleepSentence: "Satzende",
    importTitle: "Buch importieren",
    importBook: "EPUB / PDF importieren",
    importOcr: "OCR für gescannte Seiten",
    importDone: "Buch fertig · 4 Kapitel · Satzmarken",
    voices: "Stimmen auf dem Gerät",
    installed: "Installiert",
    download: "Herunterladen",
  },
  oxidezap: {
    accounts: "Konten",
    accountPersonal: "Privat",
    accountWork: "Arbeit",
    shell: "Native Shell",
    tray: "Tray",
    notifications: "Benachrichtigungen",
    lock: "Sperren",
    unlock: "Entsperren",
    locked: "App gesperrt · Inhalt verborgen",
    palette: "Befehlspalette",
    security: "Sperre und Datenschutz",
    proxy: "Proxy-Unterstützung",
    performance: "Leistungsmodi",
    batterySaver: "Energiesparen",
    lowMemory: "Speichersparmodus",
    on: "An",
    off: "Aus",
  },
  tours: {
    fin: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Fin: ein Ort für alle Konten",
        description:
          "Das Problem: Konten, Abonnements, Budgets und Fremdwährungssalden liegen in verschiedenen Apps und Tabellen. Fin bündelt sie in einem selbst gehosteten Hauptbuch mit eigener Synchronisierung.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-summary"]',
        title: "Einheitliches Hauptbuch auf einen Blick",
        description:
          "Konten, Nettovermögen und wiederkehrende Abonnements teilen ein Datenmodell; Geld wird in ganzzahligen kleineren Einheiten gespeichert und Salden aus Transaktionen abgeleitet.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="fin-moves"]',
        title: "Transaktionen mit echten Filtern",
        description:
          "Diese Tabelle enthält Beispieldaten. Probiere die Filter: Sie grenzen das Hauptbuch nach Abonnements oder Einnahmen ein, wie in der veröffentlichten React-PWA.",
        side: "bottom",
        align: "start",
        action: "fin-filter-subs",
      },
      {
        element: '[data-tour="fin-sync"]',
        title: "Offline-First-Sync ohne versteckte Konflikte",
        description:
          "Jede Offline-Änderung läuft über eine Outbox mit mutation_id; der Server schreibt ins Änderungsprotokoll und liefert einen Cursor. Jetzt synchronisieren zeigt einen expliziten Konflikt zur Auflösung.",
        side: "bottom",
        align: "start",
        action: "fin-sync-conflict",
      },
      {
        element: '[data-tour="fin-import"]',
        title: "Importe mit Prüfung",
        description:
          "CSV- oder PDF-Auszüge werden mit OCR und Duplikaterkennung importiert. Zeilen vor dem Bestätigen prüfen, damit eine doppelte Zeile nie zweimal landet.",
        side: "bottom",
        align: "start",
        action: "fin-import-show",
      },
      {
        element: '[data-tour="fin-ask"]',
        title: "Optionale KI mit Belegen",
        description:
          "Das KI-Gateway ist optional und standardmäßig deaktiviert. Aktiviert verweisen Antworten auf die Quelltransaktionen, statt Zahlen zu erfinden.",
        side: "bottom",
        align: "start",
        action: "fin-ask-show",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Warum dieser Stack",
        description:
          "FastAPI + PostgreSQL sichern typisierte Verträge und Transaktionsintegrität; eine TypeScript-UI erscheint als React-PWA und Tauri 2; Kotlin/Compose verschlüsselt Android-Daten mit SQLCipher; Docker Compose + Caddy machen Selbsthosting zu einem Befehl.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Veröffentlichten Code ansehen",
        description:
          "Auf dieser Portfolioseite wird keine App deployed. Öffne das Repository oder die neueste Release, um Code, Tests und getaggten Build zu prüfen.",
        side: "top",
        align: "start",
      },
    ],
    "aurea-studio": [
      {
        element: '[data-tour="demo-intro"]',
        title: "Aurea Studio: Desktop-Hörbuchwerkstatt",
        description:
          "EPUB/PDF-Hörbücher auf dem Handy vorzubereiten ist langsam, kostet Akku und macht Bearbeitung umständlich. Aurea Studio bereitet sie lokal unter Linux, macOS oder Windows vor.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="studio-library"]',
        title: "Bücher importieren und reparieren",
        description:
          "EPUB und Text-PDFs landen in der lokalen SQLite-Bibliothek; gescannte PDFs können optionales OCR nutzen und Kapitel werden in bearbeitbare Sätze geteilt. Probiere den Import eines Beispielbuchs.",
        side: "bottom",
        align: "start",
        action: "studio-import",
      },
      {
        element: '[data-tour="studio-editor"]',
        title: "Kapitel und Aussprache bearbeiten",
        description:
          "Wähle einen Satz, korrigiere den Text oder füge vor der Synthese eine Ausspracheregel hinzu. Die Regel bleibt für die Konvertierungswarteschlange erhalten.",
        side: "bottom",
        align: "start",
        action: "studio-sentence-next",
      },
      {
        element: '[data-tour="studio-voices"]',
        title: "Lokale Piper-Stimmen, wiederaufnehmbare Konvertierung",
        description:
          "Stimmen laufen offline über Piper und FFmpeg. Wähle eine Stimme, höre sie an und konvertiere das Kapitel: Die Warteschlange ist wiederaufnehmbar und meldet Fortschritt.",
        side: "bottom",
        align: "start",
        action: "studio-convert",
      },
      {
        element: '[data-tour="studio-export"]',
        title: "Eine Pipeline, drei Exporte",
        description:
          "Exportiere ein Paket mit Satzmarken für Áurea oder M4B / MP3 / Ogg-Opus. CLI, Desktop-UI und MCP-Server nutzen dieselbe Rust-Pipeline.",
        side: "bottom",
        align: "start",
        action: "studio-export-bundle",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Warum dieser Stack",
        description:
          "Ein Rust-Workspace teilt einen Kern zwischen UI, CLI und MCP; egui/eframe liefert stabile plattformübergreifende Builds nach der GPUI-Untersuchung in ADR 0004; Piper und FFmpeg halten TTS offline; SQLite und rmcp speichern die Bibliothek ohne Daemon.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Veröffentlichten Code ansehen",
        description:
          "In dieser Browserseite läuft kein Desktop-Binary. Öffne das Repository oder die neueste Release, um den Rust-Workspace und die v1.12.0-Assets zu prüfen.",
        side: "top",
        align: "start",
      },
    ],
    aurea: [
      {
        element: '[data-tour="demo-intro"]',
        title: "Áurea: Offline-Hörbücher auf Android",
        description:
          "Lesen im Pendelverkehr oder bei Hausarbeit ist schwierig, Cloud-TTS braucht Netz und Konten, und Handys sind bei langen Stapelkonvertierungen langsam. Áurea verlagert den gesamten Hörbuchablauf aufs Gerät.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="aurea-library"]',
        title: "Eine Bibliothek, die ohne Signal funktioniert",
        description:
          "Bücher, Fortschritt, Sammlungen und Weiterhören liegen in einer Room-Datenbank; dieser Handyrahmen spiegelt die veröffentlichte Compose-UI. Tippe einen Titel an, um ihn im Player zu laden.",
        side: "bottom",
        align: "start",
        action: "aurea-select-book",
      },
      {
        element: '[data-tour="aurea-player"]',
        title: "Read-Along pro Satz",
        description:
          "Der Player hebt den aktuellen Satz synchron zum Media3-Audio hervor. Probiere Abspielen/Pause, Geschwindigkeit und den Schlaftimer, der am Satzende stoppen kann.",
        side: "bottom",
        align: "start",
        action: "aurea-play",
      },
      {
        element: '[data-tour="aurea-import"]',
        title: "Import und OCR auf dem Handy",
        description:
          "Bringe EPUB, PDF oder ein Aurea-Studio-Paket über Androids Speicherauswahl; PDF-Bereinigung und optionales OCR passieren lokal. Starte den Beispielimport, um die Stufen zu sehen.",
        side: "bottom",
        align: "start",
        action: "aurea-import-start",
      },
      {
        element: '[data-tour="aurea-voices"]',
        title: "Stimmen auf dem Gerät",
        description:
          "Spanische Piper-/sherpa-onnx-Stimmen werden mit SHA-256-Prüfung geladen und laufen in der App. Es gibt keinen Server und kein Konto; die Synthese bleibt offline.",
        side: "bottom",
        align: "start",
        action: "aurea-download-voice",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Warum dieser Stack",
        description:
          "Kotlin und Jetpack Compose geben nativen Android-Zugriff auf SAF, Media3 und Hintergrunddienste; Room + WorkManager halten Bibliothek und Konvertierung wiederaufnehmbar; sherpa-onnx/Piper führen privates On-Device-TTS aus; Media3 mit Ogg/Opus hält Audio bei gemessenen 15,97 MB/h.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Veröffentlichten Code ansehen",
        description:
          "Diese Seite installiert kein APK. Öffne das Repository oder die neueste Release, um die Android-App und v1.5.5 zu prüfen.",
        side: "top",
        align: "start",
      },
    ],
    oxidezap: [
      {
        element: '[data-tour="demo-intro"]',
        title: "OxideZap: natives WhatsApp Web für Linux",
        description:
          "Ein Browsertab hat keinen nativen Tray, keine Benachrichtigungen, isolierte Konten oder App-Sperre, während Electron-Wrapper einen zweiten Browser und Node mitbringen. OxideZap ist eine Rust- + GPUI-Shell auf System-WebKitGTK.",
        side: "bottom",
        align: "start",
      },
      {
        element: '[data-tour="oxide-accounts"]',
        title: "Isolierte Konten in einem Fenster",
        description:
          "Jedes Konto erhält einen eigenen WebKit-Datenspeicher und Ungelesen-Zähler; wechsle hier zwischen Privat und Arbeit. Diese Simulation verbindet keine echte WhatsApp-Sitzung.",
        side: "bottom",
        align: "start",
        action: "oxide-account-work",
      },
      {
        element: '[data-tour="oxide-shell"]',
        title: "Funktionen der nativen Shell",
        description:
          "Tray, Benachrichtigungen, globales Kürzel und Befehlspalette leben im nativen GPUI-Chrome. Öffne das Tray-Beispiel, um den Kontostatus der Shell zu sehen.",
        side: "bottom",
        align: "start",
        action: "oxide-tray-open",
      },
      {
        element: '[data-tour="oxide-security"]',
        title: "Sperre und Datenschutz",
        description:
          "Die App-Sperre verbirgt die Webview auf Wunsch und Proxy-Unterstützung hält den Netzwerkpfad konfigurierbar. Klicke Sperren für das Overlay und Entsperren, um die Sitzung zurückzuholen.",
        side: "bottom",
        align: "start",
        action: "oxide-lock-on",
      },
      {
        element: '[data-tour="oxide-performance"]',
        title: "Akku- und Speichermodi",
        description:
          "Speicherspar- und Energiesparmodi reduzieren Hintergrundarbeit in langen Sitzungen. Aktiviere Energiesparen, um den Status zu sehen; verpackt wird als Flatpak, AppImage und SHA-256-geprüfte Updates.",
        side: "bottom",
        align: "start",
        action: "oxide-battery-on",
      },
      {
        element: '[data-tour="demo-stack"]',
        title: "Warum dieser Stack",
        description:
          "Rust + GPUI rendert natives GPU-Chrome ohne Electron, Node oder Chromium; WebKitGTK nutzt die System-Engine und isoliert WhatsApp Web; X11/XWayland ist das explizite Linux-First-Ziel; Flatpak + AppImage lassen Installation und Prüfsummenprüfung beim Nutzer.",
        side: "left",
        align: "start",
      },
      {
        element: '[data-tour="demo-links"]',
        title: "Veröffentlichten Code ansehen",
        description:
          "Diese Portfolioseite simuliert die Shell-Interaktionen; die veröffentlichte App ist Linux-only. Öffne das Repository oder die neueste Release, um v0.1.8 und die Smoke-Tests zu prüfen.",
        side: "top",
        align: "start",
      },
    ],
  },
};
