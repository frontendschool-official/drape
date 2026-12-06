import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { CategoryChips } from "@/components/CategoryChips";
import { ProductGrid } from "@/components/ProductGrid";
import { CATEGORIES, type Category } from "@/lib/products";
import { listProducts } from "@/lib/catalog";


// Product data comes from the database: refresh it every minute
export const revalidate = 60;

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug && c.slug !== "all");
  if (!category) notFound();

  const products = await listProducts(slug as Category);
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <h1 className="mt-2 text-xl font-extrabold text-ink">{category.label}</h1>
      <p className="text-xs text-muted">{products.length} items</p>
      <CategoryChips active={slug} />
      <ProductGrid products={products} />
    </main>
  );
}
