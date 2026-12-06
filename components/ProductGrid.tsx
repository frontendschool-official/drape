import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return <p className="mt-8 text-center text-sm text-muted">No products here yet.</p>;
  }
  return (
    <ul className="mt-4 grid grid-cols-2 gap-3">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
