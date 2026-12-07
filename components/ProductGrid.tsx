import type { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  emptyText?: string;
}

export function ProductGrid({ products, emptyText = "No products here yet." }: ProductGridProps) {
  if (products.length === 0) {
    return <p className="mt-8 px-4 text-center text-body text-muted">{emptyText}</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-3 p-4">
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard product={p} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
