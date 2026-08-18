import Image from "next/image";
import { CheckCircle2, Gauge, ScanSearch } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CtaLink } from "@/components/ui/cta-link";
import { media } from "@/lib/content/media";

const principles = [
  { title: "Clear product information", description: "Straightforward product and process information without unsupported claims.", icon: ScanSearch },
  { title: "Documented standards", description: "Quality records and public documents presented in the right context.", icon: Gauge },
  { title: "Direct accountability", description: "Clear routes to the appropriate team for product and business enquiries.", icon: CheckCircle2 },
] as const;

export function QualityFeature() {
  return (
    <Section className="overflow-hidden border-b border-border bg-background">
      <Container>
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="relative min-h-[26rem] overflow-hidden bg-brand lg:col-span-7 lg:min-h-[43rem]">
            <Image src={media.novaQcTest} alt="Water quality testing station with meters and clear samples" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          </div>
          <div className="bg-brand p-7 text-brand-foreground sm:p-10 lg:col-span-5 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/55">Quality &amp; trust</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl">Credibility begins with clarity.</h2>
            <p className="mt-6 text-base leading-7 text-white/68">Clear product information, documented standards, and direct contact paths support informed decisions.</p>
            <ul className="mt-9 border-t border-white/20">
              {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                  <li className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/20 py-5" key={principle.title}>
                    <Icon aria-hidden="true" className="mt-1 size-5 text-white/65" strokeWidth={1.7} />
                    <div>
                      <h3 className="font-semibold">{principle.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/58">{principle.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <CtaLink href="/quality" className="mt-8 bg-white text-brand hover:bg-white/90">Explore quality</CtaLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
