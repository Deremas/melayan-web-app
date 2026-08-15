import { BadgeCheck, Droplets, Factory, PackageCheck, Waves } from "lucide-react";

import { BusinessPageHero } from "@/components/business/business-page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { LegalDocumentsSection } from "@/components/sections/home/legal-documents-section";
import type { QualityPageContent } from "@/lib/content/nova";

const icons = { waves: Waves, "package-check": PackageCheck, factory: Factory, droplets: Droplets, badge: BadgeCheck };

export function QualityPage({ content }: { content: QualityPageContent }) {
  return <>
    <BusinessPageHero hero={content.hero} currentPage="Quality" />
    {content.features.length ? <Section className="border-b border-border"><Container><SectionHeading eyebrow="Quality commitment" title="Clarity at every step." description="Explore the product and manufacturing principles behind Nova Water." /><div className="mt-12 grid border-l border-t border-border md:grid-cols-2 lg:grid-cols-3">{content.features.map((feature) => { const Icon = icons[feature.icon as keyof typeof icons] ?? BadgeCheck; return <article className="border-b border-r border-border bg-surface p-7" key={feature.title}><Icon className="size-6 text-water" aria-hidden /><h2 className="mt-6 text-xl font-semibold">{feature.title}</h2><p className="mt-3 text-sm leading-6 text-text-secondary">{feature.description}</p></article>; })}</div></Container></Section> : null}
    {content.processSteps.length ? <Section className="border-b border-border bg-surface"><Container><SectionHeading eyebrow="Our process" title="The process, step by step." /><ol className="mt-10 grid border-l border-t border-border md:grid-cols-2">{content.processSteps.map((step, index) => <li key={step.title} className="border-b border-r border-border p-7"><span className="font-mono text-xs text-water">{String(index + 1).padStart(2, "0")}</span><h2 className="mt-4 text-xl font-semibold">{step.title}</h2>{step.description ? <p className="mt-3 text-sm leading-6 text-text-secondary">{step.description}</p> : null}</li>)}</ol></Container></Section> : null}
    {content.certifications.length ? <Section className="border-b border-border"><Container><SectionHeading eyebrow="Certifications & standards" title="Quality records and standards." /><div className="mt-10 grid border-l border-t border-border md:grid-cols-2">{content.certifications.map((item) => <article key={item.title} className="border-b border-r border-border bg-surface p-7"><BadgeCheck aria-hidden className="size-6 text-brand" /><h2 className="mt-5 text-xl font-semibold">{item.title}</h2>{item.issuer ? <p className="mt-2 text-sm text-text-secondary">{item.issuer}</p> : null}{item.reference ? <p className="mt-4 break-words font-mono text-xs text-text-muted">{item.reference}</p> : null}</article>)}</div></Container></Section> : null}
    <LegalDocumentsSection documents={content.legalDocuments} />
  </>;
}
