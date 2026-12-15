import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routes";

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).notFound;
  return (
    <section className="shell py-32">
      <h1 className="type-display text-[clamp(1.75rem,8.7vw,3rem)] md:text-7xl">{t.title}</h1>
      <p className="prose-measure mt-8 text-lg text-ivory-soft">
        {t.text}
      </p>
      <div className="mt-10 flex flex-wrap gap-8">
        <Link href={localizePath("/products", locale)} className="bg-bronze px-6 py-3 font-medium text-obsidian hover:bg-ivory">
          {t.catalog}
        </Link>
        <Link href={localizePath("/", locale)} className="link-quiet self-center text-ivory-soft hover:text-ivory">
          {t.home}
        </Link>
      </div>
    </section>
  );
}
