import "server-only";

import { aboutPageContent } from "@/lib/content/public-pages";
import { publicEnv } from "@/lib/env";

export async function getSiteStructuredData() {
  const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  const organizations = aboutPageContent.companies.map((company) => ({
    "@type": "Organization",
    "@id": `${origin}/#organization-${company.slug}`,
    name: company.displayName,
    legalName: company.legalName,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: "Melayan",
        description:
          "Manufacturing, agro-processing, water and beverages, packaging, development, and distribution businesses in Ethiopia.",
        inLanguage: "en-ET",
      },
      ...organizations,
    ],
  };
}

export function productStructuredData(product: {
  name: string;
  description: string;
  image?: string;
  business: string;
  category: string;
  slug: string;
  sizeText?: string;
  unit?: string;
}) {
  const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${origin}/products/${product.slug}#product`,
    name: product.name,
    description: product.description,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.slug.startsWith("nova-water-")
        ? "Nova Water"
        : product.business,
    },
    ...(product.sizeText
      ? {
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Size",
              value: `${product.sizeText}${product.unit ?? ""}`,
            },
          ],
        }
      : {}),
    url: `${origin}/products/${product.slug}`,
    ...(product.image
      ? { image: [new URL(product.image, origin).toString()] }
      : {}),
  };
}

export function articleStructuredData(post: {
  slug: string;
  title: string;
  excerpt?: string;
  image?: string;
  publishedAt?: string;
}) {
  const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${origin}/news/${post.slug}#article`,
    headline: post.title,
    mainEntityOfPage: `${origin}/news/${post.slug}`,
    publisher: { "@type": "Organization", name: "Melayan", url: `${origin}/` },
    ...(post.excerpt ? { description: post.excerpt } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(post.image
      ? { image: [new URL(post.image, origin).toString()] }
      : {}),
  };
}
