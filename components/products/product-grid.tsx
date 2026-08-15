import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Package } from "lucide-react";

import type { ProductSummary } from "@/lib/content/nova";
import { isProductDisplayImage } from "@/lib/content/media";
import { cn } from "@/lib/utils";

export function ProductGrid({ products }: { products: ProductSummary[] }) {
  if (!products.length) {
    return (
      <p className="border-y border-border py-12 text-text-secondary">
        No products are available in this category yet.
      </p>
    );
  }

  return (
    <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const productDisplay = Boolean(
          product.image && isProductDisplayImage(product.image),
        );

        return (
          <Link
            key={product.slug}
            href={`/products/${product.slug}`}
            className="group flex min-h-[30rem] flex-col border-b border-r border-border bg-surface focus-visible:relative focus-visible:z-10"
          >
            <div
              className={cn(
                "relative",
                productDisplay
                  ? "h-[24rem] bg-white sm:h-[26rem] lg:h-[28rem]"
                  : "aspect-[4/3] overflow-hidden bg-[#e8f3f6]",
              )}
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.imageAlt ?? ""}
                  fill
                  sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                  className={cn(
                    "transition-transform duration-500 motion-reduce:transition-none",
                    productDisplay
                      ? "object-contain p-8 sm:p-10"
                      : "object-cover group-hover:scale-[1.025]",
                  )}
                  unoptimized
                />
              ) : (
                <div className="grid size-full place-items-center">
                  <Package
                    aria-hidden
                    className="size-14 text-water/35"
                    strokeWidth={1.2}
                  />
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.15em] text-water">
                {product.business}
              </p>
              <div className="mt-4 flex items-start justify-between gap-4">
                <h2 className="text-2xl font-semibold tracking-[-0.035em]">
                  {product.name}
                </h2>
                <ArrowUpRight
                  aria-hidden
                  className="mt-1 size-5 shrink-0 text-water transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
              <p className="mt-4 text-sm leading-6 text-text-secondary">
                {product.description}
              </p>
              {product.sizeText ? (
                <p className="mt-auto pt-8 text-4xl font-semibold tracking-[-0.05em] text-water">
                  {product.sizeText}
                  <span className="ml-1 text-lg">{product.unit}</span>
                </p>
              ) : null}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
