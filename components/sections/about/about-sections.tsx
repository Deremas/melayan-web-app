import Image from "next/image";
import { Quote } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { media } from "@/lib/content/media";
import type { AboutPageContent } from "@/lib/content/public-pages";

export function AboutIntroduction({ copy }: { copy: string }) {
  return (
    <Section className="border-b border-border bg-surface">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Who we are</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.045em] text-balance sm:text-5xl">A diversified Ethiopian business platform.</h2>
          </div>
          <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-12">
            <p className="max-w-2xl text-lg leading-8 text-text-secondary sm:text-xl sm:leading-9">{copy}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function OwnerMessage({ message }: { message: string }) {
  return (
    <Section className="border-b border-border bg-surface-muted">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
          <div className="grid size-14 place-items-center border border-border-strong text-brand"><Quote aria-hidden="true" className="size-6" strokeWidth={1.5} /></div>
          <figure>
            <blockquote className="max-w-4xl text-xl font-medium leading-8 tracking-[-0.02em] text-pretty sm:text-2xl sm:leading-9 lg:text-[1.75rem] lg:leading-10">
              &ldquo;{message}&rdquo;
            </blockquote>
            <figcaption className="mt-8 border-l-2 border-brand pl-4">
              <span className="block text-base font-semibold">Ayub</span>
              <span className="mt-1 block text-sm text-text-muted">Welcome message</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </Section>
  );
}

export function PurposeAndValues({ vision, mission, values }: Pick<AboutPageContent, "vision" | "mission" | "values">) {
  return (
    <Section className="border-b border-border bg-background">
      <Container>
        <div className="grid border-y border-border lg:grid-cols-2">
          <article className="py-8 lg:pr-12 lg:py-12">
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-brand">Vision</p>
            <p className="mt-5 text-2xl font-medium leading-9 tracking-tight sm:text-3xl">{vision}</p>
          </article>
          <article className="border-t border-border py-8 lg:border-l lg:border-t-0 lg:pl-12 lg:py-12">
            <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.17em] text-brand">Mission</p>
            <p className="mt-5 text-2xl font-medium leading-9 tracking-tight sm:text-3xl">{mission}</p>
          </article>
        </div>
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Our values</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">How we intend to work.</h2>
          </div>
          <ol className="grid border-t border-border sm:grid-cols-2">
            {values.map((value, index) => (
              <li className="grid grid-cols-[2rem_1fr] gap-3 border-b border-border py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6" key={value}>
                <span className="font-mono text-[0.62rem] text-text-muted">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xl font-semibold tracking-tight">{value}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export function FacilityFeature() {
  return (
    <Section className="border-b border-border bg-surface">
      <Container>
        <div className="grid overflow-hidden border border-border lg:grid-cols-12">
          <div className="relative min-h-[25rem] bg-brand lg:col-span-7 lg:min-h-[38rem]">
            <Image src={media.jarsInWarehouse} alt="Finished water jars arranged in an orderly warehouse" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          </div>
          <div className="flex flex-col justify-between bg-brand p-7 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.17em] text-white/55">Facility snapshot</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-5xl">Manufacturing at scale.</h2>
              <p className="mt-6 text-base leading-7 text-white/68">
                The manufacturing facility supports the group&rsquo;s water and beverage operations across a 15,000 m² plant.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function MottoBand({ motto }: { motto: string }) {
  return (
    <section className="border-b border-border bg-brand py-16 text-white sm:py-20">
      <Container>
        <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white/52">Our motto</p>
        <p className="mt-5 text-[clamp(3.25rem,9vw,8rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-balance">{motto}</p>
      </Container>
    </section>
  );
}
