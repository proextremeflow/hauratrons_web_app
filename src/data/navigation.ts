export type NavItem = {
  href: string;
  label: string;
  /** Shown in the header bar on wide screens; all items appear in the menu. */
  primary?: boolean;
  description: string;
};

/**
 * Public navigation. The first group mirrors the portal areas in
 * `areas.ts`; there is deliberately no entry for any private or
 * administrative service.
 */
export const navigation: NavItem[] = [
  { href: "/", label: "Home", description: "The studio at a glance." },
  { href: "/games", label: "Games", primary: true, description: "Games and interactive stories." },
  {
    href: "/software",
    label: "Software",
    primary: true,
    description: "Applications for security, simulation, learning and analysis.",
  },
  {
    href: "/ai-laboratory",
    label: "AI laboratory",
    primary: true,
    description: "Research into adaptive intelligence, voice and agents.",
  },
  {
    href: "/hardware",
    label: "IoT and hardware",
    primary: true,
    description: "Electronics and connected devices.",
  },
  {
    href: "/media",
    label: "Music and media",
    primary: true,
    description: "Music, art and stories.",
  },
  {
    href: "/status",
    label: "Status",
    primary: true,
    description: "Release stage of every product, with evidence.",
  },
  { href: "/about", label: "Studio", primary: true, description: "How the studio works." },
  {
    href: "/products",
    label: "All products",
    description: "Every product, its status and what exists today.",
  },
  {
    href: "/web-apps",
    label: "Web apps",
    description: "Products that run in the browser.",
  },
  {
    href: "/plugins",
    label: "Plugins",
    description: "Engine and audio plugins built on studio technology.",
  },
  {
    href: "/documentation",
    label: "Documentation",
    description: "Where product documentation lives.",
  },
  { href: "/devlog", label: "Devlog", description: "Notes from the workbench." },
  { href: "/roadmap", label: "Roadmap", description: "What comes next, and when." },
  {
    href: "/security",
    label: "Security",
    description: "How the studio handles security and data.",
  },
  { href: "/contact", label: "Contact", description: "How to reach the studio." },
  {
    href: "/privacy",
    label: "Privacy",
    description: "What this website does and does not collect.",
  },
];
