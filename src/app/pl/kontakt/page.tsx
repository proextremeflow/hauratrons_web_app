import type { Metadata } from "next";
import { ContactContent } from "@/components/legal/contact-content";
import { alternatesFor } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: messages.pl.contact.title,
  description: messages.pl.contact.lead,
  alternates: alternatesFor("contact", "pl"),
};

export default function PolishContactPage() {
  return <ContactContent locale="pl" />;
}
