import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import { query } from "@/lib/db";
import { env } from "@/lib/env";

export type PublicNavigationItem = {
  label: string;
  href: string;
  external: boolean;
};

export type PublicBusinessNavigationItem = PublicNavigationItem & {
  accent: "water" | "agro" | "industry" | "real-estate" | "transport" | "recycling";
};

export type SiteChrome = {
  primary: PublicNavigationItem[];
  businesses: PublicBusinessNavigationItem[];
  footer: PublicNavigationItem[];
  opportunities: PublicNavigationItem[];
  companies: string[];
  socialLinks: PublicNavigationItem[];
};

type NavigationRow = QueryResultRow & {
  label: string;
  href: string;
  location: "HEADER" | "BUSINESSES_MENU" | "FOOTER" | "UTILITY";
  is_external: boolean;
  accent_key: PublicBusinessNavigationItem["accent"] | null;
};

const fallback: SiteChrome = {
  primary: [
    { label: "Home", href: "/", external: false },
    { label: "About", href: "/about", external: false },
    { label: "Products", href: "/products", external: false },
    { label: "Quality", href: "/quality", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
  businesses: [
    { label: "Water & Beverages", href: "/businesses/water-beverages", accent: "water", external: false },
    { label: "Nova Water", href: "/businesses/water-beverages/nova-water", accent: "water", external: false },
    { label: "Agro Processing", href: "/businesses/agro-processing", accent: "agro", external: false },
  ],
  footer: [
    { label: "About", href: "/about", external: false },
    { label: "Quality", href: "/quality", external: false },
  ],
  opportunities: [
    { label: "Get a Quote", href: "/get-a-quote", external: false },
    { label: "Become an Agent", href: "/become-an-agent", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
  companies: ["MELAYAN MANUFACTURING PLC", "MELEX PLC", "BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC"],
  socialLinks: [],
};

async function loadSiteChrome(): Promise<SiteChrome> {
  const [navigation, companies, socialLinks] = await Promise.all([
    query<NavigationRow>(
      `SELECT ni.label, ni.href, ni.location, ni.is_external, bu.accent_key
       FROM navigation_items ni
       LEFT JOIN business_units bu ON bu.id = ni.business_unit_id
       WHERE ni.is_enabled = true
         AND (ni.business_unit_id IS NULL OR (bu.is_active = true AND bu.publication_status = 'PUBLISHED'))
         AND (
           ni.href <> '/news'
           OR EXISTS (SELECT 1 FROM news_posts np WHERE np.status = 'PUBLISHED' AND (np.published_at IS NULL OR np.published_at <= now()))
         )
       ORDER BY ni.location, ni.sort_order, ni.label`,
    ),
    query<{ display_name: string }>(
      `SELECT display_name FROM companies WHERE is_active = true ORDER BY sort_order, display_name`,
    ),
    query<{ label: string; url: string }>(
      `SELECT COALESCE(label, platform) AS label, url
       FROM social_links WHERE is_enabled = true ORDER BY sort_order, platform`,
    ),
  ]);

  if (!navigation.rows.length) {
    return { ...fallback, companies: companies.rows.map((row) => row.display_name) };
  }

  const mapItems = (location: NavigationRow["location"]): PublicNavigationItem[] =>
    navigation.rows
      .filter((item) => item.location === location)
      .map((item) => ({ label: item.label, href: item.href, external: item.is_external }));

  return {
    primary: mapItems("HEADER"),
    businesses: navigation.rows
      .filter((item) => item.location === "BUSINESSES_MENU" && item.accent_key)
      .map((item) => ({
        label: item.label,
        href: item.href,
        external: item.is_external,
        accent: item.accent_key!,
      })),
    footer: mapItems("FOOTER"),
    opportunities: mapItems("UTILITY"),
    companies: companies.rows.map((row) => row.display_name),
    socialLinks: socialLinks.rows.map((item) => ({ label: item.label, href: item.url, external: true })),
  };
}

const getCachedSiteChrome = unstable_cache(loadSiteChrome, ["site-chrome-v2"], {
  revalidate: 300,
  tags: ["site-chrome", "public-content"],
});

export async function getSiteChrome(): Promise<SiteChrome> {
  if (!env.DATABASE_URL) return fallback;
  return getCachedSiteChrome();
}

export async function isPublicPage(routePath: string) {
  if (!env.DATABASE_URL) return false;
  const result = await query(
    `SELECT 1 FROM pages WHERE route_path = $1 AND status = 'PUBLISHED' AND no_index = false LIMIT 1`,
    [routePath],
  );
  return Boolean(result.rowCount);
}
