"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { LanguageSelector } from "@/components/layout/language-selector";
import { StyleSwitch, type StyleLabels } from "@/components/layout/style-switch";
import type { NavItem } from "@/data/navigation";
import type { Locale } from "@/i18n/config";
import { knownPath, localizePath } from "@/i18n/routes";

type SiteHeaderProps = {
  locale: Locale;
  navigation: NavItem[];
  labels: {
    home: string;
    primary: string;
    allSections: string;
    close: string;
    language: string;
    languages: string;
    styles: StyleLabels;
  };
};

export function SiteHeader({ locale, navigation, labels }: SiteHeaderProps) {
  // Unknown addresses have no active entry, exactly as in the prerendered 404 page.
  const path = knownPath(usePathname());
  const home = localizePath("/", locale);
  const isActive = (href: string) => {
    if (path === null) return false;
    const own = localizePath(path, locale);
    return own === href || (href !== home && own.startsWith(`${href}/`));
  };
  // One panel at a time: opening the menu closes the language list and the other way round.
  const [panel, setPanel] = useState<"menu" | "language" | null>(null);
  const open = panel === "menu";
  const setLanguageOpen = useCallback((value: boolean) => setPanel(value ? "language" : null), []);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-obsidian/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-4 xl:gap-6">
        <Link
          href={home}
          className="flex items-center gap-3"
          onClick={() => setPanel(null)}
          aria-label={labels.home}
        >
          <HauratronsMark className="size-8" />
          <span className="type-heading text-[1.05rem]">Hauratrons</span>
        </Link>

        <nav aria-label={labels.primary} className="hidden xl:block">
          <ul className="flex items-center gap-5 2xl:gap-7">
            {navigation
              .filter((item) => item.primary)
              .map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`whitespace-nowrap text-[0.95rem] transition-colors ${
                        active ? "text-bronze" : "text-ivory-soft hover:text-ivory"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
          </ul>
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          {/* Phones have no room here: the same choice is in the menu. */}
          <div className="hidden sm:block">
            <StyleSwitch labels={labels.styles} compact />
          </div>
          <LanguageSelector
            locale={locale}
            label={labels.language}
            listLabel={labels.languages}
            open={panel === "language"}
            onOpenChange={setLanguageOpen}
          />
          <button
            type="button"
            className="flex min-h-11 min-w-6 items-center gap-2 whitespace-nowrap text-[0.95rem] text-ivory-soft hover:text-ivory"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setPanel(open ? null : "menu")}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            <span className="max-sm:sr-only">{open ? labels.close : labels.allSections}</span>
          </button>
        </div>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-obsidian"
      >
        <div className="shell pt-8 sm:hidden">
          <StyleSwitch labels={labels.styles} />
        </div>
        <nav aria-label={labels.allSections} className="shell py-10">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setPanel(null)}
                    aria-current={active ? "page" : undefined}
                    className="group block py-5"
                  >
                    <span
                      className={`type-heading block text-2xl ${
                        active ? "text-bronze" : "group-hover:text-bronze"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="mt-1 block text-ivory-soft">{item.description}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
