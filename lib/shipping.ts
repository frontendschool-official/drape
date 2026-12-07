// Shipping methods from the Figma "Shipping" frame. Prices in cents.
export const SHIPPING_METHODS = {
  standard: { label: "Standard (5-7 days)", fee: 0, days: [5, 7] },
  express: { label: "Express (2-3 days)", fee: 1000, days: [2, 3] },
} as const;

export type ShippingMethod = keyof typeof SHIPPING_METHODS;

/** "Jun 15 - Jun 18": the delivery window counted from the order date */
export function deliveryWindow(from: Date, method: ShippingMethod): string {
  const [min, max] = SHIPPING_METHODS[method].days;
  const fmt = (d: number) =>
    new Date(from.getTime() + d * 86_400_000).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    });
  return `${fmt(min)} - ${fmt(max)}`;
}
