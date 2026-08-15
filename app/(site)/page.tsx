import type { Metadata } from "next";
import Link from "next/link";

import { BusinessExplorer } from "@/components/sections/home/business-explorer";
import { FeaturedProducts } from "@/components/sections/home/featured-products";
import { GroupIntroduction } from "@/components/sections/home/group-introduction";
import { HomeHero } from "@/components/sections/home/home-hero";
import { LegalDocumentsSection } from "@/components/sections/home/legal-documents-section";
import { NovaFeature } from "@/components/sections/home/nova-feature";
import { PartnershipCta } from "@/components/sections/home/partnership-cta";
import { QualityFeature } from "@/components/sections/home/quality-feature";
import { StatisticsBand } from "@/components/sections/home/statistics-band";
import { getHomepageContent } from "@/lib/queries/homepage";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";

const fallbackMetadata: Metadata = {
  title: "Manufacturing, Agro Processing & Nova Water Ethiopia",
  description:
    "Explore Melayan businesses, products, capabilities, and partnership opportunities.",
};
export function generateMetadata() { return getPageMetadata("/", fallbackMetadata); }

export default async function HomePage() {
  const content = await getHomepageContent();

  if (!content) {
    return (
      <main className="flex flex-1 items-center bg-surface-muted px-5 py-20 sm:px-8">
        <section className="mx-auto w-full max-w-3xl border-l-2 border-brand bg-surface px-6 py-10 sm:px-10">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-brand">
            Melayan businesses
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Explore the group.
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-text-secondary">
            The main overview is temporarily unavailable. You can still explore our
            businesses or contact the appropriate team.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/businesses" className="inline-flex min-h-11 items-center bg-brand px-5 text-sm font-semibold text-white">
              Explore businesses
            </Link>
            <Link href="/contact" className="inline-flex min-h-11 items-center border border-border-strong px-5 text-sm font-semibold hover:border-brand">
              Contact us
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1">
      <HomeHero hero={content.hero} />
      <BusinessExplorer businesses={content.businesses} />
      <GroupIntroduction introduction={content.introduction} />
      <StatisticsBand statistics={content.statistics} />
      <FeaturedProducts products={content.products} />
      <QualityFeature />
      <NovaFeature />
      <LegalDocumentsSection documents={content.legalDocuments} />
      <PartnershipCta />
    </main>
  );
}
