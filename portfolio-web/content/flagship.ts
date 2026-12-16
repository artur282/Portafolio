import type { Locale } from "@/content/types";

export interface FlagshipOption {
  name: string;
  verdict: string;
  body: string;
  chosen: boolean;
}

export interface FlagshipProofItem {
  value: string;
  label: string;
  detail: string;
  href: string;
}

export interface FlagshipCopy {
  kicker: string;
  title: string;
  lead: string;
  meta: string[];
  problem: { title: string; body: string };
  constraints: { title: string; items: string[] };
  options: { title: string; items: FlagshipOption[] };
  decision: { title: string; body: string };
  outcome: { title: string; intro: string; items: string[] };
  change: { title: string; body: string };
  proof: {
    title: string;
    note: string;
    items: FlagshipProofItem[];
    commandsTitle: string;
    commands: string[];
    repoLabel: string;
    readmeLabel: string;
    releaseLabel: string;
    ciLabel: string;
    syncNoteLabel: string;
    hybridNoteLabel: string;
    architectureLabel: string;
  };
}

const es: FlagshipCopy = {
  kicker: "Caso estrella · Fin",
  title: "Fin: dinero local-first sin perder decisiones",
  lead:
    "Una billetera personal multiplataforma donde cada cliente puede escribir sin red y el servidor sigue siendo la fuente de verdad. El reto no era sumar pantallas: era hacer que reintentos, cursores y conflictos fueran predecibles.",
  meta: ["Fin · v0.1.4", "FastAPI · PostgreSQL · Rust · Kotlin", "Fase 1 pública"],
  problem: {
    title: "El problema",
    body:
      "Los gastos se editan desde web, escritorio, Android y CLI, muchas veces sin conexión. Si el servidor aplica cada envío como nuevo, un reintento duplica un cargo; si gana el último que llega, una edición válida desaparece sin aviso.",
  },
  constraints: {
    title: "Restricciones de diseño",
    items: [
      "Clientes offline con espejo local y outbox; el servidor debe poder rechazar o resolver sin perder historia.",
      "Dinero en unidades menores enteras y tasas de cambio en micros enteros, nunca floats.",
      "Tests de API contra PostgreSQL real, no SQLite, por JSONB y comportamiento de producción.",
      "IA opcional con claves cifradas y degradación clara cuando no hay proveedor.",
      "Autoalojable con Docker Compose y presupuesto cero de infraestructura.",
    ],
  },
  options: {
    title: "Alternativas evaluadas",
    items: [
      {
        name: "Change log autoritativo + outbox idempotente",
        verdict: "Elegida",
        body: "Cada mutación lleva mutation_id; el cliente empuja su outbox y hace pull por un cursor monótono. Los conflictos se muestran y se resuelven explícitamente.",
        chosen: true,
      },
      {
        name: "Last-write-wins",
        verdict: "Descartada",
        body: "Simple de implementar, pero oculta ediciones válidas y hace imposible auditar qué pasó con un cambio.",
        chosen: false,
      },
      {
        name: "CRDT para todas las entidades",
        verdict: "Descartada",
        body: "Resuelve convergencia, pero agrega complejidad de metadatos y vuelve difusa la semántica contable que Fin necesita.",
        chosen: false,
      },
    ],
  },
  decision: {
    title: "La decisión",
    body:
      "Fin separa la acción local (outbox) de la respuesta de red. El servidor mantiene el change log y la versión base; los reintentos son seguros por mutation_id y un conflicto real vuelve al usuario como una elección visible. En paralelo, los clientes nativos pueden operar offline con SQLCipher y sincronizar cuando el servidor está disponible.",
  },
  outcome: {
    title: "Resultado",
    intro:
      "La Fase 1 quedó publicada como Fin v0.1.4 con evidencia reproducible y límites explícitos:",
    items: [
      "Reintentar un push no duplica el efecto.",
      "Los clientes piden solo cambios nuevos mediante un cursor; no recargan la historia completa.",
      "Los conflictos se vuelven una decisión visible en lugar de un last-write-wins silencioso.",
      "La suite, el contrato API y el despliegue self-hosted están documentados y enlazados abajo.",
    ],
  },
  change: {
    title: "Qué cambiaría hoy",
    body:
      "Antes de sumar funciones, cerraría la verificación física pendiente en Android y publicaría benchmarks reproducibles de sincronización y consumo por dispositivo. El siguiente salto no es más superficie: es hacer que la evidencia de rendimiento sea tan fácil de correr como la suite actual.",
  },
  proof: {
    title: "Prueba reproducible",
    note:
      "Cifras y comandos tomados del README público de Fin v0.1.4. Las notas interactivas de sincronización y búsqueda son simulaciones didácticas etiquetadas; el código real está en el repositorio.",
    items: [
      {
        value: "818",
        label: "tests automatizados",
        detail: "API, CLI, web, Android JVM y escritorio.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "42",
        label: "rutas OpenAPI",
        detail: "Contrato versionado y probado contra PostgreSQL.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "7",
        label: "jobs de CI",
        detail: "Workflow público de GitHub Actions.",
        href: "https://github.com/artur282/fin/actions/workflows/ci.yml",
      },
      {
        value: "v0.1.4",
        label: "release pública",
        detail: "Fase 1 con límites documentados.",
        href: "https://github.com/artur282/fin/releases/latest",
      },
    ],
    commandsTitle: "Desde un checkout limpio",
    commands: ["make db-up", "make install", "make web-install", "make check"],
    repoLabel: "Repositorio Fin",
    readmeLabel: "README y comandos",
    releaseLabel: "Última release",
    ciLabel: "Workflow de CI",
    syncNoteLabel: "Leer nota de sincronización",
    hybridNoteLabel: "Leer nota de búsqueda híbrida",
    architectureLabel: "Ver arquitectura interactiva",
  },
};

