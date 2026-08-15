import "server-only";

import { unstable_cache } from "next/cache";
import type { QueryResultRow } from "pg";

import type {
  NovaPageContent,
  ProductDetail,
  ProductSummary,
  ProductsPageContent,
  QualityFeature,
  QualityPageContent,
} from "@/lib/content/nova";
import type {
  InteriorPageHero,
  PublicLegalDocument,
} from "@/lib/content/public-pages";
import { query } from "@/lib/db";
import { env } from "@/lib/env";
import {
  novaPageContentSchema,
  productDetailSchema,
  productsPageContentSchema,
  qualityPageContentSchema,
} from "@/lib/validation/nova";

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
type ProductRow = QueryResultRow & {
  name: string;
  slug: string;
  category: string;
  category_slug: string;
  business: string;
  business_slug: string;
  description: string | null;
  size_text: string | null;
  unit: string | null;
  packaging_details: string | null;
  features: unknown;
  suitable_uses: unknown;
  image: string | null;
  image_alt: string | null;
};
type FeatureRow = QueryResultRow & {
  title: string;
  description: string;
  icon_key: string;
  source_note: string;
};
type LegalRow = QueryResultRow & {
  document_type: string;
  title: string;
  issuer: string | null;
  document_number: string | null;
  registration_number: string | null;
  issue_date_text: string | null;
  first_issue_date_text: string | null;
};

const novaProducts: ProductSummary[] = ["10", "15", "20"].map((size) => ({
  name: `Nova Water ${size}L`,
  slug: `nova-water-${size}l`,
  category: "Water",
  categorySlug: "water",
  business: "Water & Beverages",
  businessSlug: "water-beverages",
  description: `Nova Water ${size}L reusable container format. Further product details remain subject to approved entry.`,
  sizeText: size,
  unit: "L",
  image: "/images/homepage/nova-product-family.png",
  imageAlt:
    "Conceptual unbranded clear water containers representing reusable formats",
}));
const agroProducts: ProductSummary[] = [
  ["Sunflower Oil", "sunflower-oil", "Edible Oils", "edible-oils"],
  ["Soybean Oil", "soybean-oil", "Edible Oils", "edible-oils"],
  ["Soybean Meal", "soybean-meal", "Soybean Meal", "soybean-meal"],
].map(([name, slug, category, categorySlug]) => ({
  name,
  slug,
  category,
  categorySlug,
  business: "Agro Processing",
  businessSlug: "agro-processing",
  description:
    "A currently represented product entry. Specifications remain pending approved publication.",
}));

