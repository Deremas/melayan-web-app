import "server-only";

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

/** News remains empty until approved articles are added to static content. */
export async function getPublishedNews(): Promise<NewsPost[]> {
  return [];
}

export async function getPublishedNewsPost(
  slug: string,
): Promise<NewsPost | null> {
  void slug;
  return null;
}
