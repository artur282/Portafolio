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
  { language: "EN", href: "/cv/Luis_Cruz_CV_EN.pdf" },
  { language: "DE", href: "/cv/Luis_Cruz_CV_DE.pdf" },
];

export interface ProjectFact {
  id: string;
  name: string;
  status: ProjectStatus;
  stack: string[];
  cloneUrl?: string;
}

export const PROJECT_FACTS: Record<string, ProjectFact> = {
  fin: {
    id: "fin",
    name: "Fin",
    status: "published",
    stack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "React",
      "Tauri 2",
      "Kotlin / Compose",
      "SQLCipher",
      "Docker Compose",
    ],
    cloneUrl: `${CONTACT.github}/fin.git`,
  },
  "aurea-studio": {
    id: "aurea-studio",
    name: "Aurea Studio",
    status: "published",
    stack: ["Rust", "egui / eframe", "Piper", "FFmpeg", "SQLite", "MCP"],
    cloneUrl: `${CONTACT.github}/aurea-studio.git`,
  },
  aurea: {
    id: "aurea",
    name: "Áurea",
    status: "published",
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Room",
      "Media3",
      "sherpa-onnx",
      "Piper",
    ],
    cloneUrl: `${CONTACT.github}/aurea.git`,
  },
  oxidezap: {
    id: "oxidezap",
    name: "OxideZap",
    status: "published",
    stack: ["Rust", "GPUI", "WebKitGTK", "Linux", "Flatpak", "AppImage"],
    cloneUrl: `${CONTACT.github}/oxidezap.git`,
  },
};

export const SKILL_ITEMS: Record<string, string[]> = {
  languages: ["Python", "Rust", "Kotlin", "TypeScript", "JavaScript", "SQL"],
  backend: [
    "FastAPI",
    "Django",
    "SQLAlchemy",
    "Pydantic",
    "REST APIs",
    "WebSockets",
  ],
  native: [
    "Jetpack Compose",
    "GPUI",
    "egui / eframe",
    "Tauri 2",
    "WebKitGTK",
    "Kotlin",
  ],
  frontend: ["React", "React Native", "Next.js", "Tailwind CSS"],
  data: [
    "PostgreSQL",
    "SQLite",
    "SQLCipher",
    "pgvector",
    "Redis",
    "Elasticsearch",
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
  practices: [
    "pytest",
    "Alembic",
    "Vitest",
    "cargo test",
    "k6",
    "Git",
    "Odoo",
    "Postman",
  ],
};

export const SKILL_COMMANDS: Record<string, string> = {
  languages: "ls -la /skills/languages/",
  backend: "ps aux | grep backend",
  native: "ls -la /skills/native/",
  frontend: "ls -la /skills/frontend/",
  data: "show databases;",
  ai: "python -m pip list | grep ai",
  infrastructure: "docker ps --format '{{.Names}}'",
  practices: "git log --oneline -3",
};
