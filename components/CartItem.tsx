import { formatPrice } from "@/lib/format";

export interface CartLine {
  id: string;
  name: string;
  price: number;
  color: string;
  qty: number;
}

interface CartItemProps {
  line: CartLine;
  onRemove?: (id: string) => void;
  onQtyChange?: (id: string, qty: number) => void;
}

export function CartItem({ line, onRemove, onQtyChange }: CartItemProps) {
  return (
    <li className="flex items-center gap-3 py-3">
      <div
        role="img"
        aria-label={line.name}
        className="h-20 w-16 shrink-0 rounded-card"
        style={{ backgroundColor: line.color }}
      />
      <div className="flex-1">
        <p className="text-sm font-bold">{line.name}</p>
        <p className="text-sm font-extrabold text-accent">{formatPrice(line.price)}</p>
        <label className="mt-1 flex items-center gap-2 text-xs text-muted">
          Qty
          <input
            type="number"
            min={1}
            value={line.qty}
            onChange={(e) => onQtyChange?.(line.id, Number(e.target.value))}
            className="w-14 rounded-md bg-surface px-2 py-1 text-ink focus:outline-none focus:ring-2 focus:ring-ink"
          />
        </label>
      </div>
      <button
        type="button"
        onClick={() => onRemove?.(line.id)}
        aria-label={`Remove ${line.name}`}
        className="rounded-md px-2 py-1 text-xs font-semibold text-muted underline focus:outline-none focus:ring-2 focus:ring-ink"
      >
        Remove
      </button>
    </li>
  );
}
