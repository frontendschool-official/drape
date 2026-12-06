const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Formats whole rupees, e.g. 1899 → "₹1,899" */
export function formatPrice(rupees: number): string {
  return inr.format(rupees);
}