const novaHero: InteriorPageHero = {
  eyebrow: "Nova Water",
  title: "Clear choices for everyday water needs.",
  description:
    "Explore the currently represented 10L, 15L, and 20L Nova Water formats and pathways for supply, distribution, and partnership.",
  primaryAction: {
    label: "Explore products",
    href: "/products?business=water-beverages",
  },
  secondaryAction: { label: "Request a quote", href: "/get-a-quote" },
  image: "/images/homepage/nova-water.png",
  imageAlt: "Conceptual water packaging environment representing Nova Water",
};
const productsHero: InteriorPageHero = {
  eyebrow: "Product portfolio",
  title: "Products across essential categories.",
  description:
    "Browse the currently represented water and agro-processing product families.",
  primaryAction: {
    label: "View Nova Water",
    href: "/businesses/water-beverages/nova-water",
  },
  secondaryAction: { label: "Contact the group", href: "/contact" },
  image: "/images/homepage/nova-product-family.png",
  imageAlt:
    "Conceptual unbranded clear water containers representing reusable formats",
};
const qualityHero: InteriorPageHero = {
  eyebrow: "Quality commitment",
  title: "Verified information builds trust.",
  description:
    "Quality, manufacturing, and compliance content is published only when it has been supplied and approved.",
  primaryAction: {
    label: "Explore Nova Water",
    href: "/businesses/water-beverages/nova-water",
  },
  secondaryAction: {
    label: "View legal records",
    href: "/about#legal-records",
  },
  image: "/images/homepage/nova-quality-lab.png",
  imageAlt:
    "Conceptual quality laboratory scene with a technician inspecting a sealed water container",
};
const fallbackFeatures: QualityFeature[] = [
  {
    title: "High-tech purification",
    description:
      "Detailed treatment stages remain unpublished until the exact process sequence is confirmed.",
    icon: "waves",
    sourceNote: "Management-supplied differentiator",
  },
  {
    title: "Packed at the source",
    description:
      "Presented as supplied company information; the exact public water-source description remains pending.",
    icon: "package-check",
    sourceNote: "Management-supplied differentiator",
  },
  {
    title: "Own packaging manufacturing",
    description:
      "A management-supplied capability represented without publishing an unconfirmed production process.",
    icon: "factory",
    sourceNote: "Management-supplied differentiator",
  },
  {
    title: "No flavor, preservatives, or additives",
    description:
      "A concise product point supplied for the current Nova Water experience.",
    icon: "droplets",
    sourceNote: "Management-supplied product point",
  },
  {
    title: "Fair pricing",
    description:
      "A management-supplied positioning point without publishing comparative pricing claims.",
    icon: "badge",
    sourceNote: "Management-supplied differentiator",
  },
];
const fallbackLegal: PublicLegalDocument[] = [
  {
    type: "Business license",
    title: "Drinking Water & Non-Alcoholic Beverage Manufacturing",
    reference: "ORO/SEBETA/04/187790/9070541/2011",
    dateLabel: "First license date",
    date: "8/9/2008",
  },
  {
    type: "Commercial registration",
    title: "MELAYAN MANUFACTURING PLC",
    reference: "MT/AA/2/0020610/2005",
    dateLabel: "First registration date",
    date: "23/4/2005",
  },
];

