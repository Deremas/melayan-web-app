import { ArrowRight, BadgeCheck, Droplets, Factory, PackageCheck, Truck, Waves } from "lucide-react";
import Link from "next/link";

import { BusinessInquiryCta } from "@/components/business/business-inquiry-cta";
import { BusinessPageHero } from "@/components/business/business-page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ProductGrid } from "@/components/products/product-grid";
import { CtaLink } from "@/components/ui/cta-link";
import type { NovaPageContent } from "@/lib/content/nova";

const icons = { waves: Waves, "package-check": PackageCheck, factory: Factory, droplets: Droplets, badge: BadgeCheck };
const pathways = [
  { icon: Truck, title: "Distribution", description: "Start a conversation about product supply and distribution.", href: "/get-a-quote", label: "Discuss supply" },
  { icon: PackageCheck, title: "Become an agent", description: "Register your interest in Nova Water agency opportunities.", href: "/become-an-agent", label: "View pathway" },
] as const;

export function NovaPage({ content }: { content: NovaPageContent }) {
  const keyFeatures = content.qualityFeatures.slice(0, 4);
  const processPreview = content.processSteps.slice(0, 3);

  return <>
    <BusinessPageHero hero={content.hero} currentPage="Nova Water" />

    {content.statistics.length ? <section className="border-b border-border bg-[#082f42] text-white"><Container><dl className="grid sm:grid-cols-2">{content.statistics.map((statistic) => <div key={statistic.label} className="flex min-w-0 items-baseline justify-between gap-5 border-b border-white/15 py-9 sm:min-h-40 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"><dd className="shrink-0 whitespace-nowrap text-[clamp(3rem,5.5vw,5rem)] font-semibold leading-none tracking-[-0.055em] tabular-nums">{statistic.value}</dd><dt className="min-w-0 text-right text-base font-semibold leading-6 text-white/80 lg:text-lg">{statistic.label}</dt></div>)}</dl></Container></section> : null}

    {keyFeatures.length ? <Section id="quality" className="border-b border-border"><Container><div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><div className="lg:col-span-4"><SectionHeading eyebrow="Why Nova" title="A focused water product for everyday use." description={content.introduction} /></div><div className="grid border-l border-t border-border md:grid-cols-2 lg:col-span-8">{keyFeatures.map((feature) => { const Icon = icons[feature.icon as keyof typeof icons] ?? BadgeCheck; return <article key={feature.title} className="border-b border-r border-border bg-surface p-6"><Icon aria-hidden className="size-5 text-water" /><h2 className="mt-5 text-lg font-semibold tracking-tight">{feature.title}</h2><p className="mt-2 text-sm leading-6 text-text-secondary">{feature.description}</p></article>; })}</div></div></Container></Section> : null}

    {content.products.length ? <Section id="products" className="border-b border-border bg-surface"><Container><div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="Product formats" title="Choose the format that fits." description="Explore available water formats, then start an enquiry for pricing, supply, or distribution." /><CtaLink href="/products?business=water-beverages" variant="outline">All water products</CtaLink></div><div className="mt-12"><ProductGrid products={content.products} /></div></Container></Section> : null}

    {processPreview.length ? <Section id="process" className="border-b border-border"><Container><div className="grid gap-10 lg:grid-cols-12 lg:gap-16"><div className="lg:col-span-4"><SectionHeading eyebrow="Production overview" title="A simple path from preparation to supply." /></div><ol className="grid border-l border-t border-border md:grid-cols-3 lg:col-span-8">{processPreview.map((step, index) => <li key={step.title} className="border-b border-r border-border p-6"><span className="font-mono text-xs text-water">{String(index + 1).padStart(2, "0")}</span><h2 className="mt-4 text-lg font-semibold">{step.title}</h2>{step.description ? <p className="mt-2 text-sm leading-6 text-text-secondary">{step.description}</p> : null}</li>)}</ol></div></Container></Section> : null}

    <section className="border-b border-border bg-surface"><Container><div className="grid lg:grid-cols-2">{pathways.map(({ icon: Icon, title, description, href, label }) => <Link href={href} key={title} className="group border-b border-border py-9 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0"><Icon aria-hidden className="size-6 text-water" /><h2 className="mt-6 text-2xl font-semibold tracking-tight">{title}</h2><p className="mt-3 text-sm leading-6 text-text-secondary">{description}</p><span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-water">{label}<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span></Link>)}</div></Container></section>

    <BusinessInquiryCta title="Plan your Nova Water supply." description="Request pricing and availability for household, workplace, distribution, or agency needs." />
  </>;
}
