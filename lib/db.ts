import { Pool, type QueryResultRow } from "pg";

import { env } from "@/lib/env";

declare global {
  var melayanDbPool: Pool | undefined;
}

function createPool() {
  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required for database operations.");
  }

  return new Pool({
    connectionString: env.DATABASE_URL,
    ssl: env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false,
    max: env.DATABASE_POOL_MAX,
    connectionTimeoutMillis: 15_000,
    idleTimeoutMillis: 30_000,
  });
}

export function getPool() {
  const pool = globalThis.melayanDbPool ?? createPool();

  if (env.NODE_ENV !== "production") {
    globalThis.melayanDbPool = pool;
  }

  return pool;
}

export async function query<T extends QueryResultRow>(
  text: string,
  values: readonly unknown[] = [],
) {
  return getPool().query<T>(text, [...values]);
}
