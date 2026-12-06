import { Button } from "./Button";

interface AddToCartButtonProps {
  productId: string;
}

// The cart store is added in chapter 08
export function AddToCartButton({ productId }: AddToCartButtonProps) {
  return <Button data-product-id={productId}>Add to cart</Button>;
}
