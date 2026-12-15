import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/contact", "en");

export default function ContactPage() {
  return <PageContent path="/contact" locale="en" />;
}
