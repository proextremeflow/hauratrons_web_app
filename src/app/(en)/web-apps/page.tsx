import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/web-apps", "en");

export default function WebAppsPage() {
  return <PageContent path="/web-apps" locale="en" />;
}
