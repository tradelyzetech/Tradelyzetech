import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

const globalForDb = globalThis as unknown as {
  postgresClient?: ReturnType<typeof postgres>;
};

function createClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set in environment variables.");
  }

  return postgres(connectionString, {
    // Required for Supabase Transaction pooler (PgBouncer on port 6543)
    prepare: false,
    max: 10,
    idle_timeout: 20,
    connect_timeout: 15,
  });
}

export function getDb() {
  const client = globalForDb.postgresClient ?? createClient();
  if (process.env.NODE_ENV !== "production") {
    globalForDb.postgresClient = client;
  }
  return drizzle(client, { schema });
}

export type Database = ReturnType<typeof getDb>;
