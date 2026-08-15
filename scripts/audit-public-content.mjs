import pg from "pg";

const { Pool } = pg;
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required.");
}

const pool = new Pool({
  connectionString,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false,
});

const checks = {
  pages: `SELECT route_path, status, no_index FROM pages ORDER BY route_path`,
  businesses: `SELECT slug, publication_status, is_active, is_homepage_featured FROM business_units ORDER BY sort_order`,
  products: `SELECT p.slug, p.status, bu.slug AS business_slug, pc.status AS category_status
             FROM products p
             JOIN business_units bu ON bu.id = p.business_unit_id
             LEFT JOIN product_categories pc ON pc.id = p.product_category_id
             ORDER BY bu.sort_order, p.sort_order`,
  legalDocuments: `SELECT document_type, title, status, is_public, file_url, media_id FROM legal_documents ORDER BY sort_order`,
  certifications: `SELECT title, status, is_public FROM certifications ORDER BY sort_order`,
  processSteps: `SELECT title, status, is_public FROM process_steps ORDER BY sort_order`,
  galleries: `SELECT g.slug, g.status, count(gi.id)::int AS item_count
              FROM galleries g LEFT JOIN gallery_items gi ON gi.gallery_id = g.id
              GROUP BY g.id ORDER BY g.slug`,
  news: `SELECT slug, status, published_at FROM news_posts ORDER BY created_at DESC`,
  navigation: `SELECT label, href, location, is_enabled, business_unit_id FROM navigation_items ORDER BY location, sort_order`,
  socialLinks: `SELECT platform, url, is_enabled FROM social_links ORDER BY sort_order`,
  publicSettings: `SELECT setting_key, value FROM site_settings WHERE is_public = true ORDER BY setting_key`,
  leadPersistence: `SELECT
    (SELECT count(*)::int FROM leads) AS leads,
    (SELECT count(*)::int FROM contact_messages) AS contact_messages,
    (SELECT count(*)::int FROM quote_requests) AS quote_requests,
    (SELECT count(*)::int FROM agent_applications) AS agent_applications,
    (SELECT count(*)::int FROM notification_deliveries) AS notification_deliveries`,
};

try {
  for (const [label, sql] of Object.entries(checks)) {
    const result = await pool.query(sql);
    console.log(`\n## ${label} (${result.rowCount})`);
    console.table(result.rows);
  }
} finally {
  await pool.end();
}
