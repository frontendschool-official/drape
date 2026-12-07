import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { CATEGORIES } from "@/lib/products";
import { listProducts } from "@/lib/catalog";

// Product data comes from the database: refresh it every minute
export const revalidate = 60;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  const products = await listProducts(category.slug);
  return (
    <main>
      <AppHeader title={category.label} backHref="/categories" />
      <p className="px-4 text-small text-muted">
        {products.length} {products.length === 1 ? "item" : "items"}
      </p>
      <ProductGrid products={products} emptyText="Nothing in this category yet." />
    </main>
  );
}
