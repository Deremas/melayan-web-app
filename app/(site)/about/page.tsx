import type { Metadata } from "next";

import { BusinessInquiryCta } from "@/components/business/business-inquiry-cta";
import { BusinessPageHero } from "@/components/business/business-page-hero";
import { CompanyArchitecture } from "@/components/business/company-architecture";
import { AboutIntroduction, MottoBand, OwnerMessage, PurposeAndValues } from "@/components/sections/about/about-sections";
import { LegalDocumentsSection } from "@/components/sections/home/legal-documents-section";
import { StatisticsBand } from "@/components/sections/home/statistics-band";
import { getAboutPageContent } from "@/lib/queries/public-pages";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";

const fallbackMetadata: Metadata = {
  title: "About Melayan Manufacturing Businesses in Ethiopia",
  description: "Learn about Melayan's vision, values, companies, and public corporate records.",
};
export function generateMetadata() { return getPageMetadata("/about", fallbackMetadata); }

export default async function AboutPage() {
  const content = await getAboutPageContent();
  return (
    <main className="flex-1">
      <BusinessPageHero hero={content.hero} currentPage="About" />
      <AboutIntroduction copy={content.whoWeAre} />
      <OwnerMessage message={content.ownerMessage} />
      <PurposeAndValues vision={content.vision} mission={content.mission} values={content.values} />
      <MottoBand motto={content.motto} />
      <CompanyArchitecture companies={content.companies} />
      <StatisticsBand statistics={content.statistics} />
      <div id="legal-records" className="scroll-mt-20"><LegalDocumentsSection documents={content.legalDocuments} /></div>
      <BusinessInquiryCta title="Build the next conversation with us." description="Explore the portfolio or contact the group about products, supply, development, distribution, and partnership opportunities." />
    </main>
  );
}
