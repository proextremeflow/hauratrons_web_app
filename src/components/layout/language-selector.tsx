"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { localeMeta, selectorOrder, type Locale } from "@/i18n/config";
import { switchPath } from "@/i18n/routes";

type LanguageSelectorProps = {
  locale: Locale;
  /** Accessible names: the button, and the list of languages. */
  label: string;
  listLabel: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/**
 * Language menu of the header. Its entries are ordinary links to the same page
 * in another language, so they work in a new tab and can be copied. The query
 * (catalog filters) and the fragment are added when the menu opens.
 */
export function LanguageSelector({ locale, label, listLabel, open, onOpenChange }: LanguageSelectorProps) {
  const pathname = usePathname();
  const listId = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [suffix, setSuffix] = useState("");

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLAnchorElement>("a[aria-current]")?.focus();
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [open, onOpenChange]);

  const toggle = () => {
    if (!open) setSuffix(window.location.search + window.location.hash);
    onOpenChange(!open);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!open) return;
    if (event.key === "Escape") {
      onOpenChange(false);
      button.current?.focus();
      return;
    }
    const links = [...(root.current?.querySelectorAll("a") ?? [])];
    const index = links.indexOf(document.activeElement as HTMLAnchorElement);
    const target = {
      ArrowDown: (index + 1) % links.length,
      ArrowUp: index <= 0 ? links.length - 1 : index - 1,
      Home: 0,
      End: links.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    links[target]?.focus();
  };

  return (
    <div
      ref={root}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        // Tabbing past the last entry closes the menu; clicks are handled above.
        if (open && event.relatedTarget && !root.current?.contains(event.relatedTarget)) onOpenChange(false);
      }}
    >
      <button
        ref={button}
        type="button"
        data-testid="language-button"
        className="flex min-h-11 items-center gap-1.5 text-[0.95rem] text-ivory-soft transition-colors hover:text-ivory motion-reduce:transition-none"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${locale.toUpperCase()}. ${label}`}
        onClick={toggle}
      >
        <Globe className="size-[1.15rem]" strokeWidth={1.5} aria-hidden />
        <span aria-hidden>{locale.toUpperCase()}</span>
        <ChevronDown
          className={`size-4 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          strokeWidth={1.5}
          aria-hidden
        />
      </button>
      <ul
        id={listId}
        hidden={!open}
        aria-label={listLabel}
        className="absolute right-0 top-full z-10 mt-2 w-44 border border-line-strong bg-obsidian py-1"
      >
        {selectorOrder.map((item) => {
          const current = item === locale;
          return (
            <li key={item}>
              {/* A full page load on purpose: every language has its own document (`<html lang>`). */}
              <a
                href={`${switchPath(pathname, item)}${suffix}`}
                hrefLang={item}
                lang={item}
                aria-current={current ? "true" : undefined}
                className={`flex min-h-11 items-center justify-between gap-4 px-4 transition-colors hover:bg-graphite focus-visible:outline-offset-[-2px] motion-reduce:transition-none ${
                  current ? "text-ivory" : "text-ivory-soft hover:text-ivory"
                }`}
              >
                {localeMeta[item].name}
                {current ? <Check className="size-4 text-bronze" strokeWidth={2} aria-hidden /> : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
