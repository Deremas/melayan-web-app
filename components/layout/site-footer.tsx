import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Wordmark } from "@/components/brand/wordmark";
import { Container } from "@/components/layout/container";
import type { PublicNavigationItem, SiteChrome } from "@/lib/queries/site-chrome";

export function SiteFooter({ navigation }: { navigation: SiteChrome }) {
  const businesses = navigation.businesses.filter(
    (item, index, items) => items.findIndex((candidate) => candidate.accent === item.accent) === index,
  );

  return (
    <footer className="border-t border-white/15 bg-brand text-brand-foreground">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 sm:py-14 md:grid-cols-2 md:gap-10 lg:grid-cols-[1.35fr_1fr_0.8fr_0.8fr] lg:gap-8 lg:py-16">
          <div className="col-span-2 max-w-md lg:col-span-1 lg:max-w-sm">
            <Wordmark inverse />
            <p className="mt-5 text-sm leading-6 text-white/68 sm:leading-7">
              Manufacturing, agro-processing, development, and distribution under one group.
            </p>
            <Link href="/about" className="group mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-white/30 underline-offset-4 hover:decoration-white sm:mt-5">
              About the organization
              <ArrowUpRight aria-hidden className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
          <FooterColumn title="Businesses" items={businesses} />
          <FooterColumn title="Company" items={navigation.footer} />
          <FooterColumn title="Work with us" items={navigation.opportunities} />
        </div>
        {navigation.socialLinks.length ? (
          <div className="flex flex-wrap gap-x-6 border-t border-white/15 py-5">
            {navigation.socialLinks.map((item) => <FooterLink item={item} key={item.href} />)}
          </div>
        ) : null}
        <div className="grid gap-3 border-t border-white/15 py-5 font-mono text-[0.62rem] uppercase tracking-[0.11em] text-white/55 sm:grid-cols-2 sm:items-end sm:py-6 sm:tracking-[0.13em]">
          <p>&copy; {new Date().getFullYear()} Melayan. All rights reserved.</p>
          <p className="hidden break-words sm:block sm:text-right">
            {navigation.companies.join(" / ")}
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({ title, items }: { title: string; items: PublicNavigationItem[] }) {
  if (!items.length) return null;
  return (
    <div className="min-w-0">
      <h2 className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/50">{title}</h2>
      <div className="mt-3 flex flex-col items-start sm:mt-4">
        {items.map((item) => <FooterLink item={item} key={item.href} />)}
      </div>
    </div>
  );
}

function FooterLink({ item }: { item: PublicNavigationItem }) {
  return <Link href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noreferrer" : undefined} className="footer-link">{item.label}</Link>;
}
