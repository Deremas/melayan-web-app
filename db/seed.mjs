import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the database.");
}

const pool = new Pool({
  connectionString,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false,
});

const seedsDirectory = path.join(process.cwd(), "db", "seeds");
const client = await pool.connect();

try {
  const files = (await readdir(seedsDirectory))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  await client.query("BEGIN");
  try {
    for (const file of files) {
      const sql = await readFile(path.join(seedsDirectory, file), "utf8");
      await client.query(sql);
      console.log(`Seeded ${file}`);
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  }
} finally {
  client.release();
  await pool.end();
}
