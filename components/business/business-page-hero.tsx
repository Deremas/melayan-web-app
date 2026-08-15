import Image from "next/image";

import { Container } from "@/components/layout/container";
import { SiteBreadcrumbs } from "@/components/navigation/site-breadcrumbs";
import { CtaLink } from "@/components/ui/cta-link";
import type { BusinessAccent } from "@/lib/content/homepage";
import { isProductDisplayImage } from "@/lib/content/media";
import type { InteriorPageHero } from "@/lib/content/public-pages";
import { cn } from "@/lib/utils";

const accentBackgrounds: Record<BusinessAccent | "brand", string> = {
  brand: "bg-brand", water: "bg-water", agro: "bg-agro", industry: "bg-industry",
  "real-estate": "bg-real-estate", transport: "bg-transport", recycling: "bg-recycling",
};

export function BusinessPageHero({
  hero,
  currentPage,
  accent = "brand",
}: {
  hero: InteriorPageHero;
  currentPage: string;
  accent?: BusinessAccent | "brand";
}) {
  const productDisplay = isProductDisplayImage(hero.image);

  return (
    <section className={cn("border-b border-border text-brand-foreground selection:bg-white selection:text-brand", accentBackgrounds[accent])}>
      <Container>
        <div className="grid xl:min-h-[38rem] xl:grid-cols-12">
          <div className="flex flex-col py-8 sm:py-10 xl:col-span-6 xl:pr-12 xl:py-12">
            <div className="[&_a]:text-white/55 [&_a:hover]:text-white [&_[data-slot=breadcrumb-page]]:text-white/72 [&_[data-slot=breadcrumb-separator]]:text-white/35">
              <SiteBreadcrumbs items={[{ label: currentPage }]} />
            </div>
            <div className="mt-10 pb-8 sm:mt-12 sm:pb-10 xl:mt-14 xl:pb-12">
              <h1 className="max-w-3xl text-[clamp(2.8rem,5.4vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.05em] text-balance">{hero.title}</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">{hero.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <CtaLink href={hero.primaryAction.href} className="bg-white text-brand hover:bg-white/90">{hero.primaryAction.label}</CtaLink>
                <CtaLink href={hero.secondaryAction.href} variant="outline" className="border-white/40 text-white hover:border-white hover:bg-white/10 hover:text-white">{hero.secondaryAction.label}</CtaLink>
              </div>
            </div>
          </div>
          <div className={cn("relative overflow-hidden border-t border-white/15 xl:col-span-6 xl:min-h-full xl:border-l xl:border-t-0", productDisplay ? "min-h-[22rem] bg-white sm:min-h-[30rem]" : "min-h-[24rem] sm:min-h-[32rem]")}>
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1279px) 100vw, 50vw"
              className={cn(productDisplay ? "object-contain p-8 sm:p-12 xl:p-14" : "object-cover")}
              unoptimized
            />
            {!productDisplay ? <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/5" /> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
