import { describe, expect, it } from "vitest";

import { getSiteContent, getTerminalCopy } from "@/content";
import { SECTIONS } from "@/lib/sections";
import { runCommand, type TerminalContext } from "@/lib/terminal";

function context(
  locale: "en" | "es" | "de" = "en",
  history: string[] = [],
): TerminalContext {
  return {
    sections: SECTIONS,
    site: getSiteContent(locale),
    copy: getTerminalCopy(locale),
    history,
    locale,
  };
}

function outputOf(input: string, ctx = context()): string {
  const outcome = runCommand(input, ctx);

  if (outcome.type !== "output") {
    throw new Error(`Expected output for "${input}", got ${outcome.type}`);
  }

  return outcome.lines.map((line) => line.text).join("\n");
}

describe("terminal commands", () => {
  it("help lists the available commands", () => {
    const output = outputOf("help");

    for (const command of [
      "help",
      "ls",
      "cd",
      "cat",
      "whoami",
      "neofetch",
      "ai",
      "blog",
      "clear",
    ]) {
      expect(output).toContain(command);
    }
  });

  it("ls lists every section and the virtual files", () => {
    const output = outputOf("ls");

    for (const section of SECTIONS) {
      expect(output).toContain(section.command);
    }
    expect(output).toContain("projects.md");
  });

  it("cd navigates to a section by command and by route", () => {
    expect(runCommand("cd projects", context())).toEqual({
      type: "navigate",
      path: "/projects",
    });
    expect(runCommand("cd /about", context())).toEqual({
      type: "navigate",
      path: "/about",
    });
  });

  it("cd returns home for the home aliases", () => {
    expect(runCommand("cd ..", context())).toEqual({
      type: "navigate",
      path: "/",
    });
    expect(runCommand("cd ~", context())).toEqual({
      type: "navigate",
      path: "/",
    });
  });

  it("cd reports a missing argument", () => {
    expect(outputOf("cd")).toContain("missing argument");
  });

  it("cd reports an unknown section and suggests the closest one", () => {
    const output = outputOf("cd abot");

    expect(output).toContain("no such section");
    expect(output).toContain("about");
  });

  it("cat prints the virtual files", () => {
    const site = getSiteContent("en");

    expect(outputOf("cat about.md")).toContain(site.profile.name);
    expect(outputOf("cat stack.txt")).toContain("PostgreSQL");
    expect(outputOf("cat contact.txt")).toContain(site.profile.email);
    expect(outputOf("cat projects.md")).toContain("Fin");
    expect(outputOf("cat projects.md")).toContain("Aurea Studio");
  });

  it("cat reports an unknown file and lists the available ones", () => {
    const output = outputOf("cat nope.md");

    expect(output).toContain("no such file");
    expect(output).toContain("about.md");
  });

  it("whoami summarises the profile", () => {
    const site = getSiteContent("en");
    const output = outputOf("whoami");

    expect(output).toContain(site.profile.name);
    expect(output).toContain(site.profile.role);
  });

  it("pwd prints the working directory", () => {
    expect(outputOf("pwd").trim()).toBe("~");
  });

  it("date prints this year", () => {
    expect(outputOf("date")).toContain(String(new Date().getFullYear()));
  });

  it("cal prints this month and year", () => {
    const output = outputOf("cal");
    const year = String(new Date().getFullYear());

    expect(output).toContain(year);
    expect(output.split("\n").length).toBeGreaterThan(3);
  });

  it("echo prints its text", () => {
    expect(outputOf("echo hello world")).toContain("hello world");
  });

  it("echo reports missing text", () => {
    expect(outputOf("echo")).toContain("missing text");
  });

  it("history lists the recent commands", () => {
    const output = outputOf("history", context("en", ["help", "ls"]));

    expect(output).toContain("help");
    expect(output).toContain("ls");
  });

  it("man prints a command description or an error", () => {
    expect(outputOf("man help")).toContain("Show this help.");
    expect(outputOf("man nope")).toContain("no entry");
  });

  it("neofetch prints the profile card", () => {
    const output = outputOf("neofetch");

    expect(output).toContain("Portfolio Terminal");
    expect(output).toContain("Luis Cruz");
  });

  it("cowsay prints the message and the cow", () => {
    const output = outputOf("cowsay hello");

    expect(output).toContain("hello");
    expect(output).toContain("^__^");
  });

  it("ai reports the honest limitation", () => {
    expect(outputOf("ai what is your stack?")).toContain("not enabled");
  });

  it("blog navigates to the blog section", () => {
    expect(runCommand("blog", context())).toEqual({
      type: "navigate",
      path: "/blog",
    });
  });

  it("sudo fails with the joke", () => {
    expect(outputOf("sudo rm -rf /")).toContain("sudoers");
  });

  it("exit explains where the terminal lives", () => {
    expect(outputOf("exit")).toContain("browser tab");
  });

  it("clear requests a clean terminal", () => {
    expect(runCommand("clear", context())).toEqual({ type: "clear" });
  });

  it("blank input does nothing", () => {
    expect(runCommand("   ", context())).toEqual({
      type: "output",
      lines: [],
    });
  });

  it("unknown commands fail with a suggestion", () => {
    const output = outputOf("hep");

    expect(output).toContain("command not found");
    expect(output).toContain("help");
  });

  it("prints localized output", () => {
    expect(outputOf("help", context("es"))).toContain("Comandos disponibles");
    expect(outputOf("help", context("de"))).toContain("Verfügbare Befehle");
    expect(outputOf("cd abot", context("es"))).toContain(
      "no existe la sección",
    );
  });
});
