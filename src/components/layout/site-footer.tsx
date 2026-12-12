import Link from "next/link";
import { LanguageSwitch } from "@/components/layout/language-switch";
import { HauratronsMark } from "@/components/brand/hauratrons-mark";
import { navigation } from "@/data/navigation";
import { products } from "@/data/products";
import { studio } from "@/data/studio";

export function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="shell grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <HauratronsMark className="size-12" />
          <p className="type-heading mt-6 text-xl">{studio.name}</p>
          <p className="mt-2 text-ivory-soft">{studio.motto}</p>
        </div>

        <nav aria-label="Footer: studio">
          <h2 className="type-meta mb-4">Studio</h2>
          <ul className="space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ivory-soft hover:text-ivory">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: products">
          <h2 className="type-meta mb-4">Products</h2>
          <ul className="space-y-2">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="text-ivory-soft hover:text-ivory"
                >
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell flex flex-wrap justify-between gap-4 border-t border-line py-6">
        <p className="type-meta">{studio.slogan}</p>
        <p className="type-meta">Everything is connected.</p>
        <LanguageSwitch
          to="pl"
          label="Polski"
          className="type-meta text-bronze hover:text-ivory"
        />
      </div>
    </footer>
  );
}
