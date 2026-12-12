import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/about", "en");

export default function AboutPage() {
  return <PageContent path="/about" locale="en" />;
}
