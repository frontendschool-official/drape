import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null;

/** Returns the database client, or null when DATABASE_URL is not set (static catalogue mode). */
export function getDb() {
  if (!process.env.DATABASE_URL) return null;
  if (!_db) {
    const client = postgres(process.env.DATABASE_URL, { prepare: false });
    _db = drizzle(client, { schema });
  }
  return _db;
}
