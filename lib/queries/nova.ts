import "server-only";

import {
  getProductDetail,
  novaPageContent,
  productsPageContent,
  qualityPageContent,
  type ProductDetail,
} from "@/lib/content/nova";
import {
  novaPageContentSchema,
  productDetailSchema,
  productsPageContentSchema,
  qualityPageContentSchema,
} from "@/lib/validation/nova";

export async function getProductsPageContent() {
  return productsPageContentSchema.parse(productsPageContent);
}

export async function getNovaPageContent() {
  return novaPageContentSchema.parse(novaPageContent);
}

export async function getQualityPageContent() {
  return qualityPageContentSchema.parse(qualityPageContent);
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductDetail | null> {
  const product = getProductDetail(slug);
  return product ? productDetailSchema.parse(product) : null;
}
