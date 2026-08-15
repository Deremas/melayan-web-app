import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { HomepageContent } from "@/lib/content/homepage";

export function FeaturedProducts({ products }: { products: HomepageContent["products"] }) {
  return (
    <Section className="border-b border-border bg-surface">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading eyebrow="Featured products" title="A portfolio built for everyday needs." description="Explore water and agro-processing products across the group." />
          <div className="border-t border-border">
            {products.map((product, index) => (
              <Link className="group grid min-h-24 grid-cols-[2rem_1fr_auto] items-center gap-4 border-b border-border py-4" href={product.href} key={product.name}>
                <span className="font-mono text-[0.62rem] text-text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-lg font-semibold tracking-tight sm:text-xl">{product.name}</span>
                  <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-text-muted">{product.category}</span>
                </span>
                <span className="grid size-10 place-items-center border border-border text-brand transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
            {products.length === 0 ? (
              <p className="border-b border-border py-8 text-text-secondary">No featured products are available yet.</p>
            ) : null}
          </div>
        </div>
      </Container>
    </Section>
  );
}
