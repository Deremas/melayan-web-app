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
    <section className="relative isolate min-h-[calc(100svh-4.75rem)] overflow-hidden bg-brand text-brand-foreground">
      <div className="absolute inset-0 lg:left-[44%]">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 56vw"
          className="object-cover object-[58%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(13,38,30,0.28),rgba(13,38,30,0.78))] lg:bg-[linear-gradient(90deg,#173d31_0%,rgba(23,61,49,0.86)_12%,rgba(23,61,49,0.05)_58%)]" />
      </div>

      <Container className="relative flex min-h-[calc(100svh-4.75rem)] items-end py-10 sm:py-14 lg:items-center lg:py-20">
        <div className="max-w-[48rem] pb-8 lg:w-[55%] lg:pb-0">
          <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/68">
            {hero.eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(3.3rem,8vw,7.7rem)] font-semibold leading-[0.86] tracking-[-0.065em] text-balance">
            {titleLead}
            {titleRemainder ? <span className="block text-white/72">{titleRemainder}</span> : null}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-white/76 sm:text-lg sm:leading-8">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CtaLink href={hero.primaryAction.href} className="bg-white text-brand hover:bg-white/90">
              {hero.primaryAction.label}
            </CtaLink>
            <CtaLink
              href={hero.secondaryAction.href}
              variant="outline"
              className="border-white/45 text-white hover:border-white hover:bg-white/10 hover:text-white"
            >
              {hero.secondaryAction.label}
            </CtaLink>
          </div>
        </div>

        <a
          href="#businesses"
          aria-label="Scroll to explore businesses"
          className="absolute bottom-5 right-5 grid size-11 place-items-center border border-white/30 text-white transition-[background-color,border-color] duration-150 hover:border-white hover:bg-white/10 sm:right-8 lg:right-12"
        >
          <ArrowDown aria-hidden className="size-4" />
        </a>
      </Container>
    </section>
  );
}
