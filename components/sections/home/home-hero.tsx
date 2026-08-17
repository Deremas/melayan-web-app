import { ArrowDown } from "lucide-react";
import Image from "next/image";

import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/ui/cta-link";
import type { HomepageContent } from "@/lib/content/homepage";

export function HomeHero({ hero }: { hero: HomepageContent["hero"] }) {
  const titleBreak = hero.title.indexOf(".");
  const titleLead = titleBreak >= 0 ? hero.title.slice(0, titleBreak + 1) : hero.title;
  const titleRemainder = titleBreak >= 0 ? hero.title.slice(titleBreak + 1).trim() : "";

  return (
    <section className="relative isolate overflow-hidden bg-brand text-brand-foreground lg:min-h-[calc(100svh-4.75rem)]">
      <div className="relative h-[min(42svh,22rem)] min-h-56 lg:absolute lg:inset-0 lg:left-[44%] lg:h-auto lg:min-h-full">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="object-cover object-[center_42%] lg:object-[58%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,61,49,0.22)_0%,rgba(23,61,49,0.08)_42%,#173d31_100%)] lg:bg-[linear-gradient(90deg,#173d31_0%,rgba(23,61,49,0.86)_12%,rgba(23,61,49,0.05)_58%)]" />
      </div>

      <Container className="relative flex pt-10 pb-8 sm:pt-12 sm:pb-12 lg:min-h-[calc(100svh-4.75rem)] lg:items-center lg:py-20">
        <div className="max-w-[48rem] lg:w-[55%]">
          <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/80 lg:text-white/68">
            {hero.eyebrow}
          </p>
          <h1 className="mt-4 text-[clamp(2.7rem,11vw,7.7rem)] font-semibold leading-[0.9] tracking-[-0.065em] text-balance text-white sm:mt-5 sm:leading-[0.86]">
            {titleLead}
            {titleRemainder ? (
              <span className="block text-white/92 lg:text-white/72">{titleRemainder}</span>
            ) : null}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:mt-7 sm:text-lg sm:leading-8 lg:text-white/76">
            {hero.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <CtaLink href={hero.primaryAction.href} className="bg-white text-brand hover:bg-white/90">
              {hero.primaryAction.label}
            </CtaLink>
            <CtaLink
              href={hero.secondaryAction.href}
              variant="outline"
              className="border-white/55 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              {hero.secondaryAction.label}
            </CtaLink>
          </div>
        </div>

        <a
          href="#businesses"
          aria-label="Scroll to explore businesses"
          className="absolute right-5 bottom-5 hidden size-11 place-items-center border border-white/30 text-white transition-[background-color,border-color] duration-150 hover:border-white hover:bg-white/10 lg:right-12 lg:grid"
        >
          <ArrowDown aria-hidden className="size-4" />
        </a>
      </Container>
    </section>
  );
}
