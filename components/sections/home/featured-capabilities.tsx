import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Boxes, Factory, Truck } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { media } from "@/lib/content/media";

const capabilities = [
  { index: "01", title: "Manufacturing breadth", description: "A clear gateway into water, beverages, edible oils, and soybean meal product lines.", href: "/businesses", icon: Factory },
  { index: "02", title: "Packaging pathways", description: "Connect with the group about packaging requirements, products, and commercial enquiries.", href: "/contact", icon: Boxes },
  { index: "03", title: "Distribution connections", description: "Start a conversation about transportation, distribution, and supply coordination.", href: "/contact", icon: Truck },
] as const;

export function FeaturedCapabilities() {
  return (
    <Section className="border-b border-border bg-background">
      <Container>
        <SectionHeading eyebrow="Connected capabilities" title="From production to market." description="Production, packaging, distribution, and commercial support connect across the group." />
        <div className="mt-10 grid overflow-hidden border border-border bg-border lg:grid-cols-[1.15fr_1fr]">
          <div className="relative min-h-[23rem] overflow-hidden bg-brand lg:min-h-[38rem]">
            <Image src={media.jarDispatch} alt="Nova Water jars prepared for dispatch" fill sizes="(max-width: 1024px) 100vw, 54vw" className="object-cover" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          </div>
          <div className="grid gap-px bg-border">
            {capabilities.map((capability) => {
              const Icon = capability.icon;
              return (
                <Link className="group grid min-h-[13rem] grid-cols-[auto_1fr_auto] gap-5 bg-surface p-6 transition-colors hover:bg-surface-muted sm:p-8" href={capability.href} key={capability.title}>
                  <Icon aria-hidden="true" className="mt-1 size-5 text-brand" strokeWidth={1.6} />
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-text-muted">{capability.index}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">{capability.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-text-secondary">{capability.description}</p>
                  </div>
                  <ArrowUpRight aria-hidden="true" className="size-5 text-brand transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
