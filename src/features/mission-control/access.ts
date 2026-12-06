/**
 * Access policy for Mission Control. Deny by default.
 *
 * Access requires all of:
 *   1. MISSION_CONTROL_ENABLED=true
 *   2. a configured authentication provider (none exists yet), and
 *   3. a verified session whose identity is on the owner allowlist.
 *
 * Until an authentication provider is implemented, `authProvider` is always
 * "none" and every request is denied, whatever the environment says. This
 * file is deliberately pure so the policy can be unit-tested.
 */

export type AuthProvider = "none" | "github-oauth";

export type MissionControlConfig = {
  enabled: boolean;
  authProvider: AuthProvider;
  /** Verified identities allowed in, e.g. GitHub user ids. */
  allowlist: string[];
};

export type VerifiedSession = {
  provider: Exclude<AuthProvider, "none">;
  /** Stable identity from the provider, never an email typed by the user. */
  subject: string;
};

export type AccessDecision =
  | { granted: true; subject: string }
  | {
      granted: false;
      reason: "disabled" | "no-auth-provider" | "no-session" | "provider-mismatch" | "not-allowlisted";
    };

export function readMissionControlConfig(
  env: Record<string, string | undefined> = process.env,
): MissionControlConfig {
  return {
    enabled: env.MISSION_CONTROL_ENABLED === "true",
    // No provider is implemented yet. When GitHub OAuth lands, read it from env here.
    authProvider: "none",
    allowlist: (env.MISSION_CONTROL_ALLOWLIST ?? "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  };
}

export function decideAccess(
  config: MissionControlConfig,
  session: VerifiedSession | null,
): AccessDecision {
  if (!config.enabled) return { granted: false, reason: "disabled" };
  if (config.authProvider === "none") return { granted: false, reason: "no-auth-provider" };
  if (!session) return { granted: false, reason: "no-session" };
  if (session.provider !== config.authProvider) {
    return { granted: false, reason: "provider-mismatch" };
  }
  if (!config.allowlist.includes(session.subject)) {
    return { granted: false, reason: "not-allowlisted" };
  }
  return { granted: true, subject: session.subject };
}
