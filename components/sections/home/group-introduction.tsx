import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CtaLink } from "@/components/ui/cta-link";
import type { HomepageContent } from "@/lib/content/homepage";

export function GroupIntroduction({ introduction }: { introduction: HomepageContent["introduction"] }) {

  return (
    <Section className="border-b border-border bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
              {introduction.eyebrow}
            </p>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">
              {introduction.title}
            </h2>
          </div>
          <div className="lg:col-span-5 lg:border-l lg:border-border lg:pl-10">
            <p className="text-lg leading-8 text-text-secondary">{introduction.body}</p>
            <CtaLink href="/about" variant="ghost" className="mt-6 px-0 text-brand">
              Discover the organization
            </CtaLink>
          </div>
        </div>

        <div className="mt-14 grid border-y border-border md:grid-cols-2">
          <div className="py-8 md:pr-10 lg:py-10">
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-text-muted">Our vision</p>
            <p className="mt-4 max-w-2xl text-xl font-medium leading-8 tracking-tight sm:text-2xl">{introduction.vision}</p>
          </div>
          <div className="border-t border-border py-8 md:border-l md:border-t-0 md:pl-10 lg:py-10">
            <p className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-text-muted">Our motto</p>
            <p className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-brand sm:text-4xl">{introduction.motto}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
