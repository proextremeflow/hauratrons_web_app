import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/plugins", "en");

export default function PluginsPage() {
  return <PageContent path="/plugins" locale="en" />;
}
