import { PageContent, pageMetadata } from "@/views/pages";

export const metadata = pageMetadata("/products", "en");

export default function ProductsPage() {
  return <PageContent path="/products" locale="en" />;
}
