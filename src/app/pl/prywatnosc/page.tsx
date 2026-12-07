import type { Metadata } from "next";
import { PrivacyContent } from "@/components/legal/privacy-content";
import { alternatesFor } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: messages.pl.privacy.title,
  description: messages.pl.privacy.lead,
  alternates: alternatesFor("privacy", "pl"),
};

export default function PolishPrivacyPage() {
  return <PrivacyContent locale="pl" />;
}
