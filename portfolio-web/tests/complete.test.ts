import { describe, expect, it } from "vitest";

import { completeInput } from "@/lib/complete";

describe("completeInput", () => {
  it("completes a command", () => {
    expect(completeInput("he", ["help", "ls"])).toBe("help ");
  });

  it("completes the argument of a command", () => {
    expect(completeInput("cd pr", ["projects", "about"])).toBe("cd projects ");
  });

  it("completes on an empty argument", () => {
    expect(completeInput("cd ", ["projects", "about"])).toBe("cd projects ");
  });

  it("keeps the input when nothing matches", () => {
    expect(completeInput("cd zz", ["projects", "about"])).toBe("cd zz");
  });

  it("completes the longest common prefix when several candidates match", () => {
    expect(completeInput("cd p", ["projects", "profile"])).toBe("cd pro");
  });
});
