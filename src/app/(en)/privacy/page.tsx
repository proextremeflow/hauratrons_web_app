import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/privacy", "en");

export default function PrivacyPage() {
  return <PageContent path="/privacy" locale="en" />;
}
