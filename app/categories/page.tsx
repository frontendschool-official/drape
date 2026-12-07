import Image from "next/image";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { CATEGORIES } from "@/lib/products";

// The Figma "Categories" frame: a 2 × 4 grid of tiles
export default function CategoriesPage() {
  return (
    <main>
      <AppHeader title="Categories" backHref="/" />
      <ul className="grid grid-cols-2 gap-3 p-4">
        {CATEGORIES.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/category/${c.slug}`}
              className="flex h-[74px] items-center gap-3 rounded-card border border-line bg-nav p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Image
                src={c.image}
                alt=""
                width={40}
                height={40}
                className="size-10 rounded-card object-cover"
              />
              <span className="text-body font-bold">{c.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
