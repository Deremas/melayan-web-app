import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import type { HomepageBusiness } from "@/lib/content/homepage";
import { isProductDisplayImage } from "@/lib/content/media";
import { cn } from "@/lib/utils";

const accentBorders = { water:"border-water",agro:"border-agro",industry:"border-industry","real-estate":"border-real-estate",transport:"border-transport",recycling:"border-recycling" } as const;
const accentFills = { water:"bg-water",agro:"bg-agro",industry:"bg-industry","real-estate":"bg-real-estate",transport:"bg-transport",recycling:"bg-recycling" } as const;

function PortfolioRow({ business, index }: { business: HomepageBusiness; index: number }) {
  const productDisplay = Boolean(business.image && isProductDisplayImage(business.image));
  const content = <>
    <div className={cn("relative min-h-[20rem] overflow-hidden md:col-span-5 md:min-h-[27rem]",index%2===1&&"md:order-2", productDisplay ? "bg-white" : "bg-brand")}>
      {business.image?<Image src={business.image} alt={business.imageAlt??""} fill sizes="(max-width:768px) 100vw,42vw" className={cn("transition-transform duration-500 group-hover:scale-[1.025]", productDisplay ? "object-contain p-8 sm:p-12" : "object-cover")} unoptimized/>:<div className={cn("absolute inset-0", accentFills[business.accent])} />}
      {!productDisplay ? <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"/> : null}
    </div>
    <div className="flex min-h-[20rem] flex-col justify-between p-6 sm:p-9 md:col-span-7 lg:p-12">
      <div className="flex items-start justify-end"><ArrowUpRight aria-hidden className="size-5 text-brand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/></div>
      <div className="mt-16"><h2 className="text-3xl font-semibold tracking-[-0.035em] sm:text-4xl lg:text-5xl">{business.name}</h2><p className="mt-4 max-w-xl text-base leading-7 text-text-secondary">{business.description}</p></div>
    </div>
  </>;
  const classes=cn("group grid border-b border-l-4 border-border bg-surface md:grid-cols-12",accentBorders[business.accent]);
  return <Link href={business.publicationNote ? "/contact" : business.href} className={classes}>{content}</Link>;
}

export function BusinessPortfolio({ businesses }: { businesses: HomepageBusiness[] }) {
  return <Section id="portfolio" className="scroll-mt-20 border-b border-border bg-background"><Container><SectionHeading eyebrow="Explore the portfolio" title="Multiple businesses. One group." description="Choose a business area to explore products, capabilities, and enquiry options."/><div className="mt-12 border-t border-border">{businesses.map((business,index)=><PortfolioRow business={business} index={index} key={business.name}/>)}{businesses.length===0?<p className="border-b border-border py-12 text-text-secondary">Business profiles will appear here when available.</p>:null}</div></Container></Section>;
}
