import type { DevlogEntry, RoadmapPhase } from "./types";

export const studio = {
  name: "Hauratrons Interactive A.I. Studio",
  shortName: "Hauratrons",
  slogan: "Engineering the next reality.",
  motto: "Different instruments. One universe.",
  description:
    "An independent studio that builds its own software, AI technology, games, simulations, security tools and electronics, and connects them through one shared intelligence layer.",
};

/** Fields the studio works in. Shown as an index, not as cards. */
export const disciplines = [
  {
    name: "Artificial intelligence",
    detail: "Interchangeable models, classifiers and expert rules working together.",
  },
  {
    name: "Cybernetics",
    detail: "Systems that perceive, decide and correct themselves through feedback.",
  },
  {
    name: "Psychology",
    detail: "Trust, will and manipulation as mechanics, and as things to defend against.",
  },
  {
    name: "Security",
    detail: "Site protection, simulation and authorized testing.",
  },
  {
    name: "Simulation",
    detail: "Virtual sites and scenarios that rehearse the real world.",
  },
  {
    name: "Interactive media",
    detail: "Games, VR and presentation that adapt to the person in front of them.",
  },
  {
    name: "Sound and music",
    detail: "Adaptive scores, voices and audio analysis.",
  },
  {
    name: "Electronics",
    detail: "Embedded platforms for learning and diagnostics.",
  },
];

/** Principles every product follows. Used on About and Security pages. */
export const principles = [
  {
    title: "Independent products",
    body: "Each product has its own repository, release cycle and purpose. They share technology through defined interfaces, never through copied code.",
  },
  {
    title: "A human makes the call",
    body: "Where decisions matter, AI recommends and a person approves. LunaGuard executes no command without an operator.",
  },
  {
    title: "Local first",
    body: "AI models run on the studio's own hardware or the customer's site wherever possible. Sensitive data does not leave without a deliberate decision.",
  },
  {
    title: "Honest status",
    body: "This site separates what exists from what is planned. Every product carries its real stage of development.",
  },
];

export const roadmap: RoadmapPhase[] = [
  {
    id: "foundations",
    title: "Foundations",
    window: "December 2026",
    state: "active",
    goals: [
      "Launch this portal with the full product catalog",
      "Put every product under private version control with automated checks",
      "Stabilize the Plot Armor alpha",
      "Keep the LunaGuard and Phantom Grid test loop green",
    ],
  },
  {
    id: "first-playtest",
    title: "First playtest",
    window: "Early 2027",
    state: "next",
    goals: [
      "Closed Plot Armor playtest with external players",
      "Resonance Engine core extracted from its first demonstrator",
      "Resonance-based recommendations in LunaGuard, alongside the existing rules",
    ],
  },
  {
    id: "mission-control",
    title: "Mission Control",
    window: "2027",
    state: "later",
    goals: [
      "Private studio dashboard behind real authentication",
      "Repository, build and test status in one place",
      "Reports from development agents attached to their pull requests",
    ],
  },
  {
    id: "platform",
    title: "Platform",
    window: "Later",
    state: "later",
    goals: [
      "Resonance SDK and Unreal plugin",
      "LunaGuard pilot deployment",
      "Public releases from Voice Lab and Creative Lab",
    ],
  },
];

/** Newest first. */
export const devlog: DevlogEntry[] = [
  {
    id: "portal-online",
    date: "2026-12-06",
    title: "The studio portal goes online",
    body: "First version of this website: the product catalog, studio pages and the groundwork for a private Mission Control.",
  },
  {
    id: "plot-armor-will",
    date: "2026-12-05",
    title: "Plot Armor: will, breaking and adaptive music",
    product: "plot-armor",
    body: "Units now have Will. Pressure wears it down, and at zero the unit breaks and its commander loses credibility. Hidden reactions and bluffs arrived in the main mode, and the battle music became adaptive: four synchronized layers follow the tension of the fight.",
  },
  {
    id: "lunaguard-phantom-grid",
    date: "2026-12-05",
    title: "LunaGuard meets Phantom Grid",
    product: "lunaguard",
    body: "The LunaGuard backend now receives events from a simulated site in Phantom Grid, keeps its digital twin in sync and opens incidents. The full loop is covered by an automated end-to-end test.",
  },
];
