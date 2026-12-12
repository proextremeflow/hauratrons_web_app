import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Documentation",
  description: "How Hauratrons documents its products, and where to find it.",
};

const rules = [
  {
    title: "Documentation lives with the code",
    body: "Each product documents itself in its own repository: how to run it, how to test it, how it is built and what changed.",
  },
  {
    title: "Status is stated, not implied",
    body: "Every document separates what is confirmed in code, what is reported, what is planned and what is not yet verified.",
  },
  {
    title: "Interfaces are contracts",
    body: "Where products talk to each other, the interface is written down as a versioned schema owned by the product that provides it.",
  },
];

export default function DocumentationPage() {
  return (
    <>
      <PageIntro
        title="Documentation"
        lead={
          <p>
            User and developer documentation is published with each product&apos;s first public
            release. Until then, the{" "}
            <Link href="/products" className="link-quiet text-ivory">
              product pages
            </Link>{" "}
            describe what every product does today.
          </p>
        }
      />
      <section aria-labelledby="standard" className="shell py-16">
        <h2 id="standard" className="type-heading text-3xl">
          The documentation standard
        </h2>
        <ul className="mt-10 grid gap-10 md:grid-cols-3">
          {rules.map((rule) => (
            <li key={rule.title} className="border-t border-line-strong pt-5">
              <h3 className="type-heading text-xl text-bronze">{rule.title}</h3>
              <p className="mt-3 text-ivory-soft">{rule.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
