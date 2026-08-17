import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { NewsBody } from "@/components/news/news-body";
import { SiteBreadcrumbs } from "@/components/navigation/site-breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { createPublicMetadata, getNewsMetadata } from "@/lib/queries/metadata";
import { getPublishedNews, getPublishedNewsPost } from "@/lib/queries/news";
import { articleStructuredData } from "@/lib/queries/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getPublishedNews();
  if (posts.length > 0) {
    return posts.map((post) => ({ slug: post.slug }));
  }
  // Static export cannot emit a dynamic route with zero params. This
  // placeholder is unlinked, noindexed, and renders not-found until
  // approved articles exist.
  return [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPublishedNewsPost((await params).slug);
  if (!post) return createPublicMetadata({ title: "News article not found", path: `/news/${(await params).slug}`, noIndex: true });
  return getNewsMetadata(post);
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getPublishedNewsPost((await params).slug);
  if (!post) notFound();
  return (
    <main className="flex-1">
      <article>
        <JsonLd data={articleStructuredData(post)} />
        <header className="border-b border-border bg-surface py-8 sm:py-12 lg:py-16">
          <Container className="max-w-5xl">
            <SiteBreadcrumbs currentPath={`/news/${post.slug}`} items={[{ label: "News", href: "/news" }, { label: post.title }]} />
            <p className="mt-10 font-mono text-xs uppercase tracking-[0.18em] text-brand">{post.category ?? "Company update"}{post.publishedAt ? ` · ${new Intl.DateTimeFormat("en", { dateStyle: "long" }).format(new Date(post.publishedAt))}` : ""}</p>
            <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[0.96] tracking-[-0.055em]">{post.title}</h1>
            {post.excerpt ? <p className="mt-7 max-w-3xl text-lg leading-8 text-text-secondary">{post.excerpt}</p> : null}
          </Container>
        </header>
        {post.image ? <Container className="max-w-6xl py-8 sm:py-12"><div className="relative aspect-[16/9] overflow-hidden bg-surface-muted"><Image src={post.image} alt={post.imageAlt ?? ""} fill priority sizes="(max-width:1200px) 100vw,1200px" className="object-cover" /></div></Container> : null}
        <Container className="max-w-3xl py-12 sm:py-16"><div className="space-y-6 text-base leading-8 text-text-secondary [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-6 [&_h2]:pt-5 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:text-foreground [&_h3]:pt-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground"><NewsBody body={post.body} /></div></Container>
      </article>
    </main>
  );
}
