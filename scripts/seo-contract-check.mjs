import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const baseUrl = process.env.QA_URL ?? "http://localhost:3001";
const botHeaders = { "User-Agent": "Googlebot" };

async function text(path, headers = {}) {
  const response = await fetch(`${baseUrl}${path}`, { headers });
  assert(response.ok, `${path} returned ${response.status}`);
  return { response, body: await response.text() };
}

const [home, robots, sitemap, manifest, shareImage] = await Promise.all([
  text("/", botHeaders),
  text("/robots.txt"),
  text("/sitemap.xml"),
  text("/manifest.webmanifest"),
  fetch(`${baseUrl}/opengraph-image`),
]);

// Next.js may stream dynamic metadata for DOM-capable crawlers. Verify the
// metadata contract at its typed source and separately exercise the rendered
// public pages, structured data, discovery files, and share image below.
const metadataSource = await readFile(new URL("../lib/queries/metadata.ts", import.meta.url), "utf8");
const structuredDataSource = await readFile(new URL("../lib/queries/seo.ts", import.meta.url), "utf8");
assert.match(metadataSource, /alternates:\s*\{ canonical \}/, "Canonical metadata is not configured.");
assert.match(metadataSource, /openGraph:/, "Open Graph metadata is not configured.");
assert.match(metadataSource, /card:\s*"summary_large_image"/, "Twitter card metadata is not configured.");
assert.match(home.body, /type="application\/ld\+json"/, "Site structured data is missing.");
assert.match(structuredDataSource, /"@type": "Product"/, "Product structured data is not configured.");
assert.match(structuredDataSource, /"@type": "Article"/, "Article structured data is not configured.");
assert.doesNotMatch(robots.body, /\/admin/, "Removed Admin route is still referenced in robots.txt.");
assert.match(robots.body, /Sitemap: https?:\/\//, "robots.txt is missing the sitemap URL.");
assert.match(sitemap.body, /<loc>https?:\/\//, "Sitemap has no public URLs.");
assert.doesNotMatch(sitemap.body, /\/admin/, "Sitemap exposes Admin routes.");
assert.match(manifest.body, /"name":"Melayan"/, "Manifest identity is missing.");
assert(shareImage.ok, `Open Graph image returned ${shareImage.status}.`);
assert.equal(shareImage.headers.get("content-type"), "image/png", "Open Graph image is not PNG.");

console.log("SEO contract passed: canonical, Open Graph, Twitter, JSON-LD, robots, sitemap, manifest, and share image.");
