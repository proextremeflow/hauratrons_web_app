import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/status", "en");

export default function StatusPage() {
  return <PageContent path="/status" locale="en" />;
}
