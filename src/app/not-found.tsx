import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell py-32">
      <h1 className="type-display text-5xl md:text-7xl">This page does not exist</h1>
      <p className="prose-measure mt-8 text-lg text-ivory-soft">
        The address may be mistyped, or the page has moved. The product catalog lists everything the
        studio publishes.
      </p>
      <div className="mt-10 flex flex-wrap gap-8">
        <Link href="/products" className="bg-bronze px-6 py-3 font-medium text-obsidian hover:bg-ivory">
          Open the catalog
        </Link>
        <Link href="/" className="link-quiet self-center text-ivory-soft hover:text-ivory">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
