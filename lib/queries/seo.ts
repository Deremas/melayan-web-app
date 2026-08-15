import "server-only";

import { unstable_cache } from "next/cache";

import { query } from "@/lib/db";
import { env, publicEnv } from "@/lib/env";

type CompanySeoRow = {
  legal_name: string;
  display_name: string;
  slug: string;
  description: string | null;
  logo_url: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
};

async function loadSiteStructuredData() {
  const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  const companies = await query<CompanySeoRow>(
    `SELECT legal_name,display_name,slug,description,logo_url,address,phone,email,website
       FROM companies WHERE is_active=true ORDER BY sort_order,display_name`,
  );
  const organizations = companies.rows.map((company) => ({
    "@type": "Organization",
    "@id": `${origin}/#organization-${company.slug}`,
    name: company.display_name,
    legalName: company.legal_name,
    ...(company.description ? { description: company.description } : {}),
    ...(company.logo_url ? { logo: new URL(company.logo_url, origin).toString() } : {}),
    ...(company.website ? { url: company.website } : {}),
    ...(company.email ? { email: company.email } : {}),
    ...(company.phone ? { telephone: company.phone } : {}),
    ...(company.address
      ? {
          address: company.slug === "melayan-manufacturing-business"
            ? {
                "@type": "PostalAddress",
                addressLocality: "Sebeta",
                addressRegion: "Oromia",
                addressCountry: "ET",
                postOfficeBoxNumber: "4055",
              }
            : { "@type": "PostalAddress", streetAddress: company.address },
        }
      : {}),
  }));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: "Melayan",
        description: "Manufacturing, agro-processing, water and beverages, packaging, development, and distribution businesses in Ethiopia.",
        inLanguage: "en-ET",
      },
      ...organizations,
    ],
  };
}

const cachedSiteStructuredData = unstable_cache(loadSiteStructuredData, ["site-structured-data-v2"], { revalidate: 300, tags: ["public-content", "seo"] });

export async function getSiteStructuredData() {
  if (!env.DATABASE_URL) {
    const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
    return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${origin}/#website`, url: `${origin}/`, name: "Melayan", inLanguage: "en-ET" };
  }
  return cachedSiteStructuredData();
}

export function productStructuredData(product: { name: string; description: string; image?: string; business: string; category: string; slug: string; sizeText?: string; unit?: string }) {
  const origin = new URL(publicEnv.NEXT_PUBLIC_SITE_URL).origin;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${origin}/products/${product.slug}#product`,
    name: product.name,
    description: product.description,
    category: product.category,
    brand: { "@type": "Brand", name: product.slug.startsWith("nova-water-") ? "Nova Water" : product.business },
    ...(product.sizeText ? { additionalProperty: [{ "@type": "PropertyValue", name: "Size", value: `${product.sizeText}${product.unit ?? ""}` }] } : {}),
    url: `${origin}/products/${product.slug}`,
    ...(product.image ? { image: [new URL(product.image, origin).toString()] } : {}),
  };
}

export function articleStructuredData(post: { slug: string; title: string; excerpt?: string; image?: string; publishedAt?: string }) {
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
    ...(post.image ? { image: [new URL(post.image, origin).toString()] } : {}),
  };
}
