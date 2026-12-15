import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { getDemoExperience, getSiteContent, getTerminalCopy } from "@/content";
import { COMMANDS } from "@/lib/terminal";
import { LOCALES } from "@/lib/i18n";

const WEB_PROTOCOLS = ["https://", "mailto:"];
const publicRoot = join(fileURLToPath(new URL("..", import.meta.url)), "public");

describe.each(LOCALES)("content integrity (%s)", (locale) => {
  const site = getSiteContent(locale);
  const terminal = getTerminalCopy(locale);

  it("uses a valid contact email", () => {
    expect(site.profile.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
  });

  it("never ships a broken or invented link", () => {
    const links = [
      ...site.profile.links,
      ...site.projects.flatMap((project) => project.links),
      ...site.posts.flatMap((post) => (post.href ? [{ href: post.href }] : [])),
    ];

    for (const link of links) {
      expect(link.href.length, link.href).toBeGreaterThan(0);
      expect(
        WEB_PROTOCOLS.some((protocol) => link.href.startsWith(protocol)),
        link.href,
      ).toBe(true);
    }
  });

  it("does not publish unmeasured metrics as numbers", () => {
    for (const project of site.projects) {
      for (const metric of project.metrics) {
        if (metric.value !== null) {
          expect(metric.value.trim().length, `${project.id}/${metric.label}`).toBeGreaterThan(0);
          expect(metric.value).not.toMatch(/TODO/i);
        }
      }
    }
  });

  it("keeps projects that are in construction honest", () => {
    const inConstruction = site.projects.filter(
      (project) => project.status === "in-construction",
    );

    for (const project of inConstruction) {
      expect(
        project.metrics.every((metric) => metric.value === null),
        project.id,
      ).toBe(true);
    }
  });

  it("publishes measured metrics for shipped projects", () => {
    const published = site.projects.filter(
      (project) => project.status === "published",
    );

    expect(published.length).toBe(4);
    for (const project of published) {
      expect(project.metrics.length, project.id).toBeGreaterThan(0);
      expect(
        project.metrics.every((metric) => metric.value !== null),
        project.id,
      ).toBe(true);
      expect(
        project.links.every((link) => !/\/(Caliber|Continuum)(\/|$)/.test(link.href)),
        project.id,
      ).toBe(true);
    }
  });

  it("has a demo per project with existing media", () => {
    expect(site.demos.map((demo) => demo.id)).toEqual(
      site.projects.map((project) => project.id),
    );

    for (const demo of site.demos) {
      expect(demo.features.length, demo.id).toBeGreaterThanOrEqual(3);
      expect(demo.stack.length, demo.id).toBeGreaterThanOrEqual(3);
      for (const media of demo.media) {
        expect(existsSync(join(publicRoot, media.src)), media.src).toBe(true);
        if (media.poster) {
          expect(
            existsSync(join(publicRoot, media.poster)),
            media.poster,
          ).toBe(true);
        }
      }
    }
  });

  it("ships a multi-step guided tour for every interactive demo", () => {
    const experience = getDemoExperience(locale);
    const demoIds = site.demos.map((demo) => demo.id);

    expect(Object.keys(experience.tours)).toEqual(demoIds);

    for (const demoId of demoIds) {
      const steps = experience.tours[demoId];
      expect(steps.length, demoId).toBeGreaterThanOrEqual(7);

      const selectors = steps.map((step) => step.element);
      expect(selectors, demoId).toContain('[data-tour="demo-intro"]');
      expect(selectors, demoId).toContain('[data-tour="demo-stack"]');
      expect(selectors, demoId).toContain('[data-tour="demo-links"]');

      for (const step of steps) {
        expect(step.element).toMatch(/^\[data-tour="[a-z-]+"\]$/);
        expect(step.title.trim().length).toBeGreaterThan(0);
        expect(step.description.trim().length).toBeGreaterThan(0);
        if (step.action) {
          expect(step.action).toMatch(/^[a-z-]+$/);
        }
      }
    }
  });

  it("describes every project with a pitch and a stack", () => {
    for (const project of site.projects) {
      expect(project.pitch.length, project.id).toBeGreaterThan(0);
      expect(project.stack.length, project.id).toBeGreaterThan(0);
    }
  });

  it("lists skills without percentage bars", () => {
    for (const group of site.skillGroups) {
      expect(group.items.length, group.category).toBeGreaterThan(0);
      for (const item of group.items) {
        expect(item).not.toContain("%");
      }
    }
  });

  it("only links planned posts when the post exists", () => {
    for (const post of site.posts) {
      if (post.status === "planned") {
        expect(post.href).toBeUndefined();
      } else {
        expect(post.href).toBeTruthy();
      }
    }
  });

  it("serves CV files only from the public cv folder", () => {
    for (const file of site.profile.cv) {
      if (file.href !== null) {
        expect(file.href.startsWith("/cv/"), file.href).toBe(true);
      }
    }
  });

  it("links only CV files that exist in public", () => {
    const available = site.profile.cv.filter((file) => file.href !== null);

    expect(available.length).toBeGreaterThan(0);

    for (const file of available) {
      expect(existsSync(join(publicRoot, file.href as string)), file.href as string).toBe(
        true,
      );
    }
  });

  it("documents every command in the terminal help", () => {
    const documented = terminal.help.commands.map((command) => command.command);

    expect(new Set(documented).size).toBe(documented.length);
    for (const command of COMMANDS) {
      expect(documented, `${locale}/${command}`).toContain(command);
    }
  });
});
