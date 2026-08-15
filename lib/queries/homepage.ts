import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import { homepageFallbackContent, type HomepageContent } from "@/lib/content/homepage";
import { query } from "@/lib/db";
import { env } from "@/lib/env";
import { homepageContentSchema } from "@/lib/validation/homepage";

type HeroRow = QueryResultRow & {
  eyebrow: string;
  title: string;
  description: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  image: string;
  image_alt: string;
};

type BusinessRow = QueryResultRow & {
  name: string;
  short_name: string;
  slug: string;
  description: string;
  accent_key: HomepageContent["businesses"][number]["accent"];
  publication_status: string;
  image: string | null;
  image_alt: string | null;
};

type StatisticRow = QueryResultRow & {
  label: string;
  value_text: string;
  note: string;
};

type ProductRow = QueryResultRow & {
  name: string;
  slug: string;
  category: string;
  business_slug: string;
};

type LegalDocumentRow = QueryResultRow & {
  document_type: string;
  title: string;
  issuer: string | null;
  document_number: string | null;
  registration_number: string | null;
  issue_date_text: string | null;
  first_issue_date_text: string | null;
  description: string | null;
  file_url: string | null;
  thumbnail_url: string | null;
};

type SettingRow = QueryResultRow & {
  setting_key: string;
  value: unknown;
};

