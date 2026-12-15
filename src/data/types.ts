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
  /** The portal area the product is presented in. */
  area: Area;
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
  /** Stable key for translations. */
  id: string;
  date: string; // ISO yyyy-mm-dd
  title: string;
  product?: string; // product slug
  body: string;
};

/**
 * How far a product or edition has travelled toward its users. This is
 * separate from `ProductStatus` (what kind of work it is) and answers one
 * question only: can someone use it, and has that been checked?
 *
 * - planned: described, nothing built.
 * - in-development: code exists, no build is offered to anyone.
 * - built: a build artifact exists (for example a CI package), not deployed.
 * - deployed: running somewhere reachable, not yet checked end to end.
 * - production-verified: running and checked end to end on its live address.
 */
export type ReleaseStage =
  | "planned"
  | "in-development"
  | "built"
  | "deployed"
  | "production-verified";

/** The public areas of the portal. Each product belongs to exactly one. */
export type Area = "games" | "software" | "ai-laboratory" | "hardware" | "creative";

export type Release = {
  /** Product slug. */
  product: string;
  /** Edition name when the record is about one edition, not the whole product. */
  edition?: string;
  stage: ReleaseStage;
  /** Public, factual note on what supports the stage. No internal names. */
  evidence: string;
  /** ISO yyyy-mm-dd: when the evidence was last checked. */
  checkedOn: string;
  /**
   * Public address. Only for deployed or production-verified releases, and
   * only after the address was checked to respond on `checkedOn`.
   */
  url?: string;
};
