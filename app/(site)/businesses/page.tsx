import type { Metadata } from "next";

import { BusinessInquiryCta } from "@/components/business/business-inquiry-cta";
import { BusinessPageHero } from "@/components/business/business-page-hero";
import { BusinessPortfolio } from "@/components/business/business-portfolio";
import { CompanyArchitecture } from "@/components/business/company-architecture";
import { getBusinessesPageContent } from "@/lib/queries/public-pages";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";

const fallbackMetadata: Metadata = {
  title: "Melayan Businesses in Ethiopia",
  description: "Explore Melayan businesses across manufacturing, agro-processing, development, logistics, and resource recovery.",
};
export function generateMetadata() { return getPageMetadata("/businesses", fallbackMetadata); }

export default async function BusinessesPage() {
  const content = await getBusinessesPageContent();
  return (
    <main className="flex-1">
      <BusinessPageHero hero={content.hero} currentPage="Businesses" />
      <BusinessPortfolio businesses={content.businesses} />
      <CompanyArchitecture companies={content.companies} />
      <BusinessInquiryCta />
    </main>
  );
}
