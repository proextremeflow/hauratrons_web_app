import type { ProductCategory, ProductStatus } from "./types";

export const statusMeta: Record<
  ProductStatus,
  { label: string; description: string; live: boolean }
> = {
  available: {
    label: "Available",
    description: "Released and usable outside the studio.",
    live: true,
  },
  "in-development": {
    label: "In development",
    description: "Working build exists; actively developed toward release.",
    live: true,
  },
  prototype: {
    label: "Prototype",
    description: "Core loop works inside the studio; not ready for users.",
    live: true,
  },
  experimental: {
    label: "Experimental",
    description: "Research code and experiments; direction may change.",
    live: false,
  },
  concept: {
    label: "Concept",
    description: "Defined on paper; no public build yet.",
    live: false,
  },
  ongoing: {
    label: "Ongoing",
    description: "A continuous practice rather than a single release.",
    live: false,
  },
};

export const categoryMeta: Record<
  ProductCategory,
  { label: string; description: string }
> = {
  interactive: {
    label: "Games and interactive media",
    description: "Play, narrative and adaptive presentation.",
  },
  security: {
    label: "Security and simulation",
    description: "Protecting real sites and rehearsing them in virtual ones.",
  },
  ai: {
    label: "AI technology",
    description: "The shared intelligence layer behind the studio's products.",
  },
  hardware: {
    label: "Electronics",
    description: "Physical platforms for learning and authorized diagnostics.",
  },
  learning: {
    label: "Learning and analysis",
    description: "Tools that teach, measure and help people decide.",
  },
  creative: {
    label: "Creative work",
    description: "Music, art and stories that give the products a voice.",
  },
};

export const categoryOrder: ProductCategory[] = [
  "interactive",
  "security",
  "ai",
  "hardware",
  "learning",
  "creative",
];
