import type { Metadata } from "next";
import { PrivacyContent } from "@/components/legal/privacy-content";
import { alternatesFor } from "@/i18n/config";
import { messages } from "@/i18n/messages";

export const metadata: Metadata = {
  title: messages.en.privacy.title,
  description: messages.en.privacy.lead,
  alternates: alternatesFor("privacy", "en"),
};

export default function PrivacyPage() {
  return <PrivacyContent locale="en" />;
}
