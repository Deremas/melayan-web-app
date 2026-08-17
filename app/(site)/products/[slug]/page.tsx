import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/products/product-detail";
import { JsonLd } from "@/components/seo/json-ld";
import { productsPageContent } from "@/lib/content/nova";
import { createPublicMetadata, getProductMetadata } from "@/lib/queries/metadata";
import { getProductBySlug } from "@/lib/queries/nova";
import { productStructuredData } from "@/lib/queries/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return productsPageContent.products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = (await params).slug;
  const metadata = await getProductMetadata(slug);
  return (
    metadata ??
    createPublicMetadata({
      title: "Product not found",
      path: `/products/${slug}`,
      noIndex: true,
    })
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const product = await getProductBySlug((await params).slug);
  if (!product) notFound();
  return (
    <>
      <JsonLd data={productStructuredData(product)} />
      <ProductDetail product={product} />
    </>
  );
}
