export type Category = "shirts" | "dresses" | "bags" | "basics";

export interface Product {
  id: string;
  name: string;
  /** Price in whole rupees */
  price: number;
  category: Category;
  /** Placeholder swatch colour until real product photos are added */
  color: string;
}

// Static catalogue for the frontend chapters. Chapter 11 moves this into the database.
export const PRODUCTS: Product[] = [
  { id: "linen-shirt", name: "Linen Shirt", price: 1899, category: "shirts", color: "#C9B8A6" },
  { id: "wide-trousers", name: "Wide Trousers", price: 2499, category: "basics", color: "#8FA3B5" },
  { id: "knit-cardigan", name: "Knit Cardigan", price: 2999, category: "basics", color: "#D8A48F" },
  { id: "canvas-tote", name: "Canvas Tote", price: 999, category: "bags", color: "#A8B59A" },
  { id: "silk-scarf", name: "Silk Scarf", price: 1299, category: "dresses", color: "#B9A0C4" },
  { id: "cotton-tee", name: "Cotton Tee", price: 799, category: "shirts", color: "#E0C27A" },
];

export const CATEGORIES: { slug: Category | "all"; label: string }[] = [
  { slug: "all", label: "All" },
  { slug: "shirts", label: "Shirts" },
  { slug: "dresses", label: "Dresses" },
  { slug: "bags", label: "Bags" },
  { slug: "basics", label: "Basics" },
];

export function getProducts(category?: Category): Product[] {
  return category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
