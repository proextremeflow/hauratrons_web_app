import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ChannelView } from "@/components/products/channel-view";

export const metadata: Metadata = {
  title: "Plugins",
  description: "Engine and audio plugins built on Hauratrons technology.",
};

export default function PluginsPage() {
  return (
    <>
      <PageIntro
        title="Plugins"
        lead={
          <p>
            Studio technology packaged for other creators. None of the plugins is released yet: the
            adaptive music system they will be built from currently runs inside Plot Armor, and will
            be extracted once it is proven there.
          </p>
        }
      />
      <ChannelView channel="plugin" label="Planned plugins" />
    </>
  );
}
