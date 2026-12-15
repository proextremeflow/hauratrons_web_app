import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/documentation", "en");

export default function DocumentationPage() {
  return <PageContent path="/documentation" locale="en" />;
}
