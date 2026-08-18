import Image from "next/image";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CtaLink } from "@/components/ui/cta-link";
import { media } from "@/lib/content/media";

export function NovaFeature() {
  return (
    <Section className="border-b border-border bg-water text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/62">Nova Water</p>
            <h2 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-balance sm:text-6xl">Water for homes, offices, and everyday life.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/74">Explore Nova Water in 10L, 15L, and 20L formats for homes, workplaces, and distribution needs.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/businesses/water-beverages" className="bg-white text-water hover:bg-white/90">Discover Nova Water</CtaLink>
              <CtaLink href="/contact" variant="outline" className="border-white/45 text-white hover:border-white hover:bg-white/10 hover:text-white">Make an inquiry</CtaLink>
            </div>
          </div>
          <div className="relative min-h-[27rem] overflow-hidden border border-white/25 sm:min-h-[35rem] lg:col-span-7">
            <Image src={media.jarInHome} alt="Nova Water jar in a home setting with a glass of water" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" decoding="async" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
