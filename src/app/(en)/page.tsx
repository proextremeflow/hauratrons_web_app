import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/", "en");

export default function HomePage() {
  return <PageContent path="/" locale="en" />;
}
