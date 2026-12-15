import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { NotFoundView } from "@/views/not-found";

// The proxy shows this page, with status 404, for every unknown address. It is
// an ordinary page because `notFound()` would prerender an empty document.
export const metadata: Metadata = {
  title: getDictionary("en").notFound.title,
  robots: { index: false },
};

export default function UnknownPage() {
  return <NotFoundView locale="en" />;
}
