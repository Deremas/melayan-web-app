import type { Metadata } from "next";
import Link from "next/link";

import { BusinessPageHero } from "@/components/business/business-page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductGrid } from "@/components/products/product-grid";
import { getProductsPageContent } from "@/lib/queries/nova";
import { getPageMetadata } from "@/lib/queries/metadata";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";
const fallbackMetadata: Metadata = { title: "Nova Water & Agro Processing Products", description: "Browse Nova Water and agro-processing products from Melayan businesses in Ethiopia." };
export function generateMetadata() { return getPageMetadata("/products", fallbackMetadata); }

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string; business?: string }> }) {
  const [params, content] = await Promise.all([searchParams, getProductsPageContent()]);
  const legacyBusiness = params.category === "water" ? "water-beverages" : params.category === "agro" ? "agro-processing" : undefined;
  const active = params.business ?? legacyBusiness ?? "all";
  const businesses = Array.from(new Map(content.products.map((product) => [product.businessSlug, product.business])).entries()).map(([value, label]) => ({ value, label }));
  const filters = [{ value: "all", label: "All products" }, ...businesses];
  const products = active === "all" ? content.products : content.products.filter((product) => product.businessSlug === active);

  return <main className="flex-1"><BusinessPageHero hero={content.hero} currentPage="Products" /><Section><Container><nav aria-label="Filter products by business" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">{filters.map((filter) => <Link key={filter.value} href={filter.value === "all" ? "/products" : `/products?business=${filter.value}`} aria-current={active === filter.value ? "page" : undefined} className={cn("inline-flex min-h-11 shrink-0 items-center border px-5 text-sm font-semibold transition-colors", active === filter.value ? "border-brand bg-brand text-white" : "border-border bg-surface hover:border-brand")}>{filter.label}</Link>)}</nav><div className="mt-10">{products.length ? <ProductGrid products={products} /> : <div className="border-l-2 border-brand bg-surface p-7"><h2 className="text-2xl font-semibold">No products are available in this selection.</h2><Link href="/products" className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">View all products</Link></div>}</div></Container></Section></main>;
}
