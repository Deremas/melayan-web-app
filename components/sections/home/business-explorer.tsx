import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Recycle } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { BusinessAccent, HomepageBusiness } from "@/lib/content/homepage";
import { cn } from "@/lib/utils";

const accentClasses: Record<BusinessAccent, string> = {
  water: "bg-water",
  agro: "bg-agro",
  industry: "bg-industry",
  "real-estate": "bg-real-estate",
  transport: "bg-transport",
  recycling: "bg-recycling",
};

export function BusinessExplorer({ businesses }: { businesses: HomepageBusiness[] }) {
  return (
    <Section id="businesses" className="border-b border-border bg-background">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="Explore our businesses"
            title="Enter the business that matters to you."
            description="One corporate system, with a direct path into each product, capability, project, or partnership area."
          />
          <Link
            href="/businesses"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand underline decoration-brand/25 underline-offset-4 hover:decoration-brand"
          >
            View the full portfolio <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <div className="mt-10 grid auto-rows-[17rem] gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-12 lg:auto-rows-[19rem]">
          {businesses.map((business, index) => (
            <BusinessTile
              business={business}
              className={cn(
                index === 0 && "lg:col-span-7 lg:row-span-2",
                index === 1 && "lg:col-span-5",
                index === 2 && "lg:col-span-5",
                index > 2 && "lg:col-span-4",
              )}
              key={business.name}
            />
          ))}
          {businesses.length === 0 ? (
            <div className="col-span-full grid min-h-56 place-items-center bg-surface p-8 text-center text-text-secondary">
              Business profiles are not available at the moment.
            </div>
          ) : null}
        </div>
      </Container>
    </Section>
  );
}

function BusinessTile({
  business,
  className,
}: {
  business: HomepageBusiness;
  className?: string;
}) {
  return (
    <Link
      href={business.contactOnly ? "/contact" : business.href}
      className={cn(
        "group relative isolate flex min-h-0 flex-col justify-end overflow-hidden bg-brand p-5 text-white focus-visible:z-10 sm:p-6",
        className,
      )}
    >
      {business.image ? (
        <Image
          src={business.image}
          alt={business.imageAlt ?? ""}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-recycling">
          <Recycle aria-hidden="true" className="size-24 text-white/18" strokeWidth={1} />
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/24 to-black/5" />
      <span className={cn("absolute inset-x-0 top-0 h-1", accentClasses[business.accent])} />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white/62">
            {business.shortName}
          </p>
          <ArrowUpRight aria-hidden="true" className="size-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
        <h3 className="mt-2 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
          {business.name}
        </h3>
        <p className="mt-3 max-w-lg text-sm leading-6 text-white/72">{business.description}</p>
      </div>
    </Link>
  );
}