function mapProduct(row: ProductRow): ProductSummary {
  return {
    name: row.name,
    slug: row.slug,
    category: row.category,
    categorySlug: row.category_slug,
    business: row.business,
    businessSlug: row.business_slug,
    description:
      row.description ??
      "A currently represented product entry. Further details remain pending approved publication.",
    ...(row.size_text ? { sizeText: row.size_text } : {}),
    ...(row.unit ? { unit: row.unit } : {}),
    ...(row.image ? { image: row.image } : {}),
    ...(row.image_alt ? { imageAlt: row.image_alt } : {}),
  };
}
async function getHero(path: string): Promise<InteriorPageHero> {
  const result = await query<HeroRow>(
    `SELECT hs.eyebrow, hs.title, hs.description, hs.primary_cta_label, hs.primary_cta_href, hs.secondary_cta_label, hs.secondary_cta_href, m.path image, m.alt_text image_alt FROM hero_slides hs JOIN pages p ON p.id=hs.page_id JOIN media m ON m.id=hs.desktop_media_id WHERE p.route_path=$1 AND p.status='PUBLISHED' AND hs.status='PUBLISHED' ORDER BY hs.sort_order LIMIT 1`,
    [path],
  );
  const h = result.rows[0];
  if (!h) throw new Error(`No published hero for ${path}`);
  return {
    eyebrow: h.eyebrow,
    title: h.title,
    description: h.description,
    primaryAction: { label: h.primary_cta_label, href: h.primary_cta_href },
    secondaryAction: {
      label: h.secondary_cta_label,
      href: h.secondary_cta_href,
    },
    image: h.image,
    imageAlt: h.image_alt,
  };
}
async function loadProducts(): Promise<ProductSummary[]> {
  const result = await query<ProductRow>(
    `SELECT p.name,p.slug,pc.name category,pc.slug category_slug,bu.name business,bu.slug business_slug,p.short_description description,p.size_text,p.unit,p.packaging_details,p.features,p.suitable_uses,m.path image,m.alt_text image_alt FROM products p JOIN business_units bu ON bu.id=p.business_unit_id JOIN product_categories pc ON pc.id=p.product_category_id LEFT JOIN media m ON m.id=p.hero_media_id WHERE p.status='PUBLISHED' ORDER BY bu.sort_order,p.sort_order`,
  );
  return result.rows.map(mapProduct);
}
async function loadFeatures(): Promise<QualityFeature[]> {
  const result = await query<FeatureRow>(
    `SELECT title,description,icon_key,source_note FROM quality_features WHERE status='PUBLISHED' AND is_public=true ORDER BY sort_order`,
  );
  return result.rows.map((r) => ({
    title: r.title,
    description: r.description,
    icon: r.icon_key,
    sourceNote: r.source_note,
  }));
}
async function loadLegal(): Promise<PublicLegalDocument[]> {
  const result = await query<LegalRow>(
    `SELECT document_type,title,issuer,document_number,registration_number,issue_date_text,first_issue_date_text FROM legal_documents WHERE status='PUBLISHED' AND is_public=true ORDER BY sort_order`,
  );
  return result.rows.map((d) => ({
    type: d.document_type.toLowerCase().replaceAll("_", " "),
    title: d.title,
    reference:
      d.document_number ?? d.registration_number ?? "Verified entry pending",
    dateLabel: d.first_issue_date_text ? "First record date" : "Issuer",
    date:
      d.first_issue_date_text ??
      d.issue_date_text ??
      d.issuer ??
      "Verified entry pending",
  }));
}
async function loadProductsPage(): Promise<ProductsPageContent> {
  return productsPageContentSchema.parse({
    hero: await getHero("/products"),
    products: await loadProducts(),
  });
}
async function loadNovaPage(): Promise<NovaPageContent> {
  const [hero, products, features, legal, business, stats, gallery] =
    await Promise.all([
      getHero("/businesses/water-beverages/nova-water"),
      loadProducts(),
      loadFeatures(),
      loadLegal(),
      query<{ description: string }>(
        `SELECT description FROM business_units WHERE slug=$1 AND is_active=true`,
        ["water-beverages"],
      ),
      query<{ label: string; value_text: string; note: string }>(
        `SELECT label,value_text,COALESCE(note,source_type) note FROM statistics WHERE status='PUBLISHED' ORDER BY sort_order`,
      ),
      query<{ image: string; image_alt: string; caption: string }>(
        `SELECT m.path image,m.alt_text image_alt,gi.caption FROM gallery_items gi JOIN galleries g ON g.id=gi.gallery_id JOIN media m ON m.id=gi.media_id WHERE g.slug=$1 AND g.status='PUBLISHED' ORDER BY gi.sort_order`,
        ["nova-water-concept-gallery"],
      ),
    ]);
  return novaPageContentSchema.parse({
    hero,
    introduction:
      business.rows[0]?.description ??
      "Nova Water is represented within the Water & Beverages business.",
    statistics: stats.rows.map((s) => ({
      value: s.value_text,
      label: s.label,
      note: s.note,
    })),
    qualityFeatures: features,
    products: products.filter((p) => p.businessSlug === "water-beverages"),
    gallery: gallery.rows.map((g) => ({
      image: g.image,
      imageAlt: g.image_alt,
      caption: g.caption,
    })),
    legalDocuments: legal,
  });
}
async function loadQualityPage(): Promise<QualityPageContent> {
  return qualityPageContentSchema.parse({
    hero: await getHero("/quality"),
    features: await loadFeatures(),
    legalDocuments: await loadLegal(),
  });
}

