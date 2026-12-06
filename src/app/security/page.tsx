import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Security",
  description: "How Hauratrons handles security, data and AI in its products and on this website.",
};

const commitments = [
  {
    title: "Operators decide",
    body: "In LunaGuard, AI and rules only recommend. Every command that affects a real site needs a person's approval, and every approval is recorded.",
  },
  {
    title: "Security systems stay off the public internet",
    body: "Site security platforms run on the customer's own network. Remote access, where needed, goes through a private, encrypted channel.",
  },
  {
    title: "Data stays where it was created",
    body: "AI models run locally wherever possible. Recordings, sensor data and voice data are not sent to external services without a deliberate decision.",
  },
  {
    title: "Only authorized devices and tests",
    body: "Device integration, signal diagnostics and security exercises are built for equipment and networks the user owns or is permitted to test.",
  },
  {
    title: "Research is not medicine",
    body: "NeuroVR Biofeedback is a research project. It is not a medical device and does not diagnose or treat anything.",
  },
];

const website = [
  "This website is static and collects no personal data. It sets no tracking cookies and has no user accounts.",
  "The private studio dashboard is not part of the public site and will only open behind real authentication.",
  "Secrets and credentials are never stored in the repository.",
];

export default function SecurityPage() {
  return (
    <>
      <PageIntro
        title="Security"
        lead={
          <p>
            Several Hauratrons products protect real places or handle sensitive signals. These are
            the commitments they are built on.
          </p>
        }
      />
      <section aria-labelledby="commitments" className="shell border-b border-line py-16">
        <h2 id="commitments" className="sr-only">
          Commitments
        </h2>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {commitments.map((item) => (
            <li key={item.title} className="border-b border-line py-8">
              <h3 className="type-heading text-2xl">{item.title}</h3>
              <p className="mt-3 text-ivory-soft">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="website" className="shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 id="website" className="type-heading text-3xl">
          This website
        </h2>
        <ul className="space-y-4 text-ivory-soft">
          {website.map((line) => (
            <li key={line} className="flex gap-4">
              <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-bronze" />
              {line}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="report" className="shell grid gap-8 pb-8 lg:grid-cols-[1fr_2fr]">
        <h2 id="report" className="type-heading text-3xl">
          Reporting a vulnerability
        </h2>
        <p className="prose-measure text-ivory-soft">
          A dedicated security contact will be published here together with the first public
          release of a product. Until then, no Hauratrons product is offered for production use.
        </p>
      </section>
    </>
  );
}
