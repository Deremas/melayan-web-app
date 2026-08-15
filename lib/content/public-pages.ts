import type { HomepageBusiness, HomepageContent, HomepageStatistic } from "@/lib/content/homepage";

export type InteriorPageHero = HomepageContent["hero"];

export type CompanySummary = {
  legalName: string;
  displayName: string;
  slug: string;
  businesses: string[];
};

export type PublicLegalDocument = HomepageContent["legalDocuments"][number];

export type AboutPageContent = {
  hero: InteriorPageHero;
  whoWeAre: string;
  ownerMessage: string;
  vision: string;
  mission: string;
  values: string[];
  motto: string;
  companies: CompanySummary[];
  statistics: HomepageStatistic[];
  legalDocuments: PublicLegalDocument[];
};

export type BusinessesPageContent = {
  hero: InteriorPageHero;
  businesses: HomepageBusiness[];
  companies: CompanySummary[];
};
