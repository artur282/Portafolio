import {
  CONTACT,
  CV_FILES,
  PROJECT_FACTS,
  SKILL_COMMANDS,
  SKILL_ITEMS,
} from "@/content/shared";
import type { SiteContent } from "@/content/types";

const fact = (id: string) => PROJECT_FACTS[id];

export const en: SiteContent = {
  locale: "en",
  profile: {
    name: CONTACT.name,
    handle: CONTACT.handle,
    role: "Backend & AI Engineer",
    headline:
      "Python (FastAPI, PostgreSQL, Docker) + Rust · RAG and hybrid search",
    location: "Valencia, Spain · from February 2027",
    availability:
      "Open to backend / backend-AI roles in Spain from February 2027, and to remote roles across the EU.",
    email: CONTACT.email,
    photo: "/images/luis-cruz.jpg",
    quote:
      "I'd rather ship a measured, boring system than a brilliant demo that can't survive an audit.",
    summary: [
      "I build backend APIs and data systems with Python (FastAPI, SQLAlchemy, PostgreSQL), and systems tools with Rust.",
      "I care about the hard part: multi-tenant isolation, data consistency, measured performance, and code another person can read without asking me anything.",
      "Design before coding: schema, contracts and trade-offs written down. CI from the first commit, integration tests against real services, and metrics before adjectives.",
    ],
    workingStyle: [
      "Schema, contracts and trade-offs written before the first line of code.",
      "CI from the first commit; integration tests against real services, not mocks.",
      "A number without a baseline is marketing. If it is not measured, it is not published.",
    ],
    languages: [
      { label: "Spanish", level: "native" },
      { label: "English", level: "intermediate" },
      { label: "German", level: "in progress" },
    ],
    links: [
      { label: "github.com/artur282", href: CONTACT.github, kind: "profile" },
      { label: "linkedin.com/in/luis-c", href: CONTACT.linkedin, kind: "profile" },
      { label: "Portfolio roadmap", href: CONTACT.hub, kind: "roadmap" },
    ],
    cv: CV_FILES,
  },
  projects: [
    {
      ...fact("caliber"),
      kind: "Search & RAG quality lab",
      statusLabel: "Plan published · 2026",
      pitch:
        "A quality lab for search and RAG: load a corpus and golden questions, run comparable experiments and publish reproducible metrics.",
      description:
        "The plan covers full-text, vector and hybrid retrieval behind a stable config hash, with recall@5, recall@10, MRR and nDCG@10 in a one-page evidence console. The 60-second demo will run three configurations and show the table.",
      metrics: [
        { label: "recall@5", value: null },
        { label: "recall@10", value: null },
        { label: "MRR", value: null },
        { label: "nDCG@10", value: null },
      ],
      links: [
        {
          label: "repository",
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
      kind: "Durable execution engine",
      statusLabel: "Plan published · 2026",
      pitch:
        "A durable execution engine in Rust: workflows that survive crashes.",
      description:
        "The plan covers an event-sourced journal, retries, durable timers, signals and exactly-once effects verified by crash-injection tests. The 60-second demo will kill a worker mid-checkout and show one charge in the ledger.",
      metrics: [
        { label: "p95 latency", value: null },
        { label: "throughput", value: null },
        { label: "recovery time", value: null },
      ],
      links: [
        {
          label: "repository",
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
      kind: "Rust desktop utility",
      statusLabel: "supporting open source · published releases",
      pitch: "Linux desktop utility that frees up ports.",
      description:
        "A port scanner with a system-tray interface, MIT licensed, with published releases.",
      metrics: [],
      links: [
        {
          label: "repository",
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
      category: "Languages",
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
      category: "Data",
      command: SKILL_COMMANDS.data,
      items: SKILL_ITEMS.data,
    },
    {
      id: "ai",
      category: "AI",
      command: SKILL_COMMANDS.ai,
      items: SKILL_ITEMS.ai,
    },
    {
      id: "infrastructure",
      category: "Infrastructure",
      command: SKILL_COMMANDS.infrastructure,
      items: SKILL_ITEMS.infrastructure,
    },
    {
      id: "practices",
      category: "Practices",
      command: SKILL_COMMANDS.practices,
      items: SKILL_ITEMS.practices,
    },
  ],
  experience: [
    {
      id: "alcaravan",
      company: "Sistemas Tecnológicos Alcaraván",
      role: "Analyst",
      period: "Sept 2025 — present",
      location: "Venezuela",
      current: true,
      bullets: [
        "Worked directly on architecture decisions and product requirements, keeping the software scalable.",
        "Ran code reviews and mentored engineers to keep the code clean and maintainable.",
        "Solved complex problems and bottlenecks in data flows and business logic.",
      ],
    },
    {
      id: "cedtec",
      company: "CEDTEC — Centro de Desarrollo Tecnológico",
      role: "Backend Developer / Development Architect",
      period: "Nov 2024 — Aug 2025",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      bullets: [
        "Designed and built REST APIs with Python and FastAPI, using async SQLAlchemy over PostgreSQL.",
        "Owned data modelling and query optimisation: indexes, execution plans and versioned migrations.",
        "Containerised services with Docker for reproducible environments.",
        "Integrated Odoo ERP with custom modules for academic and administrative processes (~360 commits in the internal repository).",
        "Built AI automations with RAG and maintained the team's internal repositories.",
      ],
    },
    {
      id: "cantv",
      company: "CANTV — Compañía Anónima Nacional Teléfonos de Venezuela",
      role: "Technical Support",
      period: "Mar 2024 — Jun 2024",
      location: "San Juan de los Morros, Venezuela",
      current: false,
      bullets: [
        "Diagnosed connectivity and service incidents; supported end users, configured equipment and documented cases.",
      ],
    },
    {
      id: "siembra",
      company: "Siembra TV",
      role: "Master Control Technician",
      period: "2020",
      location: "Venezuela",
      current: false,
      bullets: [
        "Operated broadcast master control: continuity and signal control.",
      ],
    },
  ],
  posts: [
    {
      id: "caliber-lab",
      title: "Building a reproducible RAG evaluation lab",
      summary:
        "Why same config must mean same numbers, and how Caliber turns retrieval experiments into evidence instead of demos.",
      status: "planned",
      date: "January 2027",
      tags: ["RAG", "evaluation", "reproducibility"],
    },
    {
      id: "continuum-journal",
      title: "Durable execution: an event-sourced journal in Rust",
      summary:
        "Crash recovery as a design property, exactly-once effects, and what crash-injection tests can prove.",
      status: "planned",
      date: "January 2027",
      tags: ["Rust", "durability", "systems"],
    },
  ],
  sections: {
    welcome: {
      description:
        "A terminal, not a brochure. Everything here is navigable by command or by keyboard.",
    },
    about: {
      description:
        "Backend engineer working in Python and Rust. I write the design down before the code.",
    },
    projects: {
      description:
        "Two planned systems and three earlier repositories. Every link points at something that exists.",
    },
    skills: {
      description:
        "Tools I have built with, grouped by where they sit in a system. No percentage bars.",
    },
    experience: {
      description: "Where I have worked and what I actually owned.",
    },
    contact: {
      description: "The shortest path is email. No contact form in the middle.",
    },
    blog: {
      description:
        "Two technical posts, written after the systems they describe are measured.",
    },
  },
  meta: {
    welcome: {
      title: "Luis Cruz — Backend & AI Engineer",
      description:
        "Interactive terminal portfolio: backend and AI engineering in Python and Rust, with the real state of every project.",
    },
    about: {
      title: "About",
      description:
        "Backend engineer working in Python and Rust: multi-tenant isolation, data consistency and measured performance.",
    },
    projects: {
      title: "Projects",
      description:
        "Caliber and Continuum plans published, plus earlier open-source work with verified capabilities and no invented metrics.",
    },
    skills: {
      title: "Skills",
      description:
        "The backend, data, AI and infrastructure tools used to build the projects on this site.",
    },
    experience: {
      title: "Experience",
      description:
        "Backend work at CEDTEC, technical support at CANTV, and broadcast master control at Siembra TV.",
    },
    contact: {
      title: "Contact",
      description:
        "Email, GitHub and LinkedIn. Open to backend and backend-AI roles in Spain from February 2027 and remote across the EU.",
    },
    blog: {
      title: "Blog",
      description:
        "Two technical posts on reproducible RAG evaluation and durable execution in Rust, scheduled for January 2027.",
    },
  },
  ui: {
    nav: {
      help: "help",
      clear: "clear",
      language: "Language",
      sections: "Sections",
      skip: "Skip to terminal",
      command: "Command",
      terminal: "Interactive terminal",
      output: "Terminal output",
    },
    status: {
      open: "open",
      online: "online",
      openToWork: "open to work",
      available: "available from February 2027",
      short: "Spain · Feb 2027 · remote EU",
    },
    sidebar: {
      status: "status",
      basedIn: "based in",
      links: "links",
      roleShort: "Backend & AI",
    },
    common: {
      pending: "pending",
      planned: "planned",
      copy: "copy",
      copied: "copied",
      repository: "repository",
      roadmap: "roadmap",
      email: "email",
      location: "location",
      availability: "availability",
      cv: "CV",
      language: "language",
    },
    welcome: {
      now: "now",
      building: "Planning Caliber + Continuum",
      basedIn: "based in",
      focus: "focus",
      focusValue: "Backend · data · RAG · Rust",
      measured: "Measured, not claimed",
      moving: "Moving to Spain · Feb 2027",
      suggestedPath: "suggested path",
      hint: "Type help for the command list, ls to list sections, and cd <section> to move around. Tab autocompletes; ↑ ↓ walk the history.",
      targetDate: "December 2026",
    },
    about: {
      howIWork: "How I work",
      languages: "Languages",
      rightNow: "Right now",
      rightNowBody:
        "Publishing two plans: a search and RAG quality lab, and a durable execution engine in Rust. The code will follow in small, verifiable phases.",
      focus: "Current focus",
      focusBody:
        "Open-source work with measured outcomes. Every project closes with a README, ADRs and numbers a reviewer can reproduce.",
    },
    projects: {
      previousWork: "previous work",
      metricsNote:
        "Numbers are published only when the project README has them. Caliber and Continuum are at the plan stage, so their metrics stay marked as pending — never estimated.",
      clone: "git clone",
    },
    skills: {
      note: "A skill is a tool I have used to build something, not a number. If a technology is not here, I am not claiming it.",
      expand: "Expand",
      collapse: "Collapse",
      hint: "Click a terminal card to explore the stack.",
    },
    experience: {
      note: "Current role marked with a filled node. The timeline keeps only what can be explained in an interview.",
    },
    contact: {
      direct: "Direct contact",
      social: "Social links",
      write: "write",
      open: "open",
      read: "read",
      cvPending: "pending",
      cvAvailable: "available",
      download: "download",
      cvNote:
        "Spanish PDF available (public version without ID, address, phone or annexes). English and German versions are pending.",
      copyEmail: "Copy email",
    },
    blog: {
      note: "No placeholder posts: a title appears here when the article is written, and the link appears when it is published. Both are scheduled for January 2027.",
      planned: "planned",
    },
    notFound: {
      title: "not found",
      body: "That route exists in the URL bar, not in this terminal. The sections are listed by ls.",
      home: "cd ~",
    },
  },
};
