import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { studio } from "@/data/studio";
import { alternatesFor, routes } from "@/i18n/config";

export const metadata: Metadata = {
  title: { absolute: `${studio.name} — wersja polska` },
  description:
    "Niezależne studio, które buduje własne oprogramowanie, technologię AI, gry, symulacje, narzędzia bezpieczeństwa i elektronikę.",
  alternates: alternatesFor("home", "pl"),
};

export default function PolishHomePage() {
  return (
    <>
      <PageIntro
        title={studio.name}
        lead={
          <p>
            Niezależne studio, które buduje własne oprogramowanie, technologię AI, gry, symulacje,
            narzędzia bezpieczeństwa i elektronikę, a następnie łączy je wspólną warstwą
            inteligencji.
          </p>
        }
      />
      <section aria-labelledby="language-note" className="shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 id="language-note" className="type-heading text-3xl">
          Wersja językowa
        </h2>
        <div className="prose-measure space-y-6 text-ivory-soft">
          <p>
            Pełna treść strony, w tym katalog produktów, mapa drogowa i dziennik prac, jest na razie
            dostępna tylko po angielsku. Po polsku są strony o prywatności i kontakcie.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            <li>
              <Link href={routes.pl.privacy} className="link-quiet hover:text-ivory">
                Prywatność
              </Link>
            </li>
            <li>
              <Link href={routes.pl.contact} className="link-quiet hover:text-ivory">
                Kontakt
              </Link>
            </li>
            <li>
              <Link
                href={routes.en.home}
                hrefLang="en"
                lang="en"
                className="link-quiet text-bronze hover:text-ivory"
              >
                English version
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
