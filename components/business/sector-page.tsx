import { Building2, Factory, Leaf, Recycle, Sprout, Truck } from "lucide-react";

import { BusinessInquiryCta } from "@/components/business/business-inquiry-cta";
import { BusinessPageHero } from "@/components/business/business-page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import type { SectorPageContent } from "@/lib/content/sector-pages";

const icons = {
  water: Leaf,
  agro: Sprout,
  industry: Factory,
  "real-estate": Building2,
  transport: Truck,
  recycling: Recycle,
};
const accentText = {
  water: "text-water",
  agro: "text-agro",
  industry: "text-industry",
  "real-estate": "text-real-estate",
  transport: "text-transport",
  recycling: "text-recycling",
};
const accentBorder = {
  water: "border-water",
  agro: "border-agro",
  industry: "border-industry",
  "real-estate": "border-real-estate",
  transport: "border-transport",
  recycling: "border-recycling",
};

export function SectorPage({ content }: { content: SectorPageContent }) {
  const Icon = icons[content.accent];

  return (
    <>
      <BusinessPageHero hero={content.hero} currentPage={content.name} accent={content.accent} />
      <Section className="border-b border-border bg-surface">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className={`font-mono text-xs uppercase tracking-[0.18em] ${accentText[content.accent]}`}>
                Business profile
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                A clear path into {content.shortName.toLowerCase()}.
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xl leading-9 text-text-secondary">{content.description}</p>
              {content.companyName ? (
                <div className={`mt-8 flex items-center gap-4 border-l-2 pl-5 ${accentBorder[content.accent]}`}>
                  <Icon aria-hidden className={`size-6 ${accentText[content.accent]}`} />
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.15em] text-text-muted">
                      Represented company
                    </p>
                    <p className="mt-1 font-semibold">{content.companyName}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
      {content.products.length ? (
        <Section id="products" className="border-b border-border">
          <Container>
            <SectionHeading
              eyebrow="Product range"
              title="Explore available products."
              description="Browse the current product entries, then use the enquiry pathway for pricing, supply, and detailed specifications."
            />
            <div className="mt-12">
              <ProductGrid products={content.products} />
            </div>
          </Container>
        </Section>
      ) : null}
      <BusinessInquiryCta
        title={`Discuss ${content.name.toLowerCase()} with the group.`}
        description="Use the quote pathway to identify the product or business area you need and provide the details required for a focused response."
      />
    </>
  );
}
