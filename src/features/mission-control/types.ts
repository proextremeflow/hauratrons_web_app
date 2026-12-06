/**
 * Mission Control domain model.
 *
 * Mission Control is the studio's private dashboard. It is NOT routed yet:
 * no page exists until real authentication is in place (see
 * docs/ARCHITECTURE.md). These types define the shape of the data it will
 * read from GitHub, local machines and agent reports, so integrations can
 * be built and tested independently of the UI.
 *
 * Nothing here may be imported by public pages.
 */

/** How much a statement about the studio can be trusted. */
export type Evidence =
  | "repository" // confirmed in a pushed commit
  | "local" // present on a studio machine, not pushed
  | "agent-report" // claimed by an agent, not re-checked
  | "planned"
  | "unverified";

export type RepositoryVisibility = "private" | "public" | "internal";

export type Repository = {
  owner: string;
  name: string;
  visibility: RepositoryVisibility;
  defaultBranch: string | null;
  pushedAt: string | null;
  archived: boolean;
  /** Product slug from the public catalog, if the repository belongs to one. */
  productSlug?: string;
};

export type CheckRun = {
  repository: string;
  ref: string;
  name: string;
  conclusion: "success" | "failure" | "cancelled" | "skipped" | "pending";
  finishedAt: string | null;
  url: string;
};

export type AgentName = "claude-code" | "codex" | "claude-web" | "chatgpt" | "copilot" | "owner";

export type AgentReport = {
  id: string;
  agent: AgentName;
  repository: string;
  branch: string;
  pullRequest?: number;
  createdAt: string;
  summary: string;
  /** Commands that were run to verify the work, with their outcome. */
  verification: { command: string; outcome: "pass" | "fail" | "not-run"; detail?: string }[];
  risks: string[];
  evidence: Evidence;
};

export type Task = {
  id: string;
  title: string;
  repository: string;
  state: "open" | "in-progress" | "review" | "done";
  assignee?: AgentName;
  sprintId?: string;
  issueNumber?: number;
};

export type Sprint = {
  id: string;
  title: string;
  startsOn: string;
  endsOn: string;
  goals: string[];
};

export type Release = {
  repository: string;
  tag: string;
  publishedAt: string | null;
  notes: string;
};

/**
 * A read-only source of repository data. The first implementation will be
 * a GitHub App with read access to metadata, issues, pull requests and
 * checks; tests can supply an in-memory fake.
 */
export interface RepositorySource {
  listRepositories(): Promise<Repository[]>;
  listCheckRuns(repository: string, ref: string): Promise<CheckRun[]>;
  listReleases(repository: string): Promise<Release[]>;
}
