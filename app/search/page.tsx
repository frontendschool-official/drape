import { AppHeader } from "@/components/AppHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { listProducts } from "@/lib/catalog";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 64);
  const products = q
    ? (await listProducts()).filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
    : [];
  return (
    <main>
      <AppHeader title="Search" backHref="/" />
      <form role="search" action="/search" className="px-4 py-3">
        <label htmlFor="q" className="sr-only">
          Search products
        </label>
        <input
          id="q"
          name="q"
          type="search"
          defaultValue={q}
          placeholder="Search for products"
          autoFocus
          className="h-12 w-full rounded-card bg-surface px-4 text-body text-white placeholder:text-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
      </form>
      {q && <ProductGrid products={products} emptyText={`No products match “${q}”.`} />}
    </main>
  );
}
