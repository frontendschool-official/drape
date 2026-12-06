import Link from "next/link";

interface HeaderProps {
  cartSlot?: React.ReactNode;
}

export function Header({ cartSlot }: HeaderProps) {
  return (
    <header className="flex items-center justify-between py-4">
      <Link href="/" className="text-xl font-extrabold tracking-logo text-ink">
        DRAPE
      </Link>
      {cartSlot}
    </header>
  );
}
