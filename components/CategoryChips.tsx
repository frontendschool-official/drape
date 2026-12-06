import Link from "next/link";
import { CATEGORIES } from "@/lib/products";

interface CategoryChipsProps {
  active: string;
}

export function CategoryChips({ active }: CategoryChipsProps) {
  return (
    <nav aria-label="Categories" className="mt-3 flex gap-2 overflow-x-auto">
      {CATEGORIES.map((c) => {
        const isActive = c.slug === active;
        return (
          <Link
            key={c.slug}
            href={c.slug === "all" ? "/" : `/category/${c.slug}`}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-3 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ink ${
              isActive ? "bg-ink text-bg" : "bg-surface text-ink"
            }`}
          >
            {c.label}
          </Link>
        );
      })}
    </nav>
  );
}
