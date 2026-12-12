import type { Channel, Product, ProductCategory } from "./types";

/**
 * The studio's product catalog. Each product is an independent project with
 * its own repository; this file only describes them.
 *
 * Rule: `current` lists what exists today. Anything not yet built goes in
 * `planned`. Review this file before every release of the portal.
 */
export const products: Product[] = [
  {
    slug: "plot-armor",
    name: "Plot Armor",
    tagline: "A strategic card game about the psychology of conflict.",
    summary:
      "Two commanders fight with will, trust and credibility instead of hit points. Cards manipulate, bluff and react in secret, while the soundtrack follows the tension of every turn.",
    category: "interactive",
    area: "games",
    status: "in-development",
    flagship: true,
    disciplines: ["Game design", "Psychology", "Adaptive audio", "Unreal Engine"],
    current: [
      "Playable alpha built in Unreal Engine",
      "Will, Trust, Integrity, Credibility and Influence as core resources",
      "Units that break when their will reaches zero",
      "Hidden reactions and bluffing",
      "Roguelike campaign with an AI opponent",
      "Adaptive battle music in four synchronized layers",
      "Voiced lines with subtitles",
      "Automated gameplay tests",
    ],
    planned: [
      "Closed playtest build",
      "Cognitive Warfare card expansion",
      "Cognitive Dice",
      "Deeper Resonance Engine integration",
    ],
    related: ["resonance-engine", "voice-lab", "creative-lab"],
    channels: [],
    editions: [
      {
        name: "Plot Armor PC",
        summary: "The Unreal Engine edition for desktop, and later VR.",
        status: "in-development",
      },
      {
        name: "Plot Armor Mobile",
        summary: "An Android edition with an offline AI opponent and private online rooms.",
        status: "in-development",
      },
    ],
  },
  {
    slug: "lunaguard",
    name: "LunaGuard",
    tagline: "A security operations platform built around a digital twin of the site.",
    summary:
      "LunaGuard collects events from sensors and systems, keeps a live model of the protected site, opens incidents and recommends actions. A human operator approves every command.",
    category: "security",
    area: "software",
    status: "prototype",
    flagship: true,
    disciplines: ["PSIM", "Digital twin", "Operator support", "Python"],
    current: [
      "Event intake from connected systems",
      "Digital twin of zones, doors, cameras and sensors",
      "Incident creation and tracking",
      "Rule-based recommendations",
      "Commands executed only after operator approval",
      "Operator console in the browser",
      "Tested end to end against Phantom Grid simulations",
    ],
    planned: [
      "Recommendations from the Resonance Engine",
      "Local AI models running on site, without cloud dependency",
      "MQTT, ONVIF and RTSP device integration",
      "Integration with authorized IoT devices",
    ],
    related: ["phantom-grid", "resonance-engine"],
    channels: ["web-app"],
  },
  {
    slug: "phantom-grid",
    name: "Phantom Grid",
    tagline: "Virtual sites for testing security systems before they meet reality.",
    summary:
      "An Unreal Engine environment that simulates buildings, sensors, cameras and intrusion scenarios. It drives LunaGuard with realistic events, so behaviour can be tested without real hardware.",
    category: "security",
    area: "software",
    status: "prototype",
    flagship: true,
    disciplines: ["Simulation", "Unreal Engine", "Scenario design", "Testing"],
    current: [
      "Security demo site with doors, gates, cameras and alarm zones",
      "Alarm logic, CCTV views and an event log inside the simulation",
      "Live link that sends simulated events to LunaGuard",
      "Automated scene and integration checks",
    ],
    planned: [
      "Library of repeatable intrusion and failure scenarios",
      "Additional site types",
      "Scenario scoring for operator training",
    ],
    related: ["lunaguard"],
    channels: [],
  },
  {
    slug: "resonance-engine",
    name: "Resonance Engine",
    tagline: "The studio's adaptive intelligence layer: perceive, interpret, respond.",
    summary:
      "A system that turns signals into decisions and decisions into sound, image and action, then learns from the response. It combines interchangeable AI models, classifiers and expert rules rather than relying on one language model.",
    category: "ai",
    area: "ai-laboratory",
    status: "experimental",
    flagship: true,
    disciplines: ["Cybernetics", "Multimodal AI", "Adaptive audio", "Decision support"],
    current: [
      "First demonstrator: adaptive music director inside Plot Armor",
    ],
    planned: [
      "Shared core for perception, memory, interpretation and decision",
      "Interchangeable model providers, including local models",
      "Second demonstrator: recommendations for LunaGuard",
      "Audio, image and sensor analysis",
    ],
    related: ["plot-armor", "lunaguard", "voice-lab"],
    channels: ["ai-laboratory"],
    editions: [
      {
        name: "Resonance Core",
        summary: "The engine itself: signal in, decision and feedback out.",
        status: "concept",
        channel: "ai-laboratory",
      },
      {
        name: "Resonance SDK",
        summary: "Libraries for building Resonance into other software.",
        status: "concept",
        channel: "plugin",
      },
      {
        name: "Resonance Audio",
        summary: "Adaptive music and sound that follows the state of a scene.",
        status: "concept",
        channel: "plugin",
      },
      {
        name: "Resonance Unreal",
        summary: "An Unreal Engine plugin for adaptive presentation.",
        status: "concept",
        channel: "plugin",
      },
      {
        name: "Resonance Studio",
        summary: "A tool for designing and tuning adaptive behaviour.",
        status: "concept",
      },
      {
        name: "Resonance Enterprise",
        summary: "Deployment for organizations, on their own infrastructure.",
        status: "concept",
      },
    ],
  },
  {
    slug: "voice-lab",
    name: "Voice Lab",
    tagline: "Voices, narration and dialogue for characters and products.",
    summary:
      "A workspace for generating and directing synthetic voices with local text-to-speech and speech recognition. Its first work is the voiced dialogue of Plot Armor.",
    category: "ai",
    area: "ai-laboratory",
    status: "experimental",
    disciplines: ["Speech synthesis", "Speech recognition", "Narrative"],
    current: ["Offline voiced lines and subtitles produced for Plot Armor"],
    planned: [
      "Standalone voice library and casting tools",
      "Local TTS and Whisper-based transcription pipeline",
    ],
    related: ["plot-armor", "resonance-engine"],
    channels: ["ai-laboratory"],
  },
  {
    slug: "ai-lab",
    name: "Hauratrons AI Lab",
    tagline: "The studio's private command center for AI-assisted development.",
    summary:
      "An internal tool that queues product work, assigns it to AI agents in isolated runners and asks the owner to approve every costly or irreversible step. It is used inside the studio only and is not offered as a public service.",
    category: "ai",
    area: "ai-laboratory",
    status: "prototype",
    disciplines: ["Agent orchestration", "Approval workflows", "DevSecOps"],
    current: [
      "First version under review, with a task workflow and an isolated runner",
      "Automated tests that pass in continuous integration",
    ],
    planned: [
      "Mobile dashboard with spoken product directives",
      "Live logs, artifact previews and approval requests",
      "Spending limits per month, with paid AI calls off until a budget is set",
      "Private access only, separate from this website",
    ],
    related: ["resonance-engine"],
    channels: ["ai-laboratory"],
  },
  {
    slug: "cyberdeck-x",
    name: "CyberDeck X",
    tagline: "A modular ESP32-S3 platform for learning electronics and communication.",
    summary:
      "A hardware kit for experiments with sensors, radio communication and authorized signal diagnostics, designed for education.",
    category: "hardware",
    area: "hardware",
    status: "concept",
    disciplines: ["Embedded systems", "ESP32-S3", "Education"],
    current: [],
    planned: [
      "Modular hardware design",
      "Learning modules for communication and diagnostics",
    ],
    related: ["cyber-lab"],
    channels: [],
  },
  {
    slug: "neurovr-biofeedback",
    name: "NeuroVR Biofeedback",
    tagline: "Research into VR scenes that respond to physiological signals.",
    summary:
      "An experimental environment that visualizes physiological data in virtual reality and adapts the scene to it. It is a research project, not a medical device.",
    category: "learning",
    area: "ai-laboratory",
    status: "experimental",
    disciplines: ["Virtual reality", "Biofeedback", "Data visualization"],
    current: ["Early research code"],
    planned: ["Adaptive VR scenes driven by Resonance Engine"],
    related: ["resonance-engine"],
    channels: ["ai-laboratory"],
  },
  {
    slug: "inglisz",
    name: "INGLISZ",
    tagline: "Language learning with an AI tutor.",
    summary:
      "A language-learning platform that uses AI for conversation practice and feedback.",
    category: "learning",
    area: "software",
    status: "concept",
    disciplines: ["Education", "Language models"],
    current: [],
    planned: ["Conversation practice", "Personalized exercises"],
    related: [],
    channels: ["web-app"],
  },
  {
    slug: "cyber-lab",
    name: "Cyber Lab",
    tagline: "A teaching lab for cybersecurity, networks and AI.",
    summary:
      "Hands-on exercises in network security, information analysis and AI, built for legal, authorized practice environments.",
    category: "learning",
    area: "software",
    status: "concept",
    disciplines: ["Cybersecurity", "Networking", "Education"],
    current: [],
    planned: ["Guided lab exercises", "Exercises that use CyberDeck X hardware"],
    related: ["cyberdeck-x"],
    channels: ["web-app", "ai-laboratory"],
  },
  {
    slug: "real-estate-ai-lab",
    name: "Real Estate AI Lab",
    tagline: "Analysis of property markets and spatial data.",
    summary:
      "Tools for comparing offers, exploring spatial data and testing valuation models to support decisions.",
    category: "learning",
    area: "software",
    status: "experimental",
    disciplines: ["Data analysis", "Geospatial data", "Valuation models"],
    current: ["Early analysis code"],
    planned: ["Offer comparison", "Valuation models", "Decision support views"],
    related: [],
    channels: ["web-app", "ai-laboratory"],
  },
  {
    slug: "creative-lab",
    name: "Creative Lab",
    tagline: "Music, art, animation and stories from the studio.",
    summary:
      "The studio's creative practice: music, concept art, books, animation, figures and 3D models. It shapes how every Hauratrons product looks and sounds.",
    category: "creative",
    area: "creative",
    status: "ongoing",
    disciplines: ["Music", "Concept art", "3D", "Narrative"],
    current: [
      "Original music, including the adaptive score of Plot Armor",
      "Concept art for studio products",
    ],
    planned: ["Public releases of music and art", "Physical figures and 3D prints"],
    related: ["plot-armor"],
    channels: [],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getFlagships(): Product[] {
  return products.filter((product) => product.flagship);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductsByChannel(channel: Channel): Product[] {
  return products.filter((product) => product.channels.includes(channel));
}

export function getRelated(product: Product): Product[] {
  return product.related
    .map((slug) => getProduct(slug))
    .filter((related): related is Product => related !== undefined);
}
