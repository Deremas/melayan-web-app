import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getPublishedNews } from "@/lib/queries/news";

export const dynamic = "force-dynamic";
const fallbackMetadata: Metadata = { title: "News", description: "News and updates from the Melayan businesses." };
export function generateMetadata() { return getPageMetadata("/news", fallbackMetadata); }

export default async function NewsPage() {
  const posts = await getPublishedNews();
  return (
    <main className="flex-1">
      <section className="border-b border-border bg-brand py-16 text-white sm:py-20 lg:py-28">
        <Container><p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">News & updates</p><h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Stories from across the businesses.</h1></Container>
      </section>
      <Section>
        <Container>
          {posts.length ? (
            <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link href={`/news/${post.slug}`} key={post.slug} className="group border-b border-r border-border bg-surface">
                  {post.image ? <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted"><Image src={post.image} alt={post.imageAlt ?? ""} fill sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw" className="object-cover transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none" /></div> : null}
                  <article className="p-6 sm:p-7">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-brand">{post.category ?? "Company update"}{post.publishedAt ? ` · ${new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(new Date(post.publishedAt))}` : ""}</p>
                    <h2 className="mt-4 text-2xl font-semibold tracking-tight">{post.title}</h2>
                    {post.excerpt ? <p className="mt-4 text-sm leading-6 text-text-secondary">{post.excerpt}</p> : null}
                  </article>
                </Link>
              ))}
            </div>
          ) : (
            <div className="max-w-3xl border-l-2 border-brand bg-surface p-7 sm:p-10"><SectionHeading eyebrow="Updates" title="No news at the moment." description="Company and business updates will appear here." /></div>
          )}
        </Container>
      </Section>
    </main>
  );
}
