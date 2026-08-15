import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { BusinessAccent, HomepageBusiness } from "@/lib/content/homepage";
import { isProductDisplayImage } from "@/lib/content/media";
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
  const productDisplay = Boolean(business.image && isProductDisplayImage(business.image));

  return (
    <Link
      href={business.publicationNote ? "/contact" : business.href}
      className={cn(
        "group relative isolate flex min-h-0 flex-col justify-end overflow-hidden p-5 focus-visible:z-10 sm:p-6",
        productDisplay ? "bg-white text-brand" : "bg-brand text-white",
        className,
      )}
    >
      {business.image ? (
        <Image
          src={business.image}
          alt={business.imageAlt ?? ""}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 55vw"
          className={cn(
            "transition-transform duration-500 ease-out group-hover:scale-[1.025]",
            productDisplay
              ? "object-contain object-center p-6 sm:p-8 lg:p-10"
              : "object-cover",
          )}
          unoptimized
        />
      ) : (
        <div className={cn("absolute inset-0", accentClasses[business.accent])} />
      )}
      {productDisplay ? (
        <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-white via-white/92 to-transparent" />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/24 to-black/5" />
      )}
      {business.image && !productDisplay ? (
        <span className={cn("absolute inset-x-0 top-0 h-1", accentClasses[business.accent])} />
      ) : null}

      <div className="relative">
        <div className="flex items-start justify-end">
          <ArrowUpRight
            aria-hidden="true"
            className={cn(
              "size-5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
              productDisplay ? "text-brand" : "text-white",
            )}
          />
        </div>
        <h3 className="mt-2 max-w-xl text-2xl font-semibold tracking-tight sm:text-3xl">
          {business.name}
        </h3>
        <p
          className={cn(
            "mt-3 max-w-lg text-sm leading-6",
            productDisplay ? "text-text-secondary" : "text-white/72",
          )}
        >
          {business.description}
        </p>
      </div>
    </Link>
  );
}
