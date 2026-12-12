import type { Metadata } from "next";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import { getArea } from "@/data/areas";

const area = getArea("software");

export const metadata: Metadata = { title: area.label, description: area.description };

export default function SoftwarePage() {
  return (
    <>
      <PageIntro
        title="Software"
        lead={
          <p>
            {area.description} Every product shows its release stage and what supports it. None is
            offered as a public service yet.
          </p>
        }
      />
      <AreaView area="software" label="Studio software" />
    </>
  );
}
