"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { navigation } from "@/data/navigation";
import { LanguageSwitch } from "@/components/layout/language-switch";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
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
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
          aria-label="Hauratrons Interactive A.I. Studio, home"
        >
          <HauratronsMark className="size-8" />
          <span className="type-heading text-[1.05rem]">Hauratrons</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigation
              .filter((item) => item.primary)
              .map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`text-[0.95rem] transition-colors ${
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

        <div className="flex items-center gap-6">
          <LanguageSwitch
            to="pl"
            label="Polski"
            className="text-[0.95rem] text-bronze hover:text-ivory"
          />
          <button
            type="button"
            className="flex items-center gap-2 text-[0.95rem] text-ivory-soft hover:text-ivory"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            <span className="max-[400px]:sr-only">{open ? "Close" : "All sections"}</span>
          </button>
        </div>
      </div>

      <div
        id={panelId}
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-obsidian"
      >
        <nav aria-label="All sections" className="shell py-10">
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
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
