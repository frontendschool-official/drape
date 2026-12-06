import Link from "next/link";

export function CartEmpty() {
  return (
    <div className="mt-16 text-center">
      <div
        aria-hidden
        className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-surface text-4xl"
      >
        🛍
      </div>
      <p className="mt-4 font-bold">Your cart is empty</p>
      <p className="text-xs text-muted">Start with something you love</p>
      <Link
        href="/"
        className="mt-6 block w-full rounded-button bg-ink py-3 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-ink focus:ring-offset-2"
      >
        Browse the store
      </Link>
    </div>
  );
}
