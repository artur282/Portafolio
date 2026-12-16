"use client";

import type { CSSProperties, ReactNode } from "react";

import { publicPath } from "@/lib/paths";
import { TECH_LOGOS, type TechLogoItem } from "./techLogosData";

type Motion =
  | "float"
  | "breathe"
  | "sway"
  | "pop"
  | "slide"
  | "tilt"
  | "jitter"
  | "bounce"
  | "spin"
  | "blink";

type MotifName =
  | "orbit"
  | "gear"
  | "chevrons"
  | "code"
  | "rows"
  | "bolt"
  | "layers"
  | "link"
  | "shield"
  | "methods"
  | "duplex"
  | "grid"
  | "sliders"
  | "ring"
  | "phone"
  | "routes"
  | "wave"
  | "search"
  | "flow"
  | "links"
  | "bars"
  | "containers"
  | "pipeline"
  | "traces"
  | "terminal"
  | "checks"
  | "branch"
  | "load"
  | "lock"
  | "vectors"
  | "keys"
  | "blocks"
  | "prompt"
  | "send";

interface LogoSceneConfig {
  accent: string;
  accent2?: string;
  motif: MotifName;
  motion: Motion;
  size: number;
}

const SCENES: Record<string, LogoSceneConfig> = {
  Python: { accent: "#3776ab", accent2: "#ffd43b", motif: "orbit", motion: "breathe", size: 118 },
  Rust: { accent: "#ce422b", accent2: "#f5c542", motif: "gear", motion: "sway", size: 112 },
  Kotlin: { accent: "#7f52ff", accent2: "#c711e1", motif: "chevrons", motion: "tilt", size: 128 },
  TypeScript: { accent: "#3178c6", accent2: "#3178c6", motif: "code", motion: "pop", size: 118 },
  JavaScript: { accent: "#f7df1e", accent2: "#13202b", motif: "code", motion: "bounce", size: 108 },
  SQL: { accent: "#00758f", accent2: "#336791", motif: "rows", motion: "float", size: 108 },

  FastAPI: { accent: "#009688", accent2: "#13202b", motif: "bolt", motion: "slide", size: 132 },
  Django: { accent: "#092e20", accent2: "#44b78b", motif: "layers", motion: "float", size: 120 },
  SQLAlchemy: { accent: "#d71f00", accent2: "#13202b", motif: "link", motion: "tilt", size: 126 },
  Pydantic: { accent: "#e92063", accent2: "#f6c5d5", motif: "shield", motion: "breathe", size: 124 },
  "REST APIs": { accent: "#6ba539", accent2: "#1e4e9c", motif: "methods", motion: "pop", size: 128 },
  WebSockets: { accent: "#231f20", accent2: "#1b8b88", motif: "duplex", motion: "sway", size: 120 },

  "Jetpack Compose": { accent: "#4285f4", accent2: "#3ddc84", motif: "layers", motion: "pop", size: 126 },
  GPUI: { accent: "#13202b", accent2: "#1e4e9c", motif: "grid", motion: "breathe", size: 118 },
  "egui / eframe": { accent: "#e85d04", accent2: "#1e4e9c", motif: "sliders", motion: "jitter", size: 94 },
  "Tauri 2": { accent: "#ffc131", accent2: "#24c8db", motif: "ring", motion: "float", size: 120 },
  WebKitGTK: { accent: "#1e88e5", accent2: "#42a5f5", motif: "ring", motion: "spin", size: 118 },

  React: { accent: "#00d8ff", accent2: "#13202b", motif: "orbit", motion: "breathe", size: 122 },
  "React Native": { accent: "#61dafb", accent2: "#13202b", motif: "phone", motion: "float", size: 108 },
  "Next.js": { accent: "#13202b", accent2: "#ffffff", motif: "routes", motion: "slide", size: 92 },
  "Tailwind CSS": { accent: "#06b6d4", accent2: "#38bdf8", motif: "wave", motion: "sway", size: 134 },

  PostgreSQL: { accent: "#336791", accent2: "#1e4e9c", motif: "rows", motion: "breathe", size: 126 },
  SQLite: { accent: "#003b57", accent2: "#0f80cc", motif: "code", motion: "float", size: 134 },
  SQLCipher: { accent: "#336791", accent2: "#13202b", motif: "lock", motion: "breathe", size: 126 },
  pgvector: { accent: "#336791", accent2: "#d65a3a", motif: "vectors", motion: "float", size: 126 },
  Redis: { accent: "#dc382d", accent2: "#13202b", motif: "keys", motion: "pop", size: 126 },
  Elasticsearch: { accent: "#fec514", accent2: "#0077cc", motif: "search", motion: "sway", size: 126 },
  Supabase: { accent: "#3ecf8e", accent2: "#13202b", motif: "bolt", motion: "breathe", size: 126 },

  RAG: { accent: "#3b82f6", accent2: "#10b981", motif: "flow", motion: "slide", size: 128 },
  LangChain: { accent: "#65b741", accent2: "#1c3c3c", motif: "links", motion: "sway", size: 128 },
  "LLM integration": { accent: "#6b5ce7", accent2: "#d65a3a", motif: "orbit", motion: "breathe", size: 58 },
  RAGAS: { accent: "#ff7a45", accent2: "#6b5ce7", motif: "bars", motion: "breathe", size: 150 },
  MCP: { accent: "#13202b", accent2: "#0e9f9a", motif: "links", motion: "sway", size: 128 },

  Docker: { accent: "#2496ed", accent2: "#1b8b88", motif: "containers", motion: "float", size: 132 },
  "Docker Compose": { accent: "#2496ed", accent2: "#0ea5a4", motif: "containers", motion: "pop", size: 118 },
  "GitHub Actions": { accent: "#2088ff", accent2: "#4a7ebf", motif: "pipeline", motion: "pop", size: 112 },
  OpenTelemetry: { accent: "#f5a800", accent2: "#4b6bff", motif: "traces", motion: "slide", size: 136 },
  Linux: { accent: "#f5c542", accent2: "#13202b", motif: "terminal", motion: "float", size: 108 },
  Bash: { accent: "#4eaa25", accent2: "#13202b", motif: "prompt", motion: "pop", size: 118 },

  pytest: { accent: "#0a9edc", accent2: "#696969", motif: "checks", motion: "pop", size: 132 },
  Alembic: { accent: "#d71f00", accent2: "#1e4e9c", motif: "branch", motion: "slide", size: 114 },
  Vitest: { accent: "#fcc72b", accent2: "#729b1b", motif: "bolt", motion: "bounce", size: 132 },
  "cargo test": { accent: "#dea584", accent2: "#2f8a5b", motif: "checks", motion: "float", size: 98 },
  k6: { accent: "#7d64ff", accent2: "#13202b", motif: "load", motion: "pop", size: 104 },
  Git: { accent: "#f05032", accent2: "#13202b", motif: "branch", motion: "sway", size: 132 },
  Odoo: { accent: "#714b67", accent2: "#00a09d", motif: "blocks", motion: "float", size: 66 },
  Postman: { accent: "#ff6c37", accent2: "#13202b", motif: "send", motion: "slide", size: 128 },
};

