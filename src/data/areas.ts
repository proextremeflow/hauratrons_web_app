import { products } from "./products";
import type { Area, Product } from "./types";

export type AreaMeta = {
  area: Area;
  /** Route of the area page. */
  href: string;
  label: string;
  /** One sentence: what the area holds. */
  description: string;
};

/**
 * The public areas of the portal, in display order. The studio area
 * (`/about`) and the status page sit beside them. The owner's private
 * dashboard is not part of this website.
 */
export const areas: AreaMeta[] = [
  {
    area: "games",
    href: "/games",
    label: "Games",
    description: "Games and interactive stories, on PC, mobile and later VR.",
  },
  {
    area: "software",
    href: "/software",
    label: "Software",
    description: "Applications for security operations, simulation, learning and analysis.",
  },
  {
    area: "ai-laboratory",
    href: "/ai-laboratory",
    label: "AI laboratory",
    description: "Research into adaptive intelligence, voice and agents, and the tools behind it.",
  },
  {
    area: "hardware",
    href: "/hardware",
    label: "IoT and hardware",
    description: "Electronics and connected devices for learning and authorized diagnostics.",
  },
  {
    area: "creative",
    href: "/media",
    label: "Music and media",
    description: "Music, art and stories that give the products a voice.",
  },
];

export function getArea(area: Area): AreaMeta {
  const meta = areas.find((item) => item.area === area);
  if (!meta) throw new Error(`Unknown area: ${area}`);
  return meta;
}

export function getProductsByArea(area: Area): Product[] {
  return products.filter((product) => product.area === area);
}
