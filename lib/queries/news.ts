import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import { query } from "@/lib/db";
import { env } from "@/lib/env";

export type NewsPost = {
  title: string;
  slug: string;
  excerpt?: string;
  body: unknown;
  category?: string;
  publishedAt?: string;
  image?: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
};

type NewsRow = QueryResultRow & {
  title: string;
  slug: string;
  excerpt: string | null;
  body: unknown;
  category: string | null;
  published_at: Date | string | null;
  image: string | null;
  image_alt: string | null;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  no_index: boolean;
};

const newsSql = `SELECT np.title, np.slug, np.excerpt, np.body,
                        nc.name AS category, np.published_at,
                        COALESCE(og_media.path,media.path) AS image,
                        COALESCE(og_media.alt_text,media.alt_text) AS image_alt,
                        np.seo_title, np.seo_description, np.canonical_url, np.no_index
                 FROM news_posts np
                 LEFT JOIN news_categories nc ON nc.id = np.category_id
                 LEFT JOIN media ON media.id = np.featured_media_id
                 LEFT JOIN media og_media ON og_media.id = np.open_graph_media_id
                 WHERE np.status = 'PUBLISHED'
                   AND (np.published_at IS NULL OR np.published_at <= now())`;

function mapPost(row: NewsRow): NewsPost {
  return {
    title: row.title,
    slug: row.slug,
    body: row.body,
    ...(row.excerpt ? { excerpt: row.excerpt } : {}),
    ...(row.category ? { category: row.category } : {}),
    ...(row.published_at ? { publishedAt: new Date(row.published_at).toISOString() } : {}),
    ...(row.image ? { image: row.image } : {}),
    ...(row.image_alt ? { imageAlt: row.image_alt } : {}),
    ...(row.seo_title ? { seoTitle: row.seo_title } : {}),
    ...(row.seo_description ? { seoDescription: row.seo_description } : {}),
    ...(row.canonical_url ? { canonicalUrl: row.canonical_url } : {}),
    ...(row.no_index ? { noIndex: true } : {}),
  };
}

async function loadNews() {
  const result = await query<NewsRow>(`${newsSql} ORDER BY COALESCE(np.published_at, np.created_at) DESC`);
  return result.rows.map(mapPost);
}

async function loadNewsPost(slug: string) {
  const result = await query<NewsRow>(`${newsSql} AND np.slug = $1 LIMIT 1`, [slug]);
  return result.rows[0] ? mapPost(result.rows[0]) : null;
}

const getCachedNews = unstable_cache(loadNews, ["published-news"], { revalidate: 300, tags: ["news", "public-content"] });

export async function getPublishedNews() {
  if (!env.DATABASE_URL) return [];
  return getCachedNews();
}

export async function getPublishedNewsPost(slug: string) {
  if (!env.DATABASE_URL) return null;
  return loadNewsPost(slug);
}
