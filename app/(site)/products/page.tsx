import type { Metadata } from "next";
import { Suspense } from "react";

import { BusinessPageHero } from "@/components/business/business-page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductsCatalog } from "@/components/products/products-catalog";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getProductsPageContent } from "@/lib/queries/nova";

const fallbackMetadata: Metadata = {
  title: "Nova Water & Agro Processing Products",
  description:
    "Browse Nova Water and agro-processing products from Melayan businesses in Ethiopia.",
};
export function generateMetadata() {
  return getPageMetadata("/products", fallbackMetadata);
}

export default async function ProductsPage() {
  const content = await getProductsPageContent();

  return (
    <main className="flex-1">
      <BusinessPageHero hero={content.hero} currentPage="Products" />
      <Section>
        <Container>
          <Suspense>
            <ProductsCatalog products={content.products} />
          </Suspense>
        </Container>
      </Section>
    </main>
  );
}
