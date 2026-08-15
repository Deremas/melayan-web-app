import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import type { SectorPageContent } from "@/lib/content/sector-pages";
import type { InteriorPageHero } from "@/lib/content/public-pages";
import { query } from "@/lib/db";
import { env } from "@/lib/env";
import { getProductsPageContent } from "@/lib/queries/nova";
import { sectorPageContentSchema } from "@/lib/validation/sector-pages";

type SectorRow = QueryResultRow & {
  name: string; short_name: string; slug: string; description: string;
  accent_key: SectorPageContent["accent"]; company_name: string | null;
  eyebrow: string; hero_title: string; hero_description: string;
  primary_cta_label: string; primary_cta_href: string;
  secondary_cta_label: string; secondary_cta_href: string;
  image: string; image_alt: string;
};

const agroFallback: SectorPageContent = {
  name: "Agro Processing", shortName: "Agro", slug: "agro-processing", accent: "agro",
  companyName: "Melex PLC", description: "Edible oils and soybean meal from Melex PLC.",
  hero: {
    eyebrow: "Melex PLC / Agro Processing", title: "Essential products for everyday markets.",
    description: "Explore edible oils and soybean meal from Melex PLC.",
    primaryAction: { label: "Explore products", href: "/products?category=agro" }, secondaryAction: { label: "Request a quote", href: "/get-a-quote" },
    image: "/images/homepage/agro-processing.webp", imageAlt: "Sunflower field under a clear sky",
  },
  products: [
    { name: "Sunflower Oil", slug: "sunflower-oil", category: "Edible Oils", categorySlug: "edible-oils", business: "Agro Processing", businessSlug: "agro-processing", description: "Explore Sunflower Oil and enquire about specifications, pricing, and supply." },
    { name: "Soybean Oil", slug: "soybean-oil", category: "Edible Oils", categorySlug: "edible-oils", business: "Agro Processing", businessSlug: "agro-processing", description: "Explore Soybean Oil and enquire about specifications, pricing, and supply." },
    { name: "Soybean Meal", slug: "soybean-meal", category: "Soybean Meal", categorySlug: "soybean-meal", business: "Agro Processing", businessSlug: "agro-processing", description: "Explore Soybean Meal and enquire about specifications, pricing, and supply." },
  ],
};

function mapHero(row: SectorRow): InteriorPageHero {
  return {
    eyebrow: row.eyebrow, title: row.hero_title, description: row.hero_description,
    primaryAction: { label: row.primary_cta_label, href: row.primary_cta_href },
    secondaryAction: { label: row.secondary_cta_label, href: row.secondary_cta_href },
    image: row.image, imageAlt: row.image_alt,
  };
}

async function loadSector(slug: string): Promise<SectorPageContent | null> {
  const result = await query<SectorRow>(
    `SELECT bu.name, COALESCE(bu.short_name, bu.name) short_name, bu.slug, bu.description,
            bu.accent_key, c.display_name company_name,
            hs.eyebrow, hs.title hero_title, hs.description hero_description,
            hs.primary_cta_label, hs.primary_cta_href, hs.secondary_cta_label, hs.secondary_cta_href,
            m.path image, m.alt_text image_alt
     FROM business_units bu
     JOIN pages p ON p.route_path = '/businesses/' || bu.slug AND p.status = 'PUBLISHED'
     JOIN hero_slides hs ON hs.page_id = p.id AND hs.status = 'PUBLISHED'
     JOIN media m ON m.id = hs.desktop_media_id
     LEFT JOIN companies c ON c.id = bu.company_id
     WHERE bu.slug = $1 AND bu.is_active = true AND bu.publication_status = 'PUBLISHED'
     ORDER BY hs.sort_order LIMIT 1`,
    [slug],
  );
  const row = result.rows[0];
  if (!row) return null;
  const products = (await getProductsPageContent()).products.filter((product) => product.businessSlug === slug);
  return sectorPageContentSchema.parse({
    name: row.name, shortName: row.short_name, slug: row.slug, description: row.description,
    accent: row.accent_key, ...(row.company_name ? { companyName: row.company_name } : {}), hero: mapHero(row), products,
  });
}

const cachedSector = unstable_cache(loadSector, ["sector-page-v3"], { revalidate: 300, tags: ["business-pages", "public-content"] });

export async function getSectorPageContent(slug: string): Promise<SectorPageContent | null> {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production") throw new Error("DATABASE_URL is required to render business profiles.");
    return slug === "agro-processing" ? sectorPageContentSchema.parse(agroFallback) : null;
  }
  return cachedSector(slug);
}
