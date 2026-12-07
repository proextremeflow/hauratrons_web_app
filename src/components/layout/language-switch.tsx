"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { alternatePath, type Locale } from "@/i18n/config";

/**
 * Link to the same page in another language (or that language's home page when
 * the page has no translation). Client component because it reads the pathname.
 */
export function LanguageSwitch({
  to,
  label,
  className,
}: {
  to: Locale;
  label: string;
  className?: string;
}) {
  const pathname = usePathname();
  return (
    <Link href={alternatePath(pathname, to)} hrefLang={to} lang={to} className={className}>
      {label}
    </Link>
  );
}
