import type { Metadata } from "next";
import Link from "next/link";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { PageIntro } from "@/components/layout/page-intro";
import { disciplines, principles, studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "About the studio",
  description: studio.description,
};

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About the studio" lead={<p>{studio.description}</p>} />

      <section className="shell grid gap-12 border-b border-line py-20 lg:grid-cols-[1fr_1.4fr]">
        <HauratronsMark className="mx-auto w-full max-w-xs" title="The Hauratrons mark" />
        <div className="prose-measure space-y-5 text-lg text-ivory-soft">
          <h2 className="type-heading text-3xl text-ivory">The mark</h2>
          <p>
            Two pillars stand inside a hexagon. They do not touch each other directly; they meet
            through a single node at the centre.
          </p>
          <p>
            That is the studio&apos;s structure. Products are independent pillars, each with its own
            code and purpose. They connect only through shared technology with a defined interface,
            the Resonance Engine, shown by the node.
          </p>
        </div>
      </section>

      <section aria-labelledby="principles" className="shell border-b border-line py-20">
        <h2 id="principles" className="type-display text-4xl md:text-5xl">
          Principles
        </h2>
        <ul className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {principles.map((principle) => (
            <li key={principle.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-2xl">{principle.title}</h3>
              <p className="mt-3 text-ivory-soft">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="fields" className="shell py-20">
        <h2 id="fields" className="type-display text-4xl md:text-5xl">
          Disciplines
        </h2>
        <p className="prose-measure mt-6 text-ivory-soft">
          Software engineering, AI research, interactive media and hardware under one roof. The
          combinations are the point: psychology informs a card game, game technology rehearses
          a security system, and music shows what an AI is thinking.
        </p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {disciplines.map((field) => (
            <li key={field.name} className="border border-line px-4 py-2 text-ivory-soft">
              {field.name}
            </li>
          ))}
        </ul>
        <Link href="/products" className="link-quiet mt-12 inline-block text-ivory-soft hover:text-ivory">
          See what the studio builds
        </Link>
      </section>
    </>
  );
}
