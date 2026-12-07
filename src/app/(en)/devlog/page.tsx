import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/layout/page-intro";
import { getProduct } from "@/data/products";
import { devlog } from "@/data/studio";

export const metadata: Metadata = {
  title: "Devlog",
  description: "Notes from the Hauratrons workbench.",
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default function DevlogPage() {
  return (
    <>
      <PageIntro
        title="Devlog"
        lead={<p>Short notes on what changed in the studio, newest first.</p>}
      />
      <ol className="shell py-10">
        {devlog.map((entry) => {
          const product = entry.product ? getProduct(entry.product) : undefined;
          return (
            <li
              key={`${entry.date}-${entry.title}`}
              className="grid gap-4 border-b border-line py-10 md:grid-cols-[12rem_1fr]"
            >
              <div className="type-meta space-y-1">
                <time dateTime={entry.date} className="block">
                  {dateFormat.format(new Date(entry.date))}
                </time>
                {product ? (
                  <Link href={`/products/${product.slug}`} className="link-quiet block">
                    {product.name}
                  </Link>
                ) : null}
              </div>
              <article>
                <h2 className="type-heading text-2xl">{entry.title}</h2>
                <p className="prose-measure mt-3 text-ivory-soft">{entry.body}</p>
              </article>
            </li>
          );
        })}
      </ol>
    </>
  );
}
