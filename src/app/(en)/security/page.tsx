import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/security", "en");

export default function SecurityPage() {
  return <PageContent path="/security" locale="en" />;
}
