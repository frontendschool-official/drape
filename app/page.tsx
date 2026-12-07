import { AppHeader, IconLink } from "@/components/AppHeader";
import { CollectionChips } from "@/components/CollectionChips";
import { ProductGrid } from "@/components/ProductGrid";
import { listProducts } from "@/lib/catalog";

// Product data comes from the database: refresh it every minute
export const revalidate = 60;

export default async function HomePage() {
  const products = await listProducts();
  return (
    <main>
      <AppHeader
        title="Shop"
        action={<IconLink href="/search" label="Search" icon="/icons/search.svg" />}
      />
      <CollectionChips active="featured" />
      <ProductGrid products={products} />
    </main>
  );
}