function Motif({ motif }: { motif: MotifName }) {
  const count =
    motif === "checks" || motif === "blocks" || motif === "containers"
      ? 4
      : motif === "sliders" || motif === "traces" || motif === "bars" || motif === "load"
        ? 4
        : motif === "vectors" || motif === "keys" || motif === "pipeline"
          ? 5
          : 3;
  return (
    <div className={`p2-logo-motif p2-logo-motif--${motif}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, index) => (
        <span key={index} style={{ "--i": index } as CSSProperties} />
      ))}
    </div>
  );
}

function LogoItem({ item }: { item: TechLogoItem }) {
  if (item.kind === "img") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={publicPath(item.src)} alt="" className="p2-logo-img" draggable={false} />
    );
  }
  return (
    <svg
      className="p2-logo-svg"
      viewBox={`0 0 ${item.width} ${item.height}`}
      style={item.color ? { color: item.color } : undefined}
      role="presentation"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: item.body }}
    />
  );
}

function slugify(tech: string) {
  return tech.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export const TECH_SCENE_NAMES = Object.keys(SCENES);

export function TechScene({
  tech,
  fallback,
}: {
  tech: string;
  fallback?: ReactNode;
}) {
  const logo = TECH_LOGOS[tech];
  const config = SCENES[tech];
  if (!logo || !config) return fallback ?? null;
  const slug = slugify(tech);

  return (
    <div
      className={`p2-tech-scene p2-logo-scene p2-logo-scene--${slug}`}
      style={
        {
          "--logo-accent": config.accent,
          "--logo-accent2": config.accent2 ?? config.accent,
          "--logo-size": `${config.size}px`,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <Motif motif={config.motif} />
      <div className="p2-logo-stage">
        <div className={`p2-logo-motion p2-logo-motion--${config.motion}${logo.kind === "multi" ? " has-multi" : ""}`}>
          {logo.kind === "multi" ? (
            <div className="p2-logo-multi">
              {logo.items.map((item, index) => (
                <span key={index} style={{ "--i": index } as CSSProperties}>
                  <LogoItem item={item} />
                </span>
              ))}
            </div>
          ) : (
            <LogoItem item={logo} />
          )}
        </div>
      </div>
    </div>
  );
}
