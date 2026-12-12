import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/roadmap", "en");

export default function RoadmapPage() {
  return <PageContent path="/roadmap" locale="en" />;
}
