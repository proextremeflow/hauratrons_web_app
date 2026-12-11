import type { Metadata } from "next";
import Link from "next/link";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Music and media",
  description: "Music, art and stories from the Hauratrons Creative Lab.",
};

const formats = [
  {
    title: "Music",
    body: "Original scores, including the adaptive battle music of Plot Armor: four layers that rise and fall with the tension of a match.",
  },
  {
    title: "Concept art",
    body: "Pencil sketches, character concepts and visual development for the studio's games and products.",
  },
  {
    title: "Stories",
    body: "Narrative worlds, books and the voiced dialogue of game characters.",
  },
  {
    title: "Objects",
    body: "Figures, miniatures and 3D models, from digital sculpts to physical prints.",
  },
];

export default function MediaPage() {
  return (
    <>
      <PageIntro
        title="Music and media"
        lead={
          <p>
            The output of the{" "}
            <Link href="/products/creative-lab" className="link-quiet text-ivory">
              Creative Lab
            </Link>
            . The first public pieces will be released together with the Plot Armor playtest; this
            page will collect them.
          </p>
        }
      />
      <section aria-label="Media formats" className="shell py-16">
        <ul className="grid gap-x-12 md:grid-cols-2">
          {formats.map((format) => (
            <li key={format.title} className="border-b border-line py-8">
              <h2 className="type-heading text-2xl">{format.title}</h2>
              <p className="mt-3 text-ivory-soft">{format.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <AreaView area="creative" label="Creative projects" />
    </>
  );
}
