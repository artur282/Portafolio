import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { SECTIONS, findSection } from "@/lib/sections";

const appRoot = join(
  fileURLToPath(new URL("..", import.meta.url)),
  "app",
  "[locale]",
);

function pageFile(path: string): string {
  return path === "/"
    ? join(appRoot, "page.tsx")
    : join(appRoot, path.slice(1), "page.tsx");
}

describe("section registry", () => {
  it("has one unique id, command and path per section", () => {
    const ids = SECTIONS.map((section) => section.id);
    const commands = SECTIONS.map((section) => section.command);
    const paths = SECTIONS.map((section) => section.path);

    expect(new Set(ids).size).toBe(SECTIONS.length);
    expect(new Set(commands).size).toBe(SECTIONS.length);
    expect(new Set(paths).size).toBe(SECTIONS.length);
  });

  it("resolves sections by command and by route", () => {
    for (const section of SECTIONS) {
      expect(findSection(section.command)?.id).toBe(section.id);
      expect(findSection(section.path)?.id).toBe(section.id);
    }
  });

  it("resolves the home aliases to welcome", () => {
    for (const alias of ["", "~", "/", "..", "welcome", "/welcome"]) {
      expect(findSection(alias)?.id).toBe("welcome");
    }
  });

  it("returns undefined for an unknown section", () => {
    expect(findSection("nope")).toBeUndefined();
  });

  it("has a real localized route file for every section", () => {
    for (const section of SECTIONS) {
      expect(existsSync(pageFile(section.path)), pageFile(section.path)).toBe(
        true,
      );
    }
  });

  it("has a locale layout", () => {
    expect(existsSync(join(appRoot, "layout.tsx"))).toBe(true);
  });
});
