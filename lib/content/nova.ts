import { media, novaJarBySize } from "@/lib/content/media";
import type { HomepageStatistic } from "@/lib/content/homepage";
import { homepageContent } from "@/lib/content/homepage";
import type { InteriorPageHero, PublicLegalDocument } from "@/lib/content/public-pages";

export type ProductSummary = {
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  business: string;
  businessSlug: string;
  description: string;
  sizeText?: string;
  unit?: string;
  image?: string;
  imageAlt?: string;
};

export type ProductDetail = ProductSummary & {
  packagingDetails?: string;
  features: string[];
  suitableUses: string[];
  gallery: { image: string; imageAlt: string }[];
  related: ProductSummary[];
};

export type QualityFeature = {
  title: string;
  description: string;
  icon: string;
  sourceNote: string;
};

export type PublicProcessStep = {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
};

export type PublicCertification = {
  title: string;
  issuer?: string;
  reference?: string;
  issueDate?: string;
  expiryDate?: string;
  description?: string;
  fileUrl?: string;
};

export type NovaPageContent = {
  hero: InteriorPageHero;
  introduction: string;
  statistics: HomepageStatistic[];
  qualityFeatures: QualityFeature[];
  processSteps: PublicProcessStep[];
  certifications: PublicCertification[];
  products: ProductSummary[];
  gallery: { image: string; imageAlt: string; caption: string }[];
  legalDocuments: PublicLegalDocument[];
};

export type ProductsPageContent = {
  hero: InteriorPageHero;
  products: ProductSummary[];
};

export type QualityPageContent = {
  hero: InteriorPageHero;
  features: QualityFeature[];
  processSteps: PublicProcessStep[];
  certifications: PublicCertification[];
  legalDocuments: PublicLegalDocument[];
};

export const novaProducts: ProductSummary[] = ["10", "15", "20"].map((size) => ({
  name: `Nova Water ${size}L`,
  slug: `nova-water-${size}l`,
  category: "Water",
  categorySlug: "water",
  business: "Water & Beverages",
  businessSlug: "water-beverages",
  description: `Nova Water ${size}L reusable container format. Further product details remain subject to approved entry.`,
  sizeText: size,
  unit: "L",
  image: novaJarBySize[size],
  imageAlt: `Nova Water ${size}L reusable jar`,
}));

export const agroProducts: ProductSummary[] = [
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
  image: media.agroProcessing,
  imageAlt: "Agro-processing products represented by Melex PLC",
}));

export const qualityFeatures: QualityFeature[] = [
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

const qualityLegalDocuments: PublicLegalDocument[] =
  homepageContent.legalDocuments.slice(0, 2);

const novaContextGallery = [
  {
    image: media.jarFillingCapping,
    imageAlt: "Nova Water jars on the filling and capping line",
  },
  {
    image: media.jarInHome,
    imageAlt: "Nova Water jar in a home setting",
  },
  {
    image: media.jarInOffice,
    imageAlt: "Nova Water jar in an office setting",
  },
  {
    image: media.jarPouring,
    imageAlt: "Clear water poured from a Nova Water jar",
  },
] as const;

export const productsPageContent: ProductsPageContent = {
  hero: {
    eyebrow: "Product portfolio",
    title: "Products across essential categories.",
    description:
      "Browse the currently represented water and agro-processing product families.",
    primaryAction: {
      label: "View Nova Water",
      href: "/businesses/water-beverages/nova-water",
    },
    secondaryAction: { label: "Contact the group", href: "/contact" },
    image: media.novaJars,
    imageAlt: "Nova Water jar family across reusable formats",
  },
  products: [...novaProducts, ...agroProducts],
};

export const novaPageContent: NovaPageContent = {
  hero: {
    eyebrow: "Nova Water",
    title: "Clear choices for everyday water needs.",
    description:
      "Explore the currently represented 10L, 15L, and 20L Nova Water formats and pathways for supply, distribution, and partnership.",
    primaryAction: {
      label: "Explore products",
      href: "/products?business=water-beverages",
    },
    secondaryAction: { label: "Request a quote", href: "/get-a-quote" },
    image: media.novaJars,
    imageAlt: "Nova Water reusable jars arranged as a product family",
  },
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
  qualityFeatures,
  processSteps: [],
  certifications: [],
  products: novaProducts,
  gallery: [
    {
      image: media.jarFillingCapping,
      imageAlt: "Nova Water filling and capping line",
      caption: "Filling and capping",
    },
    {
      image: media.novaQcTest,
      imageAlt: "Water quality testing laboratory",
      caption: "Quality testing",
    },
    {
      image: media.jarDispatch,
      imageAlt: "Nova Water jars prepared for dispatch",
      caption: "Dispatch readiness",
    },
    {
      image: media.jarsInWarehouse,
      imageAlt: "Finished Nova Water jars stored in the warehouse",
      caption: "Finished goods",
    },
  ],
  legalDocuments: qualityLegalDocuments,
};

export const qualityPageContent: QualityPageContent = {
  hero: {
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
    image: media.novaQcTest,
    imageAlt:
      "Water quality testing station with meters, clear samples, and laboratory glassware",
  },
  features: qualityFeatures,
  processSteps: [],
  certifications: [],
  legalDocuments: qualityLegalDocuments,
};

export function getProductDetail(slug: string): ProductDetail | null {
  const all = productsPageContent.products;
  const product = all.find((entry) => entry.slug === slug);
  if (!product) return null;

  const gallery =
    product.businessSlug === "water-beverages" && product.image && product.imageAlt
      ? [
          { image: product.image, imageAlt: product.imageAlt },
          ...novaContextGallery.filter((item) => item.image !== product.image),
        ]
      : product.image && product.imageAlt
        ? [{ image: product.image, imageAlt: product.imageAlt }]
        : [];

  return {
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
    gallery,
    related: all
      .filter(
        (entry) =>
          entry.businessSlug === product.businessSlug && entry.slug !== slug,
      )
      .slice(0, 3),
  };
}
