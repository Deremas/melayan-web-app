import "server-only";

import type { Metadata } from "next";

import { getProductDetail } from "@/lib/content/nova";
import { publicEnv } from "@/lib/env";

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
  const canonical = input.canonical
    ? absoluteUrl(input.canonical)
    : absoluteUrl(input.path);
  const image = absoluteUrl(input.image ?? defaultShareImage);
  const description = input.description ?? undefined;
  const robots = input.noIndex
    ? {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large" as const,
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      };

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
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: input.imageAlt ?? `${input.title} — ${siteName}`,
        },
      ],
      ...(input.type === "article" && input.publishedTime
        ? { publishedTime: input.publishedTime }
        : {}),
      ...(input.type === "article" && input.modifiedTime
        ? { modifiedTime: input.modifiedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description,
      images: [
        {
          url: image,
          alt: input.imageAlt ?? `${input.title} — ${siteName}`,
        },
      ],
    },
  };
}

export async function getPageMetadata(
  routePath: string,
  fallback: Metadata,
): Promise<Metadata> {
  const fallbackTitle =
    typeof fallback.title === "string" ? fallback.title : siteName;
  const fallbackDescription =
    typeof fallback.description === "string"
      ? fallback.description
      : undefined;
  return createPublicMetadata({
    title: fallbackTitle,
    description: fallbackDescription,
    path: routePath,
  });
}

export async function getProductMetadata(
  slug: string,
): Promise<Metadata | null> {
  const product = getProductDetail(slug);
  if (!product) return null;
  return createPublicMetadata({
    title: product.name,
    description: product.description,
    path: `/products/${slug}`,
    image: product.image,
    imageAlt: product.imageAlt ?? product.name,
  });
}

export function getNewsMetadata(input: {
  slug: string;
  title: string;
  excerpt?: string;
  seoTitle?: string;
  seoDescription?: string;
  image?: string;
  imageAlt?: string;
  publishedAt?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}) {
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
