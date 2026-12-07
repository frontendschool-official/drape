export type Category =
  "women" | "men" | "shoes" | "accessories" | "beauty" | "home" | "electronics" | "sports";

export interface Product {
  id: string;
  name: string;
  /** Price in cents (USD), e.g. 4999 = $49.99 */
  price: number;
  category: Category;
  /** Photo path under /public, downloaded from the Figma kit */
  image: string;
  description: string;
}

// Static catalogue: the six products from the Figma kit's Home frame.
// Chapter 11 moves this into the database (drizzle/seed.sql holds the same rows).
export const PRODUCTS: Product[] = [
  {
    id: "cozy-knit-sweater",
    name: "Cozy Knit Sweater",
    price: 4999,
    category: "women",
    image: "/products/cozy-knit-sweater.png",
    description:
      "A relaxed, chunky rib-knit sweater with dropped shoulders. Soft enough for every day, warm enough for winter evenings.",
  },
  {
    id: "classic-denim-jeans",
    name: "Classic Denim Jeans",
    price: 5999,
    category: "men",
    image: "/products/classic-denim-jeans.png",
    description:
      "Mid-wash denim with a classic five-pocket cut. Sturdy cotton that softens and fades beautifully with wear.",
  },
  {
    id: "leather-ankle-boots",
    name: "Leather Ankle Boots",
    price: 8999,
    category: "shoes",
    image: "/products/leather-ankle-boots.png",
    description:
      "Chelsea-style ankle boots in tan leather with elastic side panels and a durable stacked sole.",
  },
  {
    id: "cotton-crewneck-tee",
    name: "Cotton Crewneck Tee",
    price: 2499,
    category: "men",
    image: "/products/cotton-crewneck-tee.png",
    description:
      "An everyday crewneck in heavyweight cotton jersey. Holds its shape wash after wash.",
  },
  {
    id: "wool-blend-scarf",
    name: "Wool Blend Scarf",
    price: 3499,
    category: "accessories",
    image: "/products/wool-blend-scarf.png",
    description:
      "An indispensable addition to your cold-weather collection, this scarf effortlessly blends superior comfort with sophisticated style.",
  },
  {
    id: "canvas-tote-bag",
    name: "Canvas Tote Bag",
    price: 1999,
    category: "accessories",
    image: "/products/canvas-tote-bag.png",
    description:
      "A roomy natural-canvas tote with long handles. Fits a laptop, groceries or a day at the beach.",
  },
];

/** The Categories frame: a 2 × 4 grid of tiles. */
export const CATEGORIES: { slug: Category; label: string; image: string }[] = [
  { slug: "women", label: "Women", image: "/categories/women.png" },
  { slug: "men", label: "Men", image: "/categories/men.png" },
  { slug: "shoes", label: "Shoes", image: "/categories/shoes.png" },
  { slug: "accessories", label: "Accessories", image: "/categories/accessories.png" },
  { slug: "beauty", label: "Beauty", image: "/categories/beauty.png" },
  { slug: "home", label: "Home", image: "/categories/home.png" },
  { slug: "electronics", label: "Electronics", image: "/categories/electronics.png" },
  { slug: "sports", label: "Sports", image: "/categories/sports.png" },
];

/** The chips on the Home frame. "Featured" is the home page itself. */
export const COLLECTIONS = [
  { slug: "featured", label: "Featured", ids: PRODUCTS.map((p) => p.id) },
  {
    slug: "new-arrivals",
    label: "New Arrivals",
    ids: ["cozy-knit-sweater", "wool-blend-scarf", "canvas-tote-bag"],
  },
  {
    slug: "best-sellers",
    label: "Best Sellers",
    ids: ["classic-denim-jeans", "cotton-crewneck-tee", "leather-ankle-boots"],
  },
  { slug: "sale", label: "Sale", ids: ["cotton-crewneck-tee", "canvas-tote-bag"] },
] as const;

export type CollectionSlug = (typeof COLLECTIONS)[number]["slug"];

export const SIZES = ["S", "M", "L"] as const;
export const COLORS = [
  { name: "Black", value: "#000000" },
  { name: "White", value: "#ffffff" },
  { name: "Red", value: "#ff0000" },
] as const;

export function getProducts(category?: Category): Product[] {
  return category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
}

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
