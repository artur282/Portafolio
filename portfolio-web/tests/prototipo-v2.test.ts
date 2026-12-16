import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { TECH_SCENE_NAMES } from "@/components/prototipo-v2/TechScenes";
import { TECH_LOGOS } from "@/components/prototipo-v2/techLogosData";
import { FLAGSHIP_CASE } from "@/content/flagship";
import { SKILL_ITEMS } from "@/content/shared";
import {
  PROTOTYPE_V2_COPY,
  PROTOTYPE_V2_SECTIONS,
} from "@/lib/prototipo-v2-copy";
import {
  V2_INTERACTION_COPY,
  V2_SCENARIO_VALUES,
  type V2InteractionCopy,
} from "@/lib/prototipo-v2-interactions";

function leaves(value: unknown, path = ""): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => leaves(item, `${path}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) =>
      leaves(item, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

const personalDataPattern =
  /2027|febrero|february|februar|españa|spain|spanien|valencia|mudanza|relocation|umzug|remoto|remote/i;

describe("prototype v2 copy", () => {
  it("keeps the same keys and arrays across es/en/de", () => {
    const reference = leaves(PROTOTYPE_V2_COPY.es).map(([path]) => path);
    for (const locale of ["en", "de"] as const) {
      expect(leaves(PROTOTYPE_V2_COPY[locale]).map(([path]) => path)).toEqual(reference);
    }
  });

  it("has no empty strings", () => {
    for (const locale of ["es", "en", "de"] as const) {
      for (const [path, value] of leaves(PROTOTYPE_V2_COPY[locale])) {
        expect(value.trim(), `${locale}:${path}`).not.toBe("");
      }
    }
  });

  it("keeps the copy professional-only", () => {
    for (const locale of ["es", "en", "de"] as const) {
      for (const [path, value] of leaves(PROTOTYPE_V2_COPY[locale])) {
        expect(personalDataPattern.test(value), `${locale}:${path} -> ${value}`).toBe(false);
      }
      expect(personalDataPattern.test(PROTOTYPE_V2_SECTIONS[locale].join(" "))).toBe(false);
    }
  });

  it("lists all seven sections in order", () => {
    for (const locale of ["es", "en", "de"] as const) {
      expect(PROTOTYPE_V2_SECTIONS[locale]).toEqual([
        "profile",
        "projects",
        "demos",
        "stack",
        "experience",
        "blog",
        "contact",
      ]);
    }
  });
});

describe("v2-only site structure", () => {
  it("serves the dossier from the root and keeps legacy route folders removed", () => {
    const appRoot = join(process.cwd(), "app");
    expect(readFileSync(join(appRoot, "page.tsx"), "utf8")).toContain("PrototypeV2App");
    for (const removed of ["[locale]", "prototipo", "prototipo-v2"]) {
      expect(existsSync(join(appRoot, removed)), removed).toBe(false);
    }
  });
});

describe("v2 Stack scenes", () => {
  it("has a dedicated animation scene for every technology", () => {
    const technologies = [...new Set(Object.values(SKILL_ITEMS).flat())];
    expect(technologies.filter((tech) => !TECH_SCENE_NAMES.includes(tech))).toEqual([]);
    expect(TECH_SCENE_NAMES.sort()).toEqual([...technologies].sort());
    expect(Object.keys(TECH_LOGOS).sort()).toEqual([...technologies].sort());
    expect(Object.values(TECH_LOGOS).every((logo) => logo.kind === "img" || logo.kind === "multi" || logo.body.length > 100)).toBe(true);
  });
});

describe("flagship Fin case", () => {
  it("keeps trilingual parity and reproducible proof metadata", () => {
    const reference = leaves(FLAGSHIP_CASE.es).map(([path]) => path);
    for (const locale of ["en", "de"] as const) {
      expect(leaves(FLAGSHIP_CASE[locale]).map(([path]) => path)).toEqual(reference);
    }
    for (const locale of ["es", "en", "de"] as const) {
      const copy = FLAGSHIP_CASE[locale];
      for (const [path, value] of leaves(copy)) {
        expect(value.trim(), `${locale}:${path}`).not.toBe("");
        expect(personalDataPattern.test(value), `${locale}:${path}`).toBe(false);
      }
      expect(copy.proof.commands).toEqual([
        "make db-up",
        "make install",
        "make web-install",
        "make check",
      ]);
      expect(copy.proof.items).toHaveLength(4);
      expect(copy.proof.items.every((item) => item.href.startsWith("https://"))).toBe(true);
      expect(copy.options.items.filter((item) => item.chosen)).toHaveLength(1);
    }
  });
});

describe("prototype v2 interactive copy", () => {
  it("keeps the same keys across es/en/de", () => {
    const reference = leaves(V2_INTERACTION_COPY.es).map(([path]) => path);
    for (const locale of ["en", "de"] as const) {
      expect(leaves(V2_INTERACTION_COPY[locale]).map(([path]) => path)).toEqual(reference);
    }
  });

  it("has no empty strings and stays professional-only", () => {
    for (const locale of ["es", "en", "de"] as const) {
      for (const [path, value] of leaves(V2_INTERACTION_COPY[locale])) {
        expect(value.trim(), `${locale}:${path}`).not.toBe("");
        expect(personalDataPattern.test(value), `${locale}:${path} -> ${value}`).toBe(false);
      }
    }
  });

  it("provides complete architecture walkthroughs for the four projects", () => {
    for (const locale of ["es", "en", "de"] as const) {
      const copy: V2InteractionCopy = V2_INTERACTION_COPY[locale];
      expect(Object.keys(copy.projects)).toEqual([
        "fin",
        "aurea-studio",
        "aurea",
        "oxidezap",
      ]);
      for (const project of Object.values(copy.projects)) {
        expect(project.nodes).toHaveLength(4);
        expect(project.edges).toHaveLength(3);
        expect(project.steps).toHaveLength(3);
      }
      expect(copy.rive.scenarios).toHaveLength(3);
      expect(copy.syncLab.steps).toHaveLength(3);
      expect(copy.syncLab.scenario).toHaveLength(3);
      expect(copy.searchLab.queries).toHaveLength(3);
      expect(copy.searchLab.results).toHaveLength(3);
      expect(copy.pipelineLab.stages).toHaveLength(5);
    }
  });

  it("keeps three numeric Rive scenarios with three values each", () => {
    expect(V2_SCENARIO_VALUES).toHaveLength(3);
    for (const scenario of V2_SCENARIO_VALUES) {
      expect(scenario).toHaveLength(3);
      expect(scenario.every((value) => typeof value === "number" && Number.isFinite(value))).toBe(
        true,
      );
    }
  });

  it("ships three localized interactive MDX notes without personal data", () => {
    const expected: Record<string, string> = {
      "fin-sync": "<SyncPlayground",
      "fin-hybrid-search": "<HybridSearchLab",
      "aurea-audiobooks": "<BundlePipelineLab",
    };
    for (const locale of ["es", "en", "de"] as const) {
      for (const [noteId, marker] of Object.entries(expected)) {
        const note = readFileSync(
          join(process.cwd(), "content", "prototipo-v2", `${noteId}-${locale}.mdx`),
          "utf8",
        );
        expect(note.length, `${noteId}-${locale}`).toBeGreaterThan(600);
        expect(note, noteId).toContain(marker);
        expect(personalDataPattern.test(note), `${noteId}-${locale}`).toBe(false);
      }
    }
  });
});
