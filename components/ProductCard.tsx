import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

// Shared by the Home and Category pages (decided in plan mode, chapter 04)
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="block rounded-card focus:outline-none focus:ring-2 focus:ring-ink"
    >
      <div
        role="img"
        aria-label={product.name}
        className="aspect-[4/5] w-full rounded-card"
        style={{ backgroundColor: product.color }}
      />
      <p className="mt-2 text-sm font-semibold text-ink">{product.name}</p>
      <p className="text-sm font-extrabold text-accent">{formatPrice(product.price)}</p>
    </Link>
  );
}
