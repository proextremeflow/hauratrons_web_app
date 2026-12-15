import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/ai-laboratory", "en");

export default function AiLaboratoryPage() {
  return <PageContent path="/ai-laboratory" locale="en" />;
}