const cachedProducts = unstable_cache(loadProductsPage, ["products-page"], {
  revalidate: 300,
  tags: ["products", "public-content"],
});
const cachedNova = unstable_cache(loadNovaPage, ["nova-page"], {
  revalidate: 300,
  tags: ["nova", "public-content"],
});
const cachedQuality = unstable_cache(loadQualityPage, ["quality-page"], {
  revalidate: 300,
  tags: ["quality", "public-content"],
});
export async function getProductsPageContent() {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production")
      throw new Error("DATABASE_URL is required to render products.");
    return productsPageContentSchema.parse({
      hero: productsHero,
      products: [...novaProducts, ...agroProducts],
    });
  }
  return cachedProducts();
}
export async function getNovaPageContent() {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production")
      throw new Error("DATABASE_URL is required to render Nova Water.");
    return novaPageContentSchema.parse({
      hero: novaHero,
      introduction:
        "Nova Water is the current water brand represented within MELAYAN MANUFACTURING PLC.",
      statistics: [
        {
          value: "20,000",
          label: "Jars per day",
          note: "Management-supplied capacity",
        },
        {
          value: "500,000",
          label: "Bottles per day",
          note: "Management-supplied capacity",
        },
      ],
      qualityFeatures: fallbackFeatures,
      products: novaProducts,
      gallery: [
        {
          image: "/images/homepage/nova-water.png",
          imageAlt: "Conceptual water packaging environment",
          caption: "Conceptual water packaging environment",
        },
        {
          image: "/images/homepage/nova-quality-lab.png",
          imageAlt: "Conceptual quality laboratory",
          caption: "Conceptual quality laboratory",
        },
        {
          image: "/images/homepage/nova-distribution.png",
          imageAlt: "Conceptual organized water distribution fleet",
          caption: "Conceptual distribution fleet",
        },
      ],
      legalDocuments: fallbackLegal,
    });
  }
  return cachedNova();
}
export async function getQualityPageContent() {
  if (!env.DATABASE_URL) {
    if (env.NODE_ENV === "production")
      throw new Error("DATABASE_URL is required to render quality.");
    return qualityPageContentSchema.parse({
      hero: qualityHero,
      features: fallbackFeatures,
      legalDocuments: fallbackLegal,
    });
  }
  return cachedQuality();
}
export async function getProductBySlug(
  slug: string,
): Promise<ProductDetail | null> {
  const all = (await getProductsPageContent()).products;
  const product = all.find((p) => p.slug === slug);
  if (!product) return null;
  if (!env.DATABASE_URL)
    return productDetailSchema.parse({
      ...product,
      packagingDetails:
        product.businessSlug === "water-beverages"
          ? "Reusable water container format. Further packaging details pending approved entry."
          : undefined,
      features:
        product.businessSlug === "water-beverages"
          ? ["No flavor", "No preservatives", "No additives"]
          : [],
      suitableUses:
        product.businessSlug === "water-beverages"
          ? ["Homes", "Offices", "Workplaces"]
          : [],
      gallery:
        product.image && product.imageAlt
          ? [{ image: product.image, imageAlt: product.imageAlt }]
          : [],
      related: all
        .filter(
          (p) => p.businessSlug === product.businessSlug && p.slug !== slug,
        )
        .slice(0, 3),
    });
  const result = await query<ProductRow>(
    `SELECT p.name,p.slug,pc.name category,pc.slug category_slug,bu.name business,bu.slug business_slug,p.short_description description,p.size_text,p.unit,p.packaging_details,p.features,p.suitable_uses,m.path image,m.alt_text image_alt FROM products p JOIN business_units bu ON bu.id=p.business_unit_id JOIN product_categories pc ON pc.id=p.product_category_id LEFT JOIN media m ON m.id=p.hero_media_id WHERE p.slug=$1 AND p.status='PUBLISHED'`,
    [slug],
  );
  const row = result.rows[0];
  if (!row) return null;
  return productDetailSchema.parse({
    ...mapProduct(row),
    packagingDetails: row.packaging_details ?? undefined,
    features: Array.isArray(row.features) ? row.features : [],
    suitableUses: Array.isArray(row.suitable_uses) ? row.suitable_uses : [],
    gallery:
      row.image && row.image_alt
        ? [{ image: row.image, imageAlt: row.image_alt }]
        : [],
    related: all
      .filter((p) => p.businessSlug === row.business_slug && p.slug !== slug)
      .slice(0, 3),
  });
}
