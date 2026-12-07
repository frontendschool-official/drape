import Image from "next/image";
import { lineKey, type CartLine } from "@/lib/cart";

interface CartItemProps {
  line: CartLine;
  /** key = lineKey(line). Quantity 0 removes the line. */
  onQtyChange?: (key: string, qty: number) => void;
}

// A cart row from the Figma "Cart" frame: 56px photo, name, size, − qty + stepper.
export function CartItem({ line, onQtyChange }: CartItemProps) {
  const key = lineKey(line);
  const step =
    "flex size-7 items-center justify-center rounded-full bg-surface text-body font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-white";
  return (
    <li className="flex min-h-[72px] items-center justify-between gap-4 px-4 py-2">
      <div className="flex items-center gap-4">
        <Image
          src={line.image}
          alt=""
          width={56}
          height={56}
          className="size-14 shrink-0 rounded-card object-cover"
        />
        <div>
          <p className="text-body font-medium">{line.name}</p>
          <p className="text-small text-muted">Size {line.size}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className={step}
          onClick={() => onQtyChange?.(key, line.qty - 1)}
          aria-label={line.qty === 1 ? `Remove ${line.name}` : `Decrease ${line.name} quantity`}
        >
          −
        </button>
        <span className="w-4 text-center text-body font-medium" aria-live="polite">
          {line.qty}
        </span>
        <button
          type="button"
          className={step}
          onClick={() => onQtyChange?.(key, line.qty + 1)}
          aria-label={`Increase ${line.name} quantity`}
        >
          +
        </button>
      </div>
    </li>
  );
}
