import Image from "next/image";
import Link from "next/link";
import { buttonClass } from "./Button";

export function CartEmpty() {
  return (
    <div className="mt-16 flex flex-col items-center px-4 text-center">
      <div className="flex size-24 items-center justify-center rounded-full bg-surface">
        <Image src="/icons/cart-filled.svg" alt="" width={40} height={40} />
      </div>
      <p className="mt-4 text-title font-bold">Your cart is empty</p>
      <p className="mt-1 text-small text-muted">Start with something you love</p>
      <Link href="/" className={buttonClass("primary", "mt-6")}>
        Browse the store
      </Link>
    </div>
  );
}
