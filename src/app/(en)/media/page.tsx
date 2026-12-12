import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/media", "en");

export default function MediaPage() {
  return <PageContent path="/media" locale="en" />;
}
