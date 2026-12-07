import { notFound } from "next/navigation";
import { AppHeader, IconLink } from "@/components/AppHeader";
import { CollectionChips } from "@/components/CollectionChips";
import { ProductGrid } from "@/components/ProductGrid";
import { COLLECTIONS } from "@/lib/products";
import { listProducts } from "@/lib/catalog";

export const revalidate = 60;

export function generateStaticParams() {
  return COLLECTIONS.filter((c) => c.slug !== "featured").map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = COLLECTIONS.find((c) => c.slug === slug && c.slug !== "featured");
  if (!collection) notFound();

  const ids: readonly string[] = collection.ids;
  const products = (await listProducts()).filter((p) => ids.includes(p.id));
  return (
    <main>
      <AppHeader
        title="Shop"
        action={<IconLink href="/search" label="Search" icon="/icons/search.svg" />}
      />
      <CollectionChips active={collection.slug} />
      <ProductGrid products={products} />
    </main>
  );
}
