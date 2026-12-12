import type { Metadata } from "next";
import { ContactContent } from "@/components/legal/contact-content";
import { alternatesFor } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: messages.en.contact.title,
  description: messages.en.contact.lead,
  alternates: alternatesFor("contact", "en"),
};

export default function ContactPage() {
  return <ContactContent locale="en" />;
}
