import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/games", "en");

export default function GamesPage() {
  return <PageContent path="/games" locale="en" />;
}
