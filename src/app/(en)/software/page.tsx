import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/software", "en");

export default function SoftwarePage() {
  return <PageContent path="/software" locale="en" />;
}
