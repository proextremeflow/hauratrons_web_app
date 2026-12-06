import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { ChannelView } from "@/components/products/channel-view";

export const metadata: Metadata = {
  title: "Web apps",
  description: "Hauratrons products that run in the browser.",
};

export default function WebAppsPage() {
  return (
    <>
      <PageIntro
        title="Web apps"
        lead={
          <p>
            Products that run in the browser: operator consoles, learning platforms and analysis
            tools. This portal is one of them, and will grow a private Mission Control for running
            the studio.
          </p>
        }
      />
      <ChannelView channel="web-app" label="Web applications" />
    </>
  );
}
