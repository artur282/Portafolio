export type Locale = "en" | "es" | "de";

export type SectionId =
  | "welcome"
  | "about"
  | "projects"
  | "demos"
  | "skills"
  | "experience"
  | "contact"
  | "blog";

export type LinkKind =
  | "repository"
  | "demo"
  | "video"
  | "profile"
  | "email"
  | "download"
  | "roadmap";

export interface LinkRef {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface Metric {
  label: string;
  /** `null` means "not measured yet": the UI must never render it as a number. */
  value: string | null;
  note?: string;
}

export type ProjectStatus = "in-construction" | "published" | "previous";

export interface Project {
  id: string;
  name: string;
  kind: string;
  status: ProjectStatus;
  statusLabel: string;
  pitch: string;
  description: string;
  stack: string[];
  metrics: Metric[];
  links: LinkRef[];
  period: string;
  cloneUrl?: string;
}

export interface DemoFeature {
  title: string;
  detail: string;
}

export interface DemoStackChoice {
  name: string;
  why: string;
}

export interface DemoMedia {
  kind: "video" | "image";
  src: string;
  poster?: string;
  width?: number;
  height?: number;
  alt: string;
  caption: string;
}

export interface DemoTourStep {
  element: string;
  title: string;
  description: string;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  action?: string;
}

export interface DemoExperienceCopy {
  backToDemos: string;
  openInteractive: string;
  interactiveDemo: string;
  simulatedNote: string;
  startTour: string;
  restartTour: string;
  resetDemo: string;
  referenceCaptures: string;
  tour: {
    next: string;
    previous: string;
    done: string;
    close: string;
    progressText: string;
  };
  fin: {
    accounts: string;
    netWorth: string;
    subscriptions: string;
    transactions: string;
    date: string;
    merchant: string;
    amount: string;
    filterAll: string;
    filterSubs: string;
    filterIncome: string;
    syncTitle: string;
    syncNow: string;
    resolveConflict: string;
    syncIdle: string;
    syncConflict: string;
    syncResolved: string;
    changeLog: string;
    conflictLine: string;
    importTitle: string;
    importCsv: string;
    confirmImport: string;
    importPreview: string;
    importDone: string;
    duplicateSkipped: string;
    askTitle: string;
    askButton: string;
    askQuestion: string;
    askAnswer: string;
    citations: string;
  };
  studio: {
    library: string;
    importBook: string;
    importHint: string;
    editor: string;
    chapterTitle: string;
    pronunciationAdd: string;
    pronunciationRule: string;
    voices: string;
    voiceLabel: string;
    previewVoice: string;
    previewPlaying: string;
    convert: string;
    converting: string;
    done: string;
    exportTitle: string;
    exportButton: string;
    exported: string;
  };
  aurea: {
    library: string;
    offline: string;
    player: string;
    play: string;
    pause: string;
    speed: string;
    sleep: string;
    sleepOff: string;
    sleepTen: string;
    sleepSentence: string;
    importTitle: string;
    importBook: string;
    importOcr: string;
    importDone: string;
    voices: string;
    installed: string;
    download: string;
  };
  oxidezap: {
    accounts: string;
    accountPersonal: string;
    accountWork: string;
    shell: string;
    tray: string;
    notifications: string;
    lock: string;
    unlock: string;
    locked: string;
    palette: string;
    security: string;
    proxy: string;
    performance: string;
    batterySaver: string;
    lowMemory: string;
    on: string;
    off: string;
  };
  tours: Record<string, DemoTourStep[]>;
}

export interface ProjectDemo {
  id: string;
  name: string;
  statusLabel: string;
  pitch: string;
  problem: string;
  features: DemoFeature[];
  stack: DemoStackChoice[];
  media: DemoMedia[];
  repoHref: string;
  releaseHref: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  command: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  current: boolean;
  impact: string;
  stack: string[];
  bullets: string[];
}

export interface EvidenceItem {
  value: string;
  label: string;
  detail: string;
  href: string;
}

export type BlogStatus = "planned" | "published";

export type NoteId = "fin-sync" | "fin-hybrid-search" | "aurea-audiobooks";

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  status: BlogStatus;
  date: string;
  href?: string;
  noteId?: NoteId;
  tags: string[];
}

