import type { Release, ReleaseStage } from "./types";

/**
 * Release status of every product and of the editions that ship separately.
 *
 * This is the single source for "can someone use it?" on the portal. Rules,
 * enforced by `releases.test.ts`:
 *
 * - Every product has exactly one product-level record.
 * - `url` is allowed only for `deployed` and `production-verified`, and only
 *   after the address was checked to respond.
 * - `production-verified` needs an end-to-end check on the live address,
 *   recorded in `evidence`.
 * - Upgrade a stage only with evidence, and update `checkedOn`.
 */
export const releases: Release[] = [
  {
    product: "plot-armor",
    stage: "in-development",
    evidence: "Playable alpha inside the studio. No build is offered to players yet.",
    checkedOn: "2026-12-11",
  },
  {
    product: "plot-armor",
    edition: "Plot Armor PC",
    stage: "in-development",
    evidence: "Unreal Engine prototypes are being consolidated. No public build.",
    checkedOn: "2026-12-11",
  },
  {
    product: "plot-armor",
    edition: "Plot Armor Mobile",
    stage: "built",
    evidence:
      "Continuous integration produced a debug Android package on 10 December 2026. Tests on physical phones have not been done, and the package is not published.",
    checkedOn: "2026-12-11",
  },
  {
    product: "lunaguard",
    stage: "deployed",
    evidence:
      "Prototype running on the studio's own server with simulated data. Signing in needs an operator token. Not deployed for any customer.",
    url: "https://lunaguard.51-161-178-207.sslip.io/#/safety",
    checkedOn: "2026-12-15",
  },
  {
    product: "phantom-grid",
    stage: "in-development",
    evidence: "Prototype simulation used to test LunaGuard. No public build.",
    checkedOn: "2026-12-11",
  },
  {
    product: "resonance-engine",
    stage: "in-development",
    evidence: "One demonstrator inside Plot Armor. The shared core is not built yet.",
    checkedOn: "2026-12-11",
  },
  {
    product: "voice-lab",
    stage: "in-development",
    evidence: "Voiced lines produced for Plot Armor. No standalone tool.",
    checkedOn: "2026-12-11",
  },
  {
    product: "ai-lab",
    stage: "deployed",
    evidence:
      "First version running on the studio's own server behind a sign-in page. Used inside the studio only, not offered to the public.",
    url: "https://hauratrons-lab.51-161-178-207.sslip.io/",
    checkedOn: "2026-12-15",
  },
  {
    product: "cyberdeck-x",
    stage: "planned",
    evidence: "Concept only. No hardware has been built.",
    checkedOn: "2026-12-11",
  },
  {
    product: "neurovr-biofeedback",
    stage: "in-development",
    evidence: "Early research code. Not a medical device.",
    checkedOn: "2026-12-11",
  },
  {
    product: "inglisz",
    stage: "planned",
    evidence: "Concept only.",
    checkedOn: "2026-12-11",
  },
  {
    product: "cyber-lab",
    stage: "planned",
    evidence: "Concept only.",
    checkedOn: "2026-12-11",
  },
  {
    product: "real-estate-ai-lab",
    stage: "in-development",
    evidence: "Early analysis code. No user-facing tool.",
    checkedOn: "2026-12-11",
  },
  {
    product: "creative-lab",
    stage: "in-development",
    evidence: "Music and art made for studio products. No public release yet.",
    checkedOn: "2026-12-11",
  },
];

export const releaseStageMeta: Record<
  ReleaseStage,
  { label: string; description: string; usable: boolean }
> = {
  planned: {
    label: "Planned",
    description: "Described, nothing built yet.",
    usable: false,
  },
  "in-development": {
    label: "In development",
    description: "Code exists. Nothing is offered to users yet.",
    usable: false,
  },
  built: {
    label: "Built",
    description: "A build exists for testing. It is not deployed or published.",
    usable: false,
  },
  deployed: {
    label: "Deployed",
    description: "Running on a public address. Not yet checked end to end.",
    usable: true,
  },
  "production-verified": {
    label: "Production verified",
    description: "Running on a public address and checked end to end.",
    usable: true,
  },
};

export const releaseStageOrder: ReleaseStage[] = [
  "planned",
  "in-development",
  "built",
  "deployed",
  "production-verified",
];

/** The product-level release record. */
export function getRelease(slug: string): Release | undefined {
  return releases.find((release) => release.product === slug && release.edition === undefined);
}

/** Release records for the editions of one product. */
export function getEditionReleases(slug: string): Release[] {
  return releases.filter((release) => release.product === slug && release.edition !== undefined);
}

/** Every release record that is usable today, product or edition. */
export function getLiveReleases(): Release[] {
  return releases.filter((release) => releaseStageMeta[release.stage].usable);
}

/** Number of records (products and editions) in each stage, in stage order. */
export function countByStage(): Array<{ stage: ReleaseStage; count: number }> {
  return releaseStageOrder.map((stage) => ({
    stage,
    count: releases.filter((release) => release.stage === stage).length,
  }));
}