const en: FlagshipCopy = {
  kicker: "Flagship case · Fin",
  title: "Fin: local-first money without losing decisions",
  lead:
    "A multi-platform personal wallet where every client can write offline while the server remains the source of truth. The challenge was not adding screens: it was making retries, cursors and conflicts predictable.",
  meta: ["Fin · v0.1.4", "FastAPI · PostgreSQL · Rust · Kotlin", "Public Phase 1"],
  problem: {
    title: "The problem",
    body:
      "Expenses are edited from web, desktop, Android and CLI, often offline. If the server treats every push as new, a retry duplicates a charge; if last-write-wins takes over, a valid edit disappears without warning.",
  },
  constraints: {
    title: "Design constraints",
    items: [
      "Offline clients with a local mirror and outbox; the server must reject or resolve without losing history.",
      "Money in integer minor units and FX rates in integer micros, never floats.",
      "API tests against real PostgreSQL, not SQLite, because of JSONB and production behavior.",
      "Optional AI with encrypted keys and clear degradation when no provider is available.",
      "Self-hosted with Docker Compose and zero infrastructure budget.",
    ],
  },
  options: {
    title: "Options considered",
    items: [
      {
        name: "Authoritative change log + idempotent outbox",
        verdict: "Chosen",
        body: "Every mutation carries a mutation_id; the client pushes its outbox and pulls through a monotonic cursor. Conflicts are shown and resolved explicitly.",
        chosen: true,
      },
      {
        name: "Last-write-wins",
        verdict: "Rejected",
        body: "Easy to ship, but it hides valid edits and makes it impossible to audit what happened to a change.",
        chosen: false,
      },
      {
        name: "CRDTs for every entity",
        verdict: "Rejected",
        body: "They solve convergence, but add metadata complexity and blur the accounting semantics Fin needs.",
        chosen: false,
      },
    ],
  },
  decision: {
    title: "The decision",
    body:
      "Fin separates the local action (outbox) from the network response. The server owns the change log and base version; retries are safe through mutation_id, and a real conflict returns to the user as a visible choice. Native clients can also operate offline with SQLCipher and sync when the server is available.",
  },
  outcome: {
    title: "Outcome",
    intro:
      "Phase 1 shipped as Fin v0.1.4 with reproducible evidence and explicit limits:",
    items: [
      "Retrying a push does not duplicate its effect.",
      "Clients request only new changes through a cursor instead of reloading full history.",
      "Conflicts become a visible decision instead of a silent last-write-wins.",
      "The suite, API contract and self-hosted deployment are documented and linked below.",
    ],
  },
  change: {
    title: "What I would change today",
    body:
      "Before adding features, I would close the pending Android physical-device verification and publish reproducible sync and per-device usage benchmarks. The next step is not more surface area: it is making performance evidence as easy to run as the current suite.",
  },
  proof: {
    title: "Reproducible proof",
    note:
      "Figures and commands come from the public Fin v0.1.4 README. The interactive sync and retrieval notes are labeled didactic simulations; the real code lives in the repository.",
    items: [
      {
        value: "818",
        label: "automated tests",
        detail: "API, CLI, web, Android JVM and desktop.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "42",
        label: "OpenAPI paths",
        detail: "Versioned contract tested against PostgreSQL.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "7",
        label: "CI jobs",
        detail: "Public GitHub Actions workflow.",
        href: "https://github.com/artur282/fin/actions/workflows/ci.yml",
      },
      {
        value: "v0.1.4",
        label: "public release",
        detail: "Phase 1 with documented limits.",
        href: "https://github.com/artur282/fin/releases/latest",
      },
    ],
    commandsTitle: "From a clean checkout",
    commands: ["make db-up", "make install", "make web-install", "make check"],
    repoLabel: "Fin repository",
    readmeLabel: "README and commands",
    releaseLabel: "Latest release",
    ciLabel: "CI workflow",
    syncNoteLabel: "Read sync note",
    hybridNoteLabel: "Read hybrid search note",
    architectureLabel: "View interactive architecture",
  },
};

