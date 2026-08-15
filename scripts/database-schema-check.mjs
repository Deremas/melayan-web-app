import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const migrationsDirectory = path.join(root, "db", "migrations");
const seedsDirectory = path.join(root, "db", "seeds");

const migrationFiles = (await readdir(migrationsDirectory))
  .filter((file) => file.endsWith(".sql"))
  .sort();
const seedFiles = (await readdir(seedsDirectory))
  .filter((file) => file.endsWith(".sql"))
  .sort();

assert(migrationFiles.length >= 7, "Expected the Nova Water content migration.");
assert(seedFiles.length >= 5, "Expected the Phase 7 business-area seed.");

const migrations = (
  await Promise.all(
    migrationFiles.map((file) => readFile(path.join(migrationsDirectory, file), "utf8")),
  )
).join("\n");
const seeds = (
  await Promise.all(seedFiles.map((file) => readFile(path.join(seedsDirectory, file), "utf8")))
).join("\n");

const expectedTables = [
  "admin_users",
  "admin_sessions",
  "admin_roles",
  "admin_permissions",
  "admin_role_permissions",
  "companies",
  "business_units",
  "product_categories",
  "products",
  "product_media",
  "pages",
  "page_sections",
  "hero_slides",
  "statistics",
  "legal_documents",
  "certifications",
  "process_steps",
  "quality_features",
  "media",
  "galleries",
  "gallery_items",
  "coverage_areas",
  "testimonials",
  "news_categories",
  "news_posts",
  "leads",
  "quote_requests",
  "agent_applications",
  "contact_messages",
  "notification_deliveries",
  "lead_notes",
  "navigation_items",
  "social_links",
  "site_settings",
  "audit_logs",
  "marketing_claims",
];

for (const table of expectedTables) {
  assert(
    new RegExp(`CREATE\\s+TABLE\\s+${table}\\s*\\(`, "i").test(migrations),
    `Missing required table: ${table}`,
  );
}

assert.match(migrations, /featured_media_id\s+uuid\s+REFERENCES\s+media/i);
assert.match(migrations, /is_homepage_featured\s+boolean/i);
assert.match(migrations, /ALTER\s+TABLE\s+products[\s\S]*open_graph_media_id/i);
assert.match(migrations, /ALTER\s+TABLE\s+news_posts[\s\S]*no_index/i);

for (const file of migrationFiles) {
  const sql = await readFile(path.join(migrationsDirectory, file), "utf8");
  assert(sql.trimEnd().endsWith(";"), `${file} must end with a semicolon.`);
}

assert.match(seeds, /ON\s+CONFLICT/gi, "Seeds must contain idempotency guards.");
for (const claim of [
  "Largest manufacturer of jar water in Ethiopia",
  "First to introduce 5L, 7L and 10L packaging sizes to Ethiopia",
]) {
  const escapedClaim = claim.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  assert.match(
    seeds,
    new RegExp(`${escapedClaim}[\\s\\S]{0,300}'PENDING_APPROVAL',\\s*false`, "i"),
    `Comparative claim must remain pending and non-public: ${claim}`,
  );
}
assert.doesNotMatch(seeds, /25,000\s*(?:jars|bottles|per day|\/day)/i);
assert.doesNotMatch(seeds, /INSERT\s+INTO\s+admin_users/i, "Do not seed default administrator credentials.");

console.log(
  `Database schema contract passed: ${expectedTables.length} tables, ${migrationFiles.length} migrations, ${seedFiles.length} seed files.`,
);
