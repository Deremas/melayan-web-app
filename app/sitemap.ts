import type { MetadataRoute } from "next";

import { query } from "@/lib/db";
import { env, publicEnv } from "@/lib/env";

type SitemapRow = { path: string; updated_at: Date | string; image: string | null };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  if (!env.DATABASE_URL) return [{ url: `${base}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 }];

  const result = await query<SitemapRow>(
    `SELECT p.route_path path,p.updated_at,COALESCE(og.path,hero_media.path) image
       FROM pages p
       LEFT JOIN media og ON og.id=p.open_graph_media_id
       LEFT JOIN LATERAL (
         SELECT COALESCE(dm.path,mm.path) path
           FROM hero_slides hs
           LEFT JOIN media dm ON dm.id=hs.desktop_media_id
           LEFT JOIN media mm ON mm.id=hs.mobile_media_id
          WHERE hs.page_id=p.id AND hs.status='PUBLISHED'
          ORDER BY hs.sort_order LIMIT 1
       ) hero_media ON true
      WHERE p.status='PUBLISHED' AND p.no_index=false
        AND (p.route_path<>'/news' OR EXISTS (SELECT 1 FROM news_posts np WHERE np.status='PUBLISHED' AND (np.published_at IS NULL OR np.published_at<=now())))
        AND p.route_path<>'/sustainability'
     UNION ALL
     SELECT '/products/'||p.slug path,p.updated_at,COALESCE(og.path,hero.path) image
       FROM products p
       JOIN business_units bu ON bu.id=p.business_unit_id
       LEFT JOIN product_categories pc ON pc.id=p.product_category_id
       LEFT JOIN media hero ON hero.id=p.hero_media_id
       LEFT JOIN media og ON og.id=p.open_graph_media_id
      WHERE p.status='PUBLISHED' AND p.no_index=false AND bu.is_active=true AND bu.publication_status='PUBLISHED'
        AND (p.product_category_id IS NULL OR pc.status='PUBLISHED')
     UNION ALL
     SELECT '/news/'||np.slug path,np.updated_at,m.path image FROM news_posts np
       LEFT JOIN media m ON m.id=np.featured_media_id
      WHERE np.status='PUBLISHED' AND np.no_index=false AND (np.published_at IS NULL OR np.published_at<=now())
     ORDER BY path`,
  );

  const unique = new Map<string, SitemapRow>();
  for (const row of result.rows) unique.set(row.path, row);
  return Array.from(unique.values()).map((row) => ({
    url: new URL(row.path, base).toString(),
    lastModified: new Date(row.updated_at),
    ...(row.image ? { images: [new URL(row.image, base).toString()] } : {}),
    changeFrequency: row.path === "/" ? "weekly" : row.path.startsWith("/news/") ? "monthly" : "monthly",
    priority: row.path === "/" ? 1 : row.path === "/businesses" || row.path === "/products" ? 0.9 : row.path.startsWith("/products/") ? 0.8 : 0.7,
  }));
}