const de: FlagshipCopy = {
  kicker: "Leitprojekt · Fin",
  title: "Fin: Local-First-Geld ohne verlorene Entscheidungen",
  lead:
    "Eine plattformübergreifende persönliche Finanz-App, bei der jeder Client offline schreiben kann und der Server die Quelle der Wahrheit bleibt. Die Herausforderung war nicht mehr Oberfläche, sondern vorhersagbare Wiederholungen, Cursor und Konflikte.",
  meta: ["Fin · v0.1.4", "FastAPI · PostgreSQL · Rust · Kotlin", "Öffentliche Phase 1"],
  problem: {
    title: "Das Problem",
    body:
      "Ausgaben werden über Web, Desktop, Android und CLI bearbeitet, oft offline. Behandelt der Server jeden Push als neu, verdoppelt ein Wiederholungsversuch eine Buchung; gewinnt Last-Write-Wins, verschwindet eine gültige Änderung ohne Hinweis.",
  },
  constraints: {
    title: "Design-Restriktionen",
    items: [
      "Offline-Clients mit lokalem Spiegel und Outbox; der Server muss ablehnen oder auflösen, ohne Historie zu verlieren.",
      "Geld in ganzzahligen Minor Units und FX-Kurse in Integer-Mikros, niemals Floats.",
      "API-Tests gegen echtes PostgreSQL statt SQLite wegen JSONB und Produktionsverhalten.",
      "Optionale KI mit verschlüsselten Schlüsseln und klarer Degradation ohne Anbieter.",
      "Selbst hostbar mit Docker Compose und ohne Infrastruktur-Budget.",
    ],
  },
  options: {
    title: "Bewertete Alternativen",
    items: [
      {
        name: "Autoritatives Change Log + idempotente Outbox",
        verdict: "Gewählt",
        body: "Jede Mutation trägt eine mutation_id; der Client pusht seine Outbox und zieht über einen monotonen Cursor. Konflikte werden sichtbar gemacht und explizit gelöst.",
        chosen: true,
      },
      {
        name: "Last-Write-Wins",
        verdict: "Verworfen",
        body: "Einfach umzusetzen, aber verbirgt gültige Änderungen und macht einen Audit unmöglich.",
        chosen: false,
      },
      {
        name: "CRDTs für alle Entitäten",
        verdict: "Verworfen",
        body: "Sie lösen Konvergenz, bringen aber Metadaten-Komplexität und verwischen die Buchhaltungssemantik.",
        chosen: false,
      },
    ],
  },
  decision: {
    title: "Die Entscheidung",
    body:
      "Fin trennt die lokale Aktion (Outbox) von der Netzwerkantwort. Der Server besitzt Change Log und Basisversion; Wiederholungen sind über mutation_id sicher, und echte Konflikte gehen als sichtbare Entscheidung an den Nutzer zurück. Native Clients können mit SQLCipher offline arbeiten und synchronisieren, sobald der Server erreichbar ist.",
  },
  outcome: {
    title: "Ergebnis",
    intro:
      "Phase 1 wurde als Fin v0.1.4 mit nachprüfbarer Evidenz und klaren Grenzen veröffentlicht:",
    items: [
      "Ein erneuter Push verdoppelt die Wirkung nicht.",
      "Clients fragen über einen Cursor nur neue Änderungen ab.",
      "Konflikte werden zu einer sichtbaren Entscheidung statt zu stillem Last-Write-Wins.",
      "Suite, API-Vertrag und selbst gehostetes Deployment sind dokumentiert und unten verlinkt.",
    ],
  },
  change: {
    title: "Was ich heute ändern würde",
    body:
      "Vor neuen Features würde ich die ausstehende physische Android-Verifikation abschließen und reproduzierbare Sync- sowie Geräte-Benchmarks veröffentlichen. Der nächste Schritt ist keine neue Oberfläche, sondern Performance-Evidenz, die so leicht ausführbar ist wie die aktuelle Suite.",
  },
  proof: {
    title: "Reproduzierbarer Nachweis",
    note:
      "Zahlen und Befehle stammen aus dem öffentlichen Fin-README v0.1.4. Die interaktiven Sync- und Retrieval-Notizen sind gekennzeichnete didaktische Simulationen; der echte Code liegt im Repository.",
    items: [
      {
        value: "818",
        label: "automatisierte Tests",
        detail: "API, CLI, Web, Android-JVM und Desktop.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "42",
        label: "OpenAPI-Routen",
        detail: "Versionierter Vertrag, getestet gegen PostgreSQL.",
        href: "https://github.com/artur282/fin",
      },
      {
        value: "7",
        label: "CI-Jobs",
        detail: "Öffentlicher GitHub-Actions-Workflow.",
        href: "https://github.com/artur282/fin/actions/workflows/ci.yml",
      },
      {
        value: "v0.1.4",
        label: "öffentliches Release",
        detail: "Phase 1 mit dokumentierten Grenzen.",
        href: "https://github.com/artur282/fin/releases/latest",
      },
    ],
    commandsTitle: "Aus einem sauberen Checkout",
    commands: ["make db-up", "make install", "make web-install", "make check"],
    repoLabel: "Fin-Repository",
    readmeLabel: "README und Befehle",
    releaseLabel: "Letztes Release",
    ciLabel: "CI-Workflow",
    syncNoteLabel: "Sync-Notiz lesen",
    hybridNoteLabel: "Hybrid-Search-Notiz lesen",
    architectureLabel: "Interaktive Architektur ansehen",
  },
};

export const FLAGSHIP_CASE: Record<Locale, FlagshipCopy> = { es, en, de };
