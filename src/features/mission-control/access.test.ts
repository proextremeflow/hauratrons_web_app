import { describe, expect, it } from "vitest";
import { decideAccess, readMissionControlConfig, type MissionControlConfig } from "./access";

const owner = { provider: "github-oauth" as const, subject: "12345" };

describe("Mission Control access", () => {
  it("denies by default", () => {
    expect(decideAccess(readMissionControlConfig({}), owner)).toEqual({
      granted: false,
      reason: "disabled",
    });
  });

  it("denies even when enabled, because no auth provider exists yet", () => {
    const config = readMissionControlConfig({
      MISSION_CONTROL_ENABLED: "true",
      MISSION_CONTROL_ALLOWLIST: "12345",
    });
    expect(decideAccess(config, owner)).toEqual({ granted: false, reason: "no-auth-provider" });
  });

  describe("once a provider is configured", () => {
    const config: MissionControlConfig = {
      enabled: true,
      authProvider: "github-oauth",
      allowlist: ["12345"],
    };

    it("requires a session", () => {
      expect(decideAccess(config, null)).toEqual({ granted: false, reason: "no-session" });
    });

    it("rejects identities outside the allowlist", () => {
      expect(decideAccess(config, { ...owner, subject: "999" })).toEqual({
        granted: false,
        reason: "not-allowlisted",
      });
    });

    it("grants the allowlisted owner", () => {
      expect(decideAccess(config, owner)).toEqual({ granted: true, subject: "12345" });
    });
  });

  it("parses the allowlist defensively", () => {
    expect(readMissionControlConfig({ MISSION_CONTROL_ALLOWLIST: " a, ,b " }).allowlist).toEqual([
      "a",
      "b",
    ]);
  });
});
