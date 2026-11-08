import { describe, expect, it } from "vitest";

import { parseCommand, suggest } from "@/lib/command";

describe("parseCommand", () => {
  it("returns null for blank input", () => {
    expect(parseCommand("")).toBeNull();
    expect(parseCommand("   ")).toBeNull();
  });

  it("splits the command from its arguments", () => {
    expect(parseCommand("cd projects")).toEqual({
      name: "cd",
      args: ["projects"],
      raw: "cd projects",
    });
  });

  it("normalises repeated whitespace", () => {
    expect(parseCommand("  cd   about  ")).toEqual({
      name: "cd",
      args: ["about"],
      raw: "cd   about",
    });
  });

  it("keeps commands without arguments valid", () => {
    expect(parseCommand("help")).toEqual({
      name: "help",
      args: [],
      raw: "help",
    });
  });
});

describe("suggest", () => {
  it("suggests the closest command for a typo", () => {
    expect(suggest("hep", ["help", "ls", "cd"])).toBe("help");
  });

  it("suggests a section for a near miss", () => {
    expect(suggest("abot", ["about", "projects", "contact"])).toBe("about");
  });

  it("returns undefined when nothing is close", () => {
    expect(suggest("zzzz", ["help", "ls", "cd"])).toBeUndefined();
  });
});
