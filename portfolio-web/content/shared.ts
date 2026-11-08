import type { CvFile, ProjectStatus } from "@/content/types";

export const CONTACT = {
  name: "Luis Cruz",
  handle: "luis",
  email: "luisarturocruz57@gmail.com",
  github: "https://github.com/artur282",
  linkedin: "https://www.linkedin.com/in/luis-c-47a498220",
  hub: "https://github.com/artur282/Portafolio",
} as const;

export const CV_FILES: CvFile[] = [
  { language: "ES", href: "/cv/Luis_Cruz_CV_ES.pdf" },
  { language: "EN", href: null },
  { language: "DE", href: null },
];

export interface ProjectFact {
  id: string;
  name: string;
  status: ProjectStatus;
  stack: string[];
  cloneUrl?: string;
}

export const PROJECT_FACTS: Record<string, ProjectFact> = {
  caliber: {
    id: "caliber",
    name: "Caliber",
    status: "in-construction",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pgvector", "Docker"],
  },
  continuum: {
    id: "continuum",
    name: "Continuum",
    status: "in-construction",
    stack: ["Rust", "Tokio", "Axum", "SQLx", "PostgreSQL", "Docker"],
  },
  portslayer: {
    id: "portslayer",
    name: "PortSlayer",
    status: "previous",
    stack: ["Rust", "Linux"],
    cloneUrl: `${CONTACT.github}/PortSlayer.git`,
  },
};

export const SKILL_ITEMS: Record<string, string[]> = {
  languages: ["Python", "Rust", "TypeScript", "JavaScript", "SQL"],
  backend: [
    "FastAPI",
    "Django",
    "SQLAlchemy",
    "Pydantic",
    "REST APIs",
    "WebSockets",
  ],
  frontend: ["React", "React Native", "Next.js", "Tailwind CSS"],
  data: [
    "PostgreSQL",
    "pgvector",
    "Redis",
    "Elasticsearch",
    "SQLite",
    "Supabase",
  ],
  ai: ["RAG", "LangChain", "LLM integration", "RAGAS", "MCP"],
  infrastructure: [
    "Docker",
    "Docker Compose",
    "GitHub Actions",
    "OpenTelemetry",
    "Linux",
    "Bash",
  ],
  practices: ["pytest", "Alembic", "k6", "Git", "Odoo", "Postman"],
};

export const SKILL_COMMANDS: Record<string, string> = {
  languages: "ls -la /skills/languages/",
  backend: "ps aux | grep backend",
  frontend: "ls -la /skills/frontend/",
  data: "show databases;",
  ai: "python -m pip list | grep ai",
  infrastructure: "docker ps --format '{{.Names}}'",
  practices: "git log --oneline -3",
};
