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

/** News remains empty until approved articles are added to static content.
 *  Article routes live at app/(site)/news/[slug]. Static export requires at
 *  least one generated slug, so the route uses a noindexed placeholder until
 *  getPublishedNews() returns real posts.
 */
export async function getPublishedNews(): Promise<NewsPost[]> {
  return [];
}

export async function getPublishedNewsPost(
  slug: string,
): Promise<NewsPost | null> {
  void slug;
  return null;
}
