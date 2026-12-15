import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getContent } from "@/i18n/content";
import { getDictionary } from "@/i18n/dictionaries";

export function RoadmapView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).roadmap;
  return (
    <>
      <PageIntro
        title={t.title}
        lead={
          <p>
            {t.lead}
          </p>
        }
      />
      <ol className="shell py-10">
        {getContent(locale).roadmap.map((phase, index) => (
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
                {t.states[phase.state]}, {phase.window}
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
