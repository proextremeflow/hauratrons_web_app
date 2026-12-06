/**
 * Public content model for the Hauratrons portal.
 *
 * Everything in src/data is published on the public website. Never put
 * private repository names, local paths, ports, credentials or internal
 * audit results here. Private studio data belongs to Mission Control,
 * which reads it at request time behind authentication.
 */

export type ProductStatus =
  | "available"
  | "in-development"
  | "prototype"
  | "experimental"
  | "concept"
  | "ongoing";

export type ProductCategory =
  | "interactive"
  | "security"
  | "ai"
  | "hardware"
  | "learning"
  | "creative";

/** Where a product appears besides the main catalog. */
export type Channel = "web-app" | "ai-laboratory" | "plugin";

export type Edition = {
  name: string;
  summary: string;
  status: ProductStatus;
  channel?: Channel;
};

export type Product = {
  slug: string;
  name: string;
  /** One line, plain language: what it is. */
  tagline: string;
  /** Two or three sentences for cards and meta descriptions. */
  summary: string;
  category: ProductCategory;
  status: ProductStatus;
  /** Shown first on the home page and in larger catalog cards. */
  flagship?: boolean;
  disciplines: string[];
  /** Capabilities that exist today. Keep strictly factual. */
  current: string[];
  /** Capabilities that are planned. Rendered as planned, never as done. */
  planned: string[];
  /** Slugs of products this one works with. */
  related: string[];
  channels: Channel[];
  editions?: Edition[];
};

export type RoadmapPhase = {
  id: string;
  title: string;
  window: string;
  state: "active" | "next" | "later";
  goals: string[];
};

export type DevlogEntry = {
  date: string; // ISO yyyy-mm-dd
  title: string;
  product?: string; // product slug
  body: string;
};
