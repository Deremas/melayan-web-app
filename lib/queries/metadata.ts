import "server-only";

import { unstable_cache } from "next/cache";
import type { Metadata } from "next";

import { query } from "@/lib/db";
import { env, publicEnv } from "@/lib/env";

const siteName = "Melayan";
const defaultShareImage = "/opengraph-image";

type SeoInput = {
  title: string;
  description?: string | null;
  path: string;
  canonical?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

function absoluteUrl(pathOrUrl: string) {
  return new URL(pathOrUrl, publicEnv.NEXT_PUBLIC_SITE_URL).toString();
}

export function createPublicMetadata(input: SeoInput): Metadata {
  const canonical = input.canonical ? absoluteUrl(input.canonical) : absoluteUrl(input.path);
  const image = absoluteUrl(input.image ?? defaultShareImage);
  const description = input.description ?? undefined;
  const robots = input.noIndex
    ? { index: false, follow: false, googleBot: { index: false, follow: false } }
    : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" as const, "max-snippet": -1, "max-video-preview": -1 } };

  return {
    title: input.title,
    description,
    alternates: { canonical },
    robots,
    openGraph: {
      type: input.type ?? "website",
      siteName,
      locale: "en_ET",
      title: input.title,
      description,
      url: canonical,
      images: [{ url: image, width: 1200, height: 630, alt: input.imageAlt ?? `${input.title} — ${siteName}` }],
      ...(input.type === "article" && input.publishedTime ? { publishedTime: input.publishedTime } : {}),
      ...(input.type === "article" && input.modifiedTime ? { modifiedTime: input.modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description,
      images: [{ url: image, alt: input.imageAlt ?? `${input.title} — ${siteName}` }],
    },
  };
}

type PageMetadataRow = {
  title: string;
  seo_title: string | null;
  seo_description: string | null;
  canonical_url: string | null;
  no_index: boolean;
  image: string | null;
  image_alt: string | null;
};

async function loadPageMetadata(routePath: string) {
  const result = await query<PageMetadataRow>(
    `SELECT p.title,p.seo_title,p.seo_description,p.canonical_url,p.no_index,m.path image,m.alt_text image_alt
       FROM pages p LEFT JOIN media m ON m.id=p.open_graph_media_id
      WHERE p.route_path=$1 AND p.status='PUBLISHED' LIMIT 1`,
    [routePath],
  );
  return result.rows[0] ?? null;
}

const cachedPageMetadata = unstable_cache(loadPageMetadata, ["page-metadata"], { revalidate: 300, tags: ["public-content", "seo"] });

export async function getPageMetadata(routePath: string, fallback: Metadata): Promise<Metadata> {
  const fallbackTitle = typeof fallback.title === "string" ? fallback.title : siteName;
  const fallbackDescription = typeof fallback.description === "string" ? fallback.description : undefined;
  if (!env.DATABASE_URL) return createPublicMetadata({ title: fallbackTitle, description: fallbackDescription, path: routePath });
  const row = await cachedPageMetadata(routePath);
  if (!row) return createPublicMetadata({ title: fallbackTitle, description: fallbackDescription, path: routePath, noIndex: true });
  return createPublicMetadata({
    title: row.seo_title ?? row.title,
    description: row.seo_description ?? fallbackDescription,
    path: routePath,
    canonical: row.canonical_url,
    image: row.image,
    imageAlt: row.image_alt,
    noIndex: row.no_index,
  });
}

type ProductMetadataRow = {
  name: string;
  seo_title: string | null;
  seo_description: string | null;
  short_description: string | null;
  image: string | null;
  image_alt: string | null;
  canonical_url: string | null;
  no_index: boolean;
};

export async function getProductMetadata(slug: string): Promise<Metadata | null> {
  if (!env.DATABASE_URL) return null;
  const result = await query<ProductMetadataRow>(
    `SELECT p.name,p.seo_title,p.seo_description,p.short_description,p.canonical_url,p.no_index,
            COALESCE(og.path,hero.path) image,COALESCE(og.alt_text,hero.alt_text) image_alt
       FROM products p
       JOIN business_units bu ON bu.id=p.business_unit_id
       JOIN product_categories pc ON pc.id=p.product_category_id
       LEFT JOIN media hero ON hero.id=p.hero_media_id
       LEFT JOIN media og ON og.id=p.open_graph_media_id
      WHERE p.slug=$1 AND p.status='PUBLISHED' AND bu.is_active=true AND bu.publication_status='PUBLISHED' AND pc.status='PUBLISHED' LIMIT 1`,
    [slug],
  );
  const row = result.rows[0];
  if (!row) return null;
  return createPublicMetadata({
    title: row.seo_title ?? row.name,
    description: row.seo_description ?? row.short_description,
    path: `/products/${slug}`,
    canonical: row.canonical_url,
    image: row.image,
    imageAlt: row.image_alt ?? row.name,
    noIndex: row.no_index,
  });
}

export function getNewsMetadata(input: { slug: string; title: string; excerpt?: string; seoTitle?: string; seoDescription?: string; image?: string; imageAlt?: string; publishedAt?: string; canonicalUrl?: string; noIndex?: boolean }) {
  return createPublicMetadata({
    title: input.seoTitle ?? input.title,
    description: input.seoDescription ?? input.excerpt,
    path: `/news/${input.slug}`,
    canonical: input.canonicalUrl,
    image: input.image,
    imageAlt: input.imageAlt ?? input.title,
    type: "article",
    publishedTime: input.publishedAt,
    noIndex: input.noIndex,
  });
}
