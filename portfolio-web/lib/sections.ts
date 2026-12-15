import type { SectionId } from "@/content/types";

export interface SectionDefinition {
  id: SectionId;
  command: string;
  path: string;
  title: string;
}

export const SECTIONS: readonly SectionDefinition[] = [
  {
    id: "welcome",
    command: "welcome",
    path: "/",
    title: "welcome",
  },
  {
    id: "about",
    command: "about",
    path: "/about",
    title: "about",
  },
  {
    id: "projects",
    command: "projects",
    path: "/projects",
    title: "projects",
  },
  {
    id: "demos",
    command: "demos",
    path: "/demos",
    title: "demos",
  },
  {
    id: "skills",
    command: "skills",
    path: "/skills",
    title: "skills",
  },
  {
    id: "experience",
    command: "experience",
    path: "/experience",
    title: "experience",
  },
  {
    id: "contact",
    command: "contact",
    path: "/contact",
    title: "contact",
  },
  {
    id: "blog",
    command: "blog",
    path: "/blog",
    title: "blog",
  },
];

const HOME_ALIASES = new Set(["", "~", "/", "..", "."]);

function normalise(value: string): string {
  return value.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
}

export function findSection(value: string): SectionDefinition | undefined {
  if (HOME_ALIASES.has(value.trim())) {
    return SECTIONS[0];
  }

  const key = normalise(value);
  return SECTIONS.find(
    (section) => section.command === key || normalise(section.path) === key,
  );
}

export function sectionCommands(): readonly string[] {
  return SECTIONS.map((section) => section.command);
}

export const HOME_PATH = SECTIONS[0].path;
