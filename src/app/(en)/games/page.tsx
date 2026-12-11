import type { Metadata } from "next";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import { getArea } from "@/data/areas";

const area = getArea("games");

export const metadata: Metadata = { title: area.label, description: area.description };

export default function GamesPage() {
  return (
    <>
      <PageIntro
        title="Games"
        lead={
          <p>
            {area.description} Each edition below shows how far it has come. Nothing here can be
            downloaded or played publicly yet.
          </p>
        }
      />
      <AreaView area="games" label="Studio games" />
    </>
  );
}
