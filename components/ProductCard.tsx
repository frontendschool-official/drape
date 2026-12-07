import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

// Shared by the Home, Collection, Category and Search pages (decided in plan mode, chapter 04)
export function ProductCard({ product, priority }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="flex flex-col gap-3 rounded-card pb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <Image
        src={product.image}
        alt={product.name}
        width={512}
        height={512}
        priority={priority}
        sizes="(max-width: 448px) 50vw, 224px"
        className="aspect-[3/4] w-full rounded-card object-cover"
      />
      <div>
        <p className="text-body font-medium">{product.name}</p>
        <p className="text-small text-muted">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
