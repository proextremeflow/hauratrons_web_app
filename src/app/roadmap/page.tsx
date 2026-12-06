import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { roadmap } from "@/data/studio";
import type { RoadmapPhase } from "@/data/types";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "What the Hauratrons studio is working toward, phase by phase.",
};

const stateLabel: Record<RoadmapPhase["state"], string> = {
  active: "Current phase",
  next: "Next",
  later: "Later",
};

export default function RoadmapPage() {
  return (
    <>
      <PageIntro
        title="Roadmap"
        lead={
          <p>
            The studio works in phases. Dates are intentions, not promises: a phase ends when its
            goals are met, not when the calendar says so.
          </p>
        }
      />
      <ol className="shell py-10">
        {roadmap.map((phase, index) => (
          <li
            key={phase.id}
            className="relative grid gap-6 border-b border-line py-12 md:grid-cols-[5rem_1fr_2fr]"
          >
            <span
              aria-hidden
              className={`type-display text-5xl ${
                phase.state === "active" ? "text-bronze" : "text-ivory-faint"
              }`}
            >
              {index + 1}
            </span>
            <div>
              <h2 className="type-heading text-3xl">{phase.title}</h2>
              <p className="type-meta mt-2">
                {stateLabel[phase.state]}, {phase.window}
              </p>
            </div>
            <ul className="space-y-3">
              {phase.goals.map((goal) => (
                <li key={goal} className="flex gap-4 text-ivory-soft">
                  <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-bronze" />
                  {goal}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </>
  );
}