export interface CvFile {
  language: "ES" | "EN" | "DE";
  href: string | null;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  headline: string;
  location: string;
  availability: string;
  email: string;
  quote: string;
  summary: string[];
  workingStyle: string[];
  languages: { label: string; level: string }[];
  links: LinkRef[];
  cv: CvFile[];
}

export interface SectionCopy {
  description: string;
}

export interface SectionMeta {
  title: string;
  description: string;
}

export interface UiCopy {
  nav: {
    help: string;
    clear: string;
    language: string;
    sections: string;
    skip: string;
    command: string;
    terminal: string;
    output: string;
  };
  status: {
    open: string;
    online: string;
    openToWork: string;
    available: string;
    short: string;
  };
  sidebar: {
    status: string;
    basedIn: string;
    links: string;
    roleShort: string;
  };
  common: {
    pending: string;
    planned: string;
    copy: string;
    copied: string;
    repository: string;
    roadmap: string;
    demo: string;
    email: string;
    location: string;
    availability: string;
    cv: string;
    language: string;
  };
  welcome: {
    now: string;
    building: string;
    basedIn: string;
    focus: string;
    focusValue: string;
    measured: string;
    moving: string;
    suggestedPath: string;
    hint: string;
    targetDate: string;
  };
  about: {
    howIWork: string;
    languages: string;
    rightNow: string;
    rightNowBody: string;
    focus: string;
    focusBody: string;
  };
  projects: {
    previousWork: string;
    metricsNote: string;
    clone: string;
  };
  demos: {
    problem: string;
    approach: string;
    features: string;
    stack: string;
    why: string;
    media: string;
    walkthrough: string;
    repository: string;
    latestRelease: string;
    note: string;
  };
  skills: {
    note: string;
    expand: string;
    collapse: string;
    hint: string;
  };
  experience: {
    note: string;
  };
  contact: {
    direct: string;
    social: string;
    write: string;
    open: string;
    read: string;
    cvPending: string;
    cvAvailable: string;
    download: string;
    cvNote: string;
    copyEmail: string;
  };
  blog: {
    note: string;
    planned: string;
  };
  notFound: {
    title: string;
    body: string;
    home: string;
  };
}

export interface SiteContent {
  locale: Locale;
  profile: Profile;
  projects: Project[];
  demos: ProjectDemo[];
  skillGroups: SkillGroup[];
  experience: ExperienceItem[];
  evidence: EvidenceItem[];
  posts: BlogPost[];
  sections: Record<SectionId, SectionCopy>;
  meta: Record<SectionId, SectionMeta>;
  ui: UiCopy;
}

export interface TerminalCommandHelp {
  command: string;
  description: string;
}

export interface TerminalCopy {
  placeholder: string;
  hint: string;
  help: {
    title: string;
    filesLabel: string;
    hint: string;
    commands: TerminalCommandHelp[];
  };
  ls: {
    title: string;
    filesLabel: string;
    hint: string;
  };
  errors: {
    missingArg: string;
    missingFile: string;
    noSection: (arg: string) => string;
    noFile: (arg: string) => string;
    notFound: (name: string) => string;
    didYouMean: (name: string) => string;
    tryHelp: string;
    tryLs: string;
    available: (files: string) => string;
  };
  files: {
    aboutTitle: string;
    aboutHow: string;
    aboutLanguages: string;
    stackTitle: string;
    contactTitle: string;
    contactEmail: string;
    contactLocation: string;
    contactStatus: string;
    cvTitle: string;
    cvPending: string;
    cvNote: string;
    projectsTitle: string;
    projectsStatus: string;
  };
  whoami: {
    email: string;
    more: string;
  };
  neofetch: {
    os: string;
    host: string;
    kernel: string;
    uptime: string;
    shell: string;
    theme: string;
    alwaysOn: string;
    browser: string;
    terminal: string;
    stack: string;
    themeValue: string;
  };
  ai: {
    disabled: string;
  };
  commands: {
    historyTitle: string;
    emptyHistory: string;
    manMissing: string;
    manUnknown: (name: string) => string;
    echoMissing: string;
    cowsayDefault: string;
    blogOpen: string;
    sudo: string;
    exit: string;
  };
}
