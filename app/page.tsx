import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { CategoryChips } from "@/components/CategoryChips";
import { ProductGrid } from "@/components/ProductGrid";
import { listProducts } from "@/lib/catalog";

export default async function HomePage() {
  const products = await listProducts();
  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <SearchBar />
      <CategoryChips active="all" />
      <ProductGrid products={products} />
    </main>
  );
}
