import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { AreaView } from "@/components/areas/area-view";

export const metadata: Metadata = {
  title: "AI laboratory",
  description:
    "Hauratrons research into adaptive intelligence, voice, data and physiological signals.",
};

const methods = [
  {
    title: "Several minds, not one",
    body: "Language models, classifiers and expert rules each do what they are good at. The Resonance Engine decides which to consult and how far to trust each.",
  },
  {
    title: "Local by default",
    body: "Models run on the studio's own hardware wherever they can. That keeps data private and makes behaviour reproducible.",
  },
  {
    title: "A person approves",
    body: "Agents work in isolated environments and propose changes. Spending, releases and anything that cannot be undone wait for the owner's approval.",
  },
  {
    title: "Measured against something real",
    body: "A model replaces a rule only after it does better on the same recorded scenarios. Until then, the rules stay.",
  },
];

export default function AiLaboratoryPage() {
  return (
    <>
      <PageIntro
        title="AI laboratory"
        lead={
          <p>
            Research behind the studio&apos;s products: adaptive intelligence, synthetic voices,
            data analysis and biofeedback. The work centres on the{" "}
            <Link href="/products/resonance-engine" className="link-quiet text-ivory">
              Resonance Engine
            </Link>
            .
          </p>
        }
      />
      <section aria-labelledby="method" className="shell border-b border-line py-16">
        <h2 id="method" className="type-heading text-3xl">
          How the lab works
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-2">
          {methods.map((method) => (
            <li key={method.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-xl text-bronze">{method.title}</h3>
              <p className="mt-3 text-ivory-soft">{method.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <AreaView area="ai-laboratory" label="Laboratory projects" />
      <section aria-labelledby="private" className="shell border-t border-line py-16">
        <h2 id="private" className="type-heading text-3xl">
          Private tools stay private
        </h2>
        <p className="prose-measure mt-4 text-ivory-soft">
          The studio&apos;s command center and its AI agents do not run on this website and cannot
          be reached from it. This site is read-only: it has no login, no accounts and no way to
          start or control any agent.
        </p>
      </section>
    </>
  );
}
