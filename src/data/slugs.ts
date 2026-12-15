/**
 * Slugs of all catalog products, in catalog order. Kept apart from the
 * catalog so that the proxy and the header know which pages exist without
 * loading its texts. `content.test.ts` checks that both lists match.
 */
export const productSlugs = [
  "plot-armor",
  "lunaguard",
  "phantom-grid",
  "resonance-engine",
  "voice-lab",
  "ai-lab",
  "cyberdeck-x",
  "neurovr-biofeedback",
  "inglisz",
  "cyber-lab",
  "real-estate-ai-lab",
  "creative-lab",
] as const;
