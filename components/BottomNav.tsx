"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartBadge } from "./CartBadge";

const TABS = [
  {
    href: "/",
    label: "Home",
    icon: "home",
    match: (p: string) =>
      p === "/" ||
      p.startsWith("/collection") ||
      p.startsWith("/product") ||
      p.startsWith("/search"),
  },
  {
    href: "/categories",
    label: "Categories",
    icon: "categories",
    match: (p: string) => p.startsWith("/categor"),
  },
  {
    href: "/cart",
    label: "Cart",
    icon: "cart",
    match: (p: string) => p.startsWith("/cart") || p.startsWith("/checkout"),
  },
  {
    href: "/profile",
    label: "Profile",
    icon: "profile",
    match: (p: string) => ["/profile", "/orders", "/login", "/signup"].some((r) => p.startsWith(r)),
  },
];

const ACTIVE_ICON: Record<string, string> = {
  home: "home-filled",
  categories: "categories-active",
  cart: "cart-filled",
  profile: "profile-active",
};

// Bottom tab bar from the Figma kit: #172633, top border #21364a, active tab white.
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-surface bg-nav pb-5"
    >
      <ul className="flex gap-2 px-4 pb-3 pt-[9px]">
        {TABS.map((t) => {
          const active = t.match(pathname);
          return (
            <li key={t.href} className="flex-1">
              <Link
                href={t.href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-1 rounded-card text-tab font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  active ? "text-white" : "text-muted"
                }`}
              >
                <span className="relative flex h-8 w-6 items-center justify-center">
                  <Image
                    src={`/icons/${active ? ACTIVE_ICON[t.icon] : t.icon}.svg`}
                    alt=""
                    width={24}
                    height={24}
                    className="size-5"
                  />
                  {t.icon === "cart" && <CartBadge />}
                </span>
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
