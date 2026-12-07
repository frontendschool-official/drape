const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Formats cents, e.g. 4999 → "$49.99" (the Figma kit prices in US dollars) */
export function formatPrice(cents: number): string {
  return usd.format(cents / 100);
}
