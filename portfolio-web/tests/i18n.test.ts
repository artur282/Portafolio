import { describe, expect, it } from "vitest";

import { getDemoExperience, getSiteContent } from "@/content";
import type { DemoExperienceCopy, SiteContent } from "@/content/types";
import {
  LOCALES,
  isLocale,
  localizePath,
  switchLocalePath,
} from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";

function stringLeaves(
  value: unknown,
  path = "",
): Array<{ path: string; value: string }> {
  if (typeof value === "string") {
    return [{ path, value }];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      stringLeaves(item, `${path}[${index}]`),
    );
  }

  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, child]) =>
      stringLeaves(child, path ? `${path}.${key}` : key),
    );
  }

  return [];
}

describe("i18n routing", () => {
  it("supports exactly the three shipped locales", () => {
    expect(LOCALES).toEqual(["en", "es", "de"]);
  });

  it("validates locale codes", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("de")).toBe(true);
    expect(isLocale("fr")).toBe(false);
  });

  it("builds localized paths", () => {
    expect(localizePath("en", "/")).toBe("/en");
    expect(localizePath("es", "/about")).toBe("/es/about");
    expect(localizePath("de", "/projects")).toBe("/de/projects");
  });

  it("switches locale while keeping the section", () => {
    expect(switchLocalePath("/en/about", "es")).toBe("/es/about");
    expect(switchLocalePath("/", "de")).toBe("/de");
    expect(switchLocalePath("/de", "en")).toBe("/en");
  });
});

describe("locale parity", () => {
  const reference = getSiteContent("en");

  it("keeps the same structural facts in every locale", () => {
    for (const locale of LOCALES) {
      const site = getSiteContent(locale);

      expect(site.projects.map((project) => project.id)).toEqual(
        reference.projects.map((project) => project.id),
      );
      expect(site.projects.map((project) => project.stack)).toEqual(
        reference.projects.map((project) => project.stack),
      );
      expect(
        site.projects.map((project) => project.links.map((link) => link.href)),
      ).toEqual(
        reference.projects.map((project) =>
          project.links.map((link) => link.href),
        ),
      );
      expect(site.projects.map((project) => project.status)).toEqual(
        reference.projects.map((project) => project.status),
      );
      expect(site.demos.map((demo) => demo.id)).toEqual(
        reference.demos.map((demo) => demo.id),
      );
      expect(site.demos.map((demo) => demo.media.map((media) => media.src))).toEqual(
        reference.demos.map((demo) => demo.media.map((media) => media.src)),
      );
      expect(
        site.demos.map((demo) => [demo.repoHref, demo.releaseHref]),
      ).toEqual(reference.demos.map((demo) => [demo.repoHref, demo.releaseHref]));
      expect(site.experience.map((item) => item.id)).toEqual(
        reference.experience.map((item) => item.id),
      );
      expect(site.skillGroups.map((group) => group.id)).toEqual(
        reference.skillGroups.map((group) => group.id),
      );
      expect(site.skillGroups.map((group) => group.items)).toEqual(
        reference.skillGroups.map((group) => group.items),
      );
      expect(site.posts.map((post) => post.id)).toEqual(
        reference.posts.map((post) => post.id),
      );
      expect(Object.keys(site.sections)).toEqual(Object.keys(reference.sections));
      expect(Object.keys(site.meta)).toEqual(Object.keys(reference.meta));
    }
  });

  it("keeps demo experience structure and tour targets aligned across locales", () => {
    const referenceDemo = getDemoExperience("en");

    for (const locale of LOCALES) {
      const experience: DemoExperienceCopy = getDemoExperience(locale);

      expect(Object.keys(experience).sort()).toEqual(
        Object.keys(referenceDemo).sort(),
      );
      expect(Object.keys(experience.tours)).toEqual(
        Object.keys(referenceDemo.tours),
      );

      for (const demo of reference.demos) {
        const referenceSteps = referenceDemo.tours[demo.id];
        const localizedSteps = experience.tours[demo.id];

        expect(localizedSteps.map((step) => step.element), locale).toEqual(
          referenceSteps.map((step) => step.element),
        );
        expect(localizedSteps.map((step) => step.action), locale).toEqual(
          referenceSteps.map((step) => step.action),
        );
        expect(localizedSteps.map((step) => step.side), locale).toEqual(
          referenceSteps.map((step) => step.side),
        );
      }

      for (const leaf of stringLeaves(experience)) {
        expect(leaf.value.trim().length, `${locale}: ${leaf.path}`).toBeGreaterThan(0);
      }
    }
  });

  it("does not leave untranslated empty strings", () => {
    for (const locale of LOCALES) {
      const site: SiteContent = getSiteContent(locale);

      for (const leaf of stringLeaves(site)) {
        if (leaf.path.endsWith(".locale")) {
          continue;
        }
        expect(leaf.value.trim().length, `${locale}: ${leaf.path}`).toBeGreaterThan(0);
      }

      expect(site.profile.summary.every((line) => line.trim().length > 0)).toBe(
        true,
      );
      expect(
        site.projects.every(
          (project) => project.pitch.trim().length > 0 && project.description.trim().length > 0,
        ),
      ).toBe(true);
    }
  });
});

describe("metadata", () => {
  it("builds localized metadata with alternates", () => {
    const metadata = buildMetadata("es", "about");

    expect(metadata.title).toBe("Sobre mí");
    expect(metadata.description).toContain("Ingeniero backend");
    expect(metadata.alternates?.canonical).toBe("/es/about");
    expect(metadata.alternates?.languages).toMatchObject({
      en: "/en/about",
      es: "/es/about",
      de: "/de/about",
    });
  });

  it("uses an absolute title for the welcome page", () => {
    const metadata = buildMetadata("de", "welcome");

    expect(metadata.title).toEqual({
      absolute: "Luis Cruz — Backend- & KI-Ingenieur",
    });
  });
});
