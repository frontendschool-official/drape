import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { AddToCartButton } from "@/components/AddToCartButton";
import { findProduct } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";

const SIZES = ["S", "M", "L", "XL"];

// Product data comes from the database: refresh it every minute
export const revalidate = 60;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await findProduct(id);
  if (!product) notFound();

  return (
    <main className="mx-auto max-w-md px-4 pb-10">
      <Header />
      <div
        role="img"
        aria-label={product.name}
        className="mt-2 aspect-[4/5] w-full rounded-card"
        style={{ backgroundColor: product.color }}
      />
      <h1 className="mt-4 text-lg font-bold text-ink">{product.name}</h1>
      <p className="text-2xl font-extrabold text-accent">{formatPrice(product.price)}</p>

      <fieldset className="mt-3">
        <legend className="sr-only">Size</legend>
        <div className="flex gap-2">
          {SIZES.map((s) => (
            <label key={s} className="cursor-pointer">
              <input
                type="radio"
                name="size"
                value={s}
                defaultChecked={s === "M"}
                className="peer sr-only"
              />
              <span className="rounded-full bg-surface px-3 py-1 text-xs font-semibold peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:ring-2 peer-focus-visible:ring-ink">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-4">
        <AddToCartButton
          product={{
            id: product.id,
            name: product.name,
            price: product.price,
            color: product.color,
          }}
        />
      </div>
    </main>
  );
}
