import "server-only";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { products } from "./db/schema";
import { PRODUCTS, type Category, type Product } from "./products";

// Reads products from the database (chapter 11). Without DATABASE_URL it falls back
// to the static catalogue, so the frontend chapters still run with no setup.

export async function listProducts(category?: Category): Promise<Product[]> {
  const db = getDb();
  if (!db) return category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  const rows = category
    ? await db.select().from(products).where(eq(products.category, category))
    : await db.select().from(products);
  return rows.map(toProduct);
}

export async function findProduct(id: string): Promise<Product | undefined> {
  const db = getDb();
  if (!db) return PRODUCTS.find((p) => p.id === id);
  const [row] = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return row ? toProduct(row) : undefined;
}

function toProduct(row: typeof products.$inferSelect): Product {
  return {
    id: row.id,
    name: row.name,
    price: row.price,
    category: row.category as Category,
    image: row.image,
    description: row.description,
  };
}