function cleanImageAlt(value: string) {
  const cleaned = value.replace(/^Conceptual\s+/i, "");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function documentTypeLabel(type: string) {
  const labels: Record<string, string> = {
    BUSINESS_LICENSE: "Business license",
    COMMERCIAL_REGISTRATION: "Commercial registration",
    INVESTMENT_LICENSE: "Investment license",
  };
  return labels[type] ?? type.toLowerCase().replaceAll("_", " ");
}

function legalDate(document: LegalDocumentRow) {
  if (document.document_type === "BUSINESS_LICENSE" && document.first_issue_date_text) {
    return { label: "First license date", value: document.first_issue_date_text };
  }
  if (document.document_type === "COMMERCIAL_REGISTRATION" && document.first_issue_date_text) {
    return { label: "First registration date", value: document.first_issue_date_text };
  }
  if (document.issue_date_text) return { label: "Issue date", value: document.issue_date_text };
  return { label: "Status", value: "Public record" };
}

async function loadHomepageFromDatabase(): Promise<HomepageContent | null> {
  const [heroResult, businessesResult, statisticsResult, productsResult, legalResult, settingsResult] =
    await Promise.all([
      query<HeroRow>(
        `SELECT hs.eyebrow, hs.title, hs.description,
                hs.primary_cta_label, hs.primary_cta_href,
                hs.secondary_cta_label, hs.secondary_cta_href,
                COALESCE(desktop_media.path, mobile_media.path) AS image,
                COALESCE(desktop_media.alt_text, mobile_media.alt_text) AS image_alt
         FROM hero_slides hs
         JOIN pages p ON p.id = hs.page_id
         LEFT JOIN media desktop_media ON desktop_media.id = hs.desktop_media_id
         LEFT JOIN media mobile_media ON mobile_media.id = hs.mobile_media_id
         WHERE p.route_path = $1 AND p.status = $2 AND hs.status = $2
           AND (hs.starts_at IS NULL OR hs.starts_at <= now())
           AND (hs.ends_at IS NULL OR hs.ends_at > now())
         ORDER BY hs.sort_order
         LIMIT 1`,
        ["/", "PUBLISHED"],
      ),
      query<BusinessRow>(
        `SELECT bu.name, COALESCE(bu.short_name, bu.name) AS short_name,
                bu.slug, bu.description, bu.accent_key, bu.publication_status,
                media.path AS image, media.alt_text AS image_alt
         FROM business_units bu
         LEFT JOIN media ON media.id = bu.featured_media_id
         WHERE bu.is_homepage_featured = $1 AND bu.is_active = $1 AND bu.publication_status = 'PUBLISHED'
         ORDER BY bu.sort_order`,
        [true],
      ),
      query<StatisticRow>(
        `SELECT label, value_text, COALESCE(note, source_type) AS note
         FROM statistics
         WHERE status = $1
         ORDER BY sort_order`,
        ["PUBLISHED"],
      ),
      query<ProductRow>(
        `SELECT products.name, products.slug,
                business_units.name AS category,
                business_units.slug AS business_slug
         FROM products
         JOIN business_units ON business_units.id = products.business_unit_id
         LEFT JOIN product_categories ON product_categories.id = products.product_category_id
         WHERE products.status = $1 AND products.is_featured = $2
           AND business_units.is_active = true AND business_units.publication_status = 'PUBLISHED'
           AND (product_categories.id IS NULL OR product_categories.status = 'PUBLISHED')
         ORDER BY business_units.sort_order, products.sort_order`,
        ["PUBLISHED", true],
      ),
      query<LegalDocumentRow>(
        `SELECT ld.document_type, ld.title, ld.issuer, ld.document_number,
                ld.registration_number, ld.issue_date_text, ld.first_issue_date_text,
                ld.description, COALESCE(file_media.path, ld.file_url) AS file_url,
                COALESCE(thumbnail_media.path, ld.thumbnail_url) AS thumbnail_url
         FROM legal_documents ld
         LEFT JOIN media file_media ON file_media.id = ld.media_id
         LEFT JOIN media thumbnail_media ON thumbnail_media.id = ld.thumbnail_media_id
         WHERE ld.status = $1 AND ld.is_public = $2 AND ld.is_featured = $2
         ORDER BY ld.sort_order`,
        ["PUBLISHED", true],
      ),
      query<SettingRow>(
        `SELECT setting_key, value
         FROM site_settings
         WHERE setting_key = ANY($1::text[]) AND is_public = $2`,
        [[
          "homepage.introduction.eyebrow",
          "homepage.introduction.title",
          "homepage.introduction.body",
          "group.vision",
          "group.motto",
        ], true],
      ),
    ]);

  const hero = heroResult.rows[0];
  if (!hero) return null;

  const settings = new Map(settingsResult.rows.map((setting) => [setting.setting_key, setting.value]));
  const requiredSetting = (key: string) => {
    const value = settings.get(key);
    if (typeof value !== "string" || !value.trim()) {
      return null;
    }
    return value;
  };

  const introductionEyebrow = requiredSetting("homepage.introduction.eyebrow");
  const introductionTitle = requiredSetting("homepage.introduction.title");
  const introductionBody = requiredSetting("homepage.introduction.body");
  const vision = requiredSetting("group.vision");
  const motto = requiredSetting("group.motto");
  if (!introductionEyebrow || !introductionTitle || !introductionBody || !vision || !motto) {
    return null;
  }

  return homepageContentSchema.parse({
    hero: {
      eyebrow: hero.eyebrow,
      title: hero.title,
      description: hero.description,
      primaryAction: { label: hero.primary_cta_label, href: hero.primary_cta_href },
      secondaryAction: { label: hero.secondary_cta_label, href: hero.secondary_cta_href },
      image: hero.image,
      imageAlt: cleanImageAlt(hero.image_alt),
    },
    businesses: businessesResult.rows.map((business) => ({
      name: business.name,
      shortName: business.short_name,
      description: business.description,
      href: `/businesses/${business.slug}`,
      accent: business.accent_key,
      ...(business.image ? { image: business.image } : {}),
      ...(business.image_alt ? { imageAlt: cleanImageAlt(business.image_alt) } : {}),
    })),
    introduction: {
      eyebrow: introductionEyebrow,
      title: introductionTitle,
      body: introductionBody,
      vision,
      motto,
    },
    statistics: statisticsResult.rows.map((statistic) => ({
      value: statistic.value_text,
      label: statistic.label,
      note: statistic.note,
    })),
    products: productsResult.rows.map((product) => ({
      name: product.name,
      category: product.category,
      href:
        product.business_slug === "water-beverages"
          ? `/products/${product.slug}`
          : `/businesses/${product.business_slug}`,
    })),
    legalDocuments: legalResult.rows.map((document) => {
      const date = legalDate(document);
      return {
        type: documentTypeLabel(document.document_type),
        title: document.title,
        ...(document.issuer ? { issuer: document.issuer } : {}),
        ...(document.document_number || document.registration_number ? { reference: document.document_number ?? document.registration_number! } : {}),
        dateLabel: date.label,
        date: date.value,
        ...(document.description ? { description: document.description } : {}),
        ...(document.file_url ? { fileUrl: document.file_url } : {}),
        ...(document.thumbnail_url ? { thumbnailUrl: document.thumbnail_url } : {}),
      };
      }),
  });
}

const getCachedHomepageContent = unstable_cache(loadHomepageFromDatabase, ["homepage-content-v6"], {
  revalidate: 300,
  tags: ["homepage-content", "public-content"],
});

export async function getHomepageContent(): Promise<HomepageContent | null> {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production") {
      throw new Error("DATABASE_URL is required to render the production homepage.");
    }
    return homepageContentSchema.parse(homepageFallbackContent);
  }

  return getCachedHomepageContent();
}
