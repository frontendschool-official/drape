import Link from "next/link";
import { CartBadge } from "./CartBadge";

export function Header() {
  return (
    <header className="flex items-center justify-between py-4">
      <Link href="/" className="text-xl font-extrabold tracking-logo text-ink">
        DRAPE
      </Link>
      <CartBadge />
    </header>
  );
}
