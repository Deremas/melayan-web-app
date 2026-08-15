import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import { homepageFallbackContent } from "@/lib/content/homepage";
import type {
  AboutPageContent,
  BusinessesPageContent,
  CompanySummary,
  InteriorPageHero,
} from "@/lib/content/public-pages";
import { query } from "@/lib/db";
import { env } from "@/lib/env";
import {
  aboutPageContentSchema,
  businessesPageContentSchema,
} from "@/lib/validation/public-pages";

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
  company_id: string | null;
  name: string;
  short_name: string;
  slug: string;
  description: string;
  accent_key: BusinessesPageContent["businesses"][number]["accent"];
  publication_status: string;
  image: string | null;
  image_alt: string | null;
};
type CompanyRow = QueryResultRow & {
  id: string;
  legal_name: string;
  display_name: string;
  slug: string;
};
type SettingRow = QueryResultRow & { setting_key: string; value: unknown };
type StatisticRow = QueryResultRow & {
  label: string;
  value_text: string;
  note: string;
};
type LegalRow = QueryResultRow & {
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

function cleanImageAlt(value: string) {
  const cleaned = value.replace(/^Conceptual\s+/i, "");
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

async function getHero(routePath: string): Promise<InteriorPageHero> {
  const result = await query<HeroRow>(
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
     ORDER BY hs.sort_order LIMIT 1`,
    [routePath, "PUBLISHED"],
  );
  const hero = result.rows[0];
  if (!hero)
    throw new Error(`No published hero is configured for ${routePath}.`);
  return {
    eyebrow: hero.eyebrow,
    title: hero.title,
    description: hero.description,
    primaryAction: {
      label: hero.primary_cta_label,
      href: hero.primary_cta_href,
    },
    secondaryAction: {
      label: hero.secondary_cta_label,
      href: hero.secondary_cta_href,
    },
    image: hero.image,
    imageAlt: cleanImageAlt(hero.image_alt),
  };
}

async function getBusinesses() {
  return query<BusinessRow>(
    `SELECT bu.company_id, bu.name, COALESCE(bu.short_name, bu.name) AS short_name,
            bu.slug, bu.description, bu.accent_key, bu.publication_status,
            media.path AS image, media.alt_text AS image_alt
     FROM business_units bu
     LEFT JOIN media ON media.id = bu.featured_media_id
     WHERE bu.is_homepage_featured = $1 AND bu.is_active = $1 AND bu.publication_status = 'PUBLISHED'
     ORDER BY bu.sort_order`,
    [true],
  );
}

async function getCompanies(
  businesses: BusinessRow[],
): Promise<CompanySummary[]> {
  const result = await query<CompanyRow>(
    `SELECT id, legal_name, display_name, slug
     FROM companies WHERE is_active = $1 ORDER BY sort_order`,
    [true],
  );
  return result.rows.map((company) => ({
    legalName: company.legal_name,
    displayName: company.display_name,
    slug: company.slug,
    businesses: businesses
      .filter((business) => business.company_id === company.id)
      .map((business) => business.name),
  }));
}

function mapBusinesses(
  rows: BusinessRow[],
): BusinessesPageContent["businesses"] {
  return rows.map((business) => ({
    name: business.name,
    shortName: business.short_name,
    description: business.description,
    href: `/businesses/${business.slug}`,
    accent: business.accent_key,
    ...(business.image ? { image: business.image } : {}),
    ...(business.image_alt ? { imageAlt: cleanImageAlt(business.image_alt) } : {}),
  }));
}

const aboutFallback: AboutPageContent = {
  hero: {
    eyebrow: "About the organization",
    title: "One vision. Multiple businesses.",
    description:
      "Manufacturing, agro-processing, development, and distribution businesses working toward one shared vision.",
    primaryAction: { label: "Explore our businesses", href: "/businesses" },
    secondaryAction: {
      label: "View legal records",
      href: "/about#legal-records",
    },
    image: "/images/homepage/melayan-manufacturing-hero.webp",
    imageAlt:
      "Industrial production machinery arranged across an empty factory floor",
  },
  whoWeAre: homepageFallbackContent.introduction.body,
  ownerMessage:
    "Welcome to our company. We believe that every great achievement begins with a bold vision and a humble first step. Our guiding motto is “Dream Big, Start Small.” It reminds us that success is built through determination, continuous improvement, and a commitment to excellence. Thank you for visiting us—we look forward to building a better future together.",
  vision: homepageFallbackContent.introduction.vision,
  mission:
    "To create value through high-quality products, responsible business practices, and continuous innovation while contributing to the growth of our customers, employees, and communities.",
  values: [
    "Integrity",
    "Quality",
    "Innovation",
    "Customer Commitment",
    "Teamwork",
    "Sustainability",
  ],
  motto: homepageFallbackContent.introduction.motto,
  companies: [
    {
      legalName: "MELAYAN MANUFACTURING PLC",
      displayName: "Melayan Manufacturing PLC",
      slug: "melayan-manufacturing",
      businesses: ["Water & Beverages"],
    },
    {
      legalName: "MELEX PLC",
      displayName: "Melex PLC",
      slug: "melex",
      businesses: ["Agro Processing"],
    },
    {
      legalName: "BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC",
      displayName: "Bonanza Construction, Industry & Transport PLC",
      slug: "bonanza-construction-industry-transport",
      businesses: ["Packaging", "Real Estate", "Transportation & Distribution"],
    },
  ],
  statistics: homepageFallbackContent.statistics,
  legalDocuments: homepageFallbackContent.legalDocuments,
};

const businessesFallback: BusinessesPageContent = {
  hero: {
    eyebrow: "Our business portfolio",
    title: "Choose the business that matters to you.",
    description:
      "One connected corporate experience with a direct path into each product, capability, project, or partnership area.",
    primaryAction: {
      label: "Browse the portfolio",
      href: "/businesses#portfolio",
    },
    secondaryAction: { label: "Contact the group", href: "/contact" },
    image: "/images/homepage/logistics-development.webp",
    imageAlt:
      "Organized warehouse distribution yard and industrial development",
  },
  businesses: homepageFallbackContent.businesses,
  companies: aboutFallback.companies,
};

async function loadAboutPage(): Promise<AboutPageContent> {
  const [
    hero,
    businessesResult,
    settingsResult,
    statisticsResult,
    legalResult,
  ] = await Promise.all([
    getHero("/about"),
    getBusinesses(),
    query<SettingRow>(
      `SELECT setting_key, value FROM site_settings
       WHERE setting_key = ANY($1::text[]) AND is_public = $2`,
      [
        [
          "about.who_we_are",
          "about.owner_message",
          "group.vision",
          "group.mission",
          "group.values",
          "group.motto",
        ],
        true,
      ],
    ),
    query<StatisticRow>(
      `SELECT label, value_text, COALESCE(note, source_type) AS note
       FROM statistics WHERE status = $1 ORDER BY sort_order`,
      ["PUBLISHED"],
    ),
    query<LegalRow>(
      `SELECT ld.document_type, ld.title, ld.issuer, ld.document_number, ld.registration_number,
              ld.issue_date_text, ld.first_issue_date_text, ld.description,
              COALESCE(file_media.path, ld.file_url) AS file_url,
              COALESCE(thumbnail_media.path, ld.thumbnail_url) AS thumbnail_url
       FROM legal_documents ld
       LEFT JOIN media file_media ON file_media.id = ld.media_id
       LEFT JOIN media thumbnail_media ON thumbnail_media.id = ld.thumbnail_media_id
       WHERE ld.status = $1 AND ld.is_public = $2 ORDER BY ld.sort_order`,
      ["PUBLISHED", true],
    ),
  ]);
  const settings = new Map(
    settingsResult.rows.map((row) => [row.setting_key, row.value]),
  );
  const required = (key: string) => {
    const value = settings.get(key);
    if (typeof value !== "string" || !value.trim())
      throw new Error(`Missing public setting: ${key}.`);
    return value;
  };
  const values = settings.get("group.values");
  if (
    !Array.isArray(values) ||
    !values.every((value) => typeof value === "string")
  )
    throw new Error("Missing public group values.");
  const companies = await getCompanies(businessesResult.rows);
  return aboutPageContentSchema.parse({
    hero,
    whoWeAre: required("about.who_we_are"),
    ownerMessage: required("about.owner_message"),
    vision: required("group.vision"),
    mission: required("group.mission"),
    values,
    motto: required("group.motto"),
    companies,
    statistics: statisticsResult.rows.map((row) => ({
      value: row.value_text,
      label: row.label,
      note: row.note,
    })),
    legalDocuments: legalResult.rows.map((document) => {
      const type =
        document.document_type === "BUSINESS_LICENSE"
          ? "Business license"
          : document.document_type === "COMMERCIAL_REGISTRATION"
            ? "Commercial registration"
            : document.document_type === "INVESTMENT_LICENSE"
              ? "Investment license"
              : document.document_type.toLowerCase().replaceAll("_", " ");
      const reference = document.document_number ?? document.registration_number ?? undefined;
      const dateLabel =
        document.document_type === "BUSINESS_LICENSE"
          ? "First license date"
          : document.document_type === "COMMERCIAL_REGISTRATION"
            ? "First registration date"
            : document.issue_date_text
              ? "Issue date"
              : "Status";
      const date =
        document.first_issue_date_text ??
        document.issue_date_text ??
        "Public record";
      return {
        type,
        title: document.title,
        ...(document.issuer ? { issuer: document.issuer } : {}),
        ...(reference ? { reference } : {}),
        dateLabel,
        date,
        ...(document.description ? { description: document.description } : {}),
        ...(document.file_url ? { fileUrl: document.file_url } : {}),
        ...(document.thumbnail_url ? { thumbnailUrl: document.thumbnail_url } : {}),
      };
      }),
  });
}

async function loadBusinessesPage(): Promise<BusinessesPageContent> {
  const [hero, businessesResult] = await Promise.all([
    getHero("/businesses"),
    getBusinesses(),
  ]);
  return businessesPageContentSchema.parse({
    hero,
    businesses: mapBusinesses(businessesResult.rows),
    companies: await getCompanies(businessesResult.rows),
  });
}

const cachedAboutPage = unstable_cache(loadAboutPage, ["about-page-v4"], {
  revalidate: 300,
  tags: ["about-page", "public-content"],
});
const cachedBusinessesPage = unstable_cache(
  loadBusinessesPage,
  ["businesses-page-v2"],
  { revalidate: 300, tags: ["businesses-page", "public-content"] },
);

export async function getAboutPageContent() {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production")
      throw new Error("DATABASE_URL is required to render the About page.");
    return aboutPageContentSchema.parse(aboutFallback);
  }
  return cachedAboutPage();
}

export async function getBusinessesPageContent() {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production")
      throw new Error(
        "DATABASE_URL is required to render the Businesses page.",
      );
    return businessesPageContentSchema.parse(businessesFallback);
  }
  return cachedBusinessesPage();
}
