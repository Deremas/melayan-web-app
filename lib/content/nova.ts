import type { HomepageStatistic } from "@/lib/content/homepage";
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
