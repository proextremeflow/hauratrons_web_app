import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/hardware", "en");

export default function HardwarePage() {
  return <PageContent path="/hardware" locale="en" />;
}
