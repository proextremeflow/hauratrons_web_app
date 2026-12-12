"use client";

import { usePathname } from "next/navigation";
import { localeMeta, selectorOrder, type Locale } from "@/i18n/config";
import { switchPath } from "@/i18n/routes";

/** The current page in every language as plain links; works without JavaScript. */
export function LanguageLinks({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-6">
        {selectorOrder.map((item) => (
          <li key={item}>
            <a
              href={switchPath(pathname, item)}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "true" : undefined}
              className={`inline-flex min-h-11 items-center ${
                item === locale ? "text-ivory" : "text-ivory-soft hover:text-ivory"
              }`}
            >
              {localeMeta[item].name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
