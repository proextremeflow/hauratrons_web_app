import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routes";
import { contactEmail } from "@/lib/contact";

/**
 * Contact page. There is deliberately no form: the site collects no message
 * data. The address appears only when NEXT_PUBLIC_CONTACT_EMAIL is set.
 */
export function ContactContent({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).contact;
  const email = contactEmail();

  return (
    <>
      <PageIntro title={t.title} lead={<p>{t.lead}</p>} />
      <section
        aria-labelledby="contact-email"
        className="shell grid gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="contact-email" className="type-heading text-2xl">
          {t.emailLabel}
        </h2>
        <p className="prose-measure text-ivory-soft">
          {email ? (
            <a href={`mailto:${email}`} className="link-quiet text-ivory hover:text-bronze">
              {email}
            </a>
          ) : (
            t.emailPending
          )}
        </p>
      </section>
      <section
        aria-labelledby="contact-security"
        className="shell grid gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="contact-security" className="type-heading text-2xl">
          {t.securityHeading}
        </h2>
        <div className="prose-measure space-y-4 text-ivory-soft">
          <p>{t.securityBody}</p>
          <p>
            <Link href={localizePath("/security", locale)} className="link-quiet hover:text-ivory">
              {t.securityLink}
            </Link>
          </p>
        </div>
      </section>
      <section
        aria-labelledby="contact-privacy"
        className="shell grid gap-8 py-12 lg:grid-cols-[1fr_2fr]"
      >
        <h2 id="contact-privacy" className="type-heading text-2xl">
          {t.privacyHeading}
        </h2>
        <p className="prose-measure text-ivory-soft">
          <Link href={localizePath("/privacy", locale)} className="link-quiet hover:text-ivory">
            {t.privacyLink}
          </Link>
        </p>
      </section>
    </>
  );
}
