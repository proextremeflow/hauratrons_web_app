import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/devlog", "en");

export default function DevlogPage() {
  return <PageContent path="/devlog" locale="en" />;
}
