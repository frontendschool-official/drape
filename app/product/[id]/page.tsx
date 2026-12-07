import Image from "next/image";
import { notFound } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { ProductPurchase } from "@/components/ProductPurchase";
import { Reviews } from "@/components/Reviews";
import { ShareButton } from "@/components/ShareButton";
import { findProduct } from "@/lib/catalog";

// Product data comes from the database: refresh it every minute
export const revalidate = 60;

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await findProduct(id);
  if (!product) notFound();

  return (
    <main>
      <AppHeader title="Product" backHref="/" action={<ShareButton title={product.name} />} />
      <Image
        src={product.image}
        alt={product.name}
        width={512}
        height={512}
        priority
        sizes="(max-width: 448px) 100vw, 448px"
        className="aspect-[6/5] w-full object-cover"
      />
      <h2 className="px-4 pb-3 pt-5 text-heading font-bold">{product.name}</h2>
      <p className="px-4 pb-3 pt-1 text-body">{product.description}</p>
      <ProductPurchase
        product={{ id: product.id, name: product.name, price: product.price, image: product.image }}
      >
        <Reviews />
      </ProductPurchase>
    </main>
  );
}
