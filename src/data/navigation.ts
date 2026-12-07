export type NavItem = {
  href: string;
  label: string;
  /** Shown in the header bar on wide screens; all items appear in the menu. */
  primary?: boolean;
  description: string;
};

export const navigation: NavItem[] = [
  { href: "/", label: "Home", description: "The studio at a glance." },
  {
    href: "/products",
    label: "Products",
    primary: true,
    description: "Every product, its status and what exists today.",
  },
  {
    href: "/web-apps",
    label: "Web apps",
    primary: true,
    description: "Products that run in the browser.",
  },
  {
    href: "/ai-laboratory",
    label: "AI laboratory",
    primary: true,
    description: "Research into adaptive intelligence, voice and data.",
  },
  {
    href: "/plugins",
    label: "Plugins",
    description: "Engine and audio plugins built on studio technology.",
  },
  { href: "/media", label: "Media", description: "Music, art and stories." },
  {
    href: "/documentation",
    label: "Documentation",
    description: "Where product documentation lives.",
  },
  { href: "/devlog", label: "Devlog", primary: true, description: "Notes from the workbench." },
  { href: "/roadmap", label: "Roadmap", primary: true, description: "What comes next, and when." },
  { href: "/about", label: "About", primary: true, description: "How the studio works." },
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
