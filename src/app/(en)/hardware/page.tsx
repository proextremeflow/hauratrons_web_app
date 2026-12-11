import type { Metadata } from "next";
import { AreaView } from "@/components/areas/area-view";
import { PageIntro } from "@/components/layout/page-intro";
import { getArea } from "@/data/areas";

const area = getArea("hardware");

export const metadata: Metadata = { title: area.label, description: area.description };

export default function HardwarePage() {
  return (
    <>
      <PageIntro
        title="IoT and hardware"
        lead={
          <p>
            {area.description} Hardware work is at the concept stage. Devices are designed for
            learning and for diagnostics on equipment the user is authorized to test.
          </p>
        }
      />
      <AreaView area="hardware" label="Studio hardware" />
    </>
  );
}
