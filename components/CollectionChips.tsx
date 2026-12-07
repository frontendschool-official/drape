import Link from "next/link";
import { COLLECTIONS, type CollectionSlug } from "@/lib/products";

interface CollectionChipsProps {
  active: CollectionSlug;
}

// The chip row on the Home frame: Featured / New Arrivals / Best Sellers / Sale.
export function CollectionChips({ active }: CollectionChipsProps) {
  return (
    <nav aria-label="Collections" className="no-scrollbar flex gap-3 overflow-x-auto p-3">
      {COLLECTIONS.map((c) => {
        const isActive = c.slug === active;
        return (
          <Link
            key={c.slug}
            href={c.slug === "featured" ? "/" : `/collection/${c.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-8 shrink-0 items-center rounded-card px-4 text-small font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              isActive ? "bg-primary" : "bg-surface"
            }`}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
