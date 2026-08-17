"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ProductGrid } from "@/components/products/product-grid";
import type { ProductSummary } from "@/lib/content/nova";
import { cn } from "@/lib/utils";

export function ProductsCatalog({ products }: { products: ProductSummary[] }) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const business = searchParams.get("business");
  const legacyBusiness =
    category === "water"
      ? "water-beverages"
      : category === "agro"
        ? "agro-processing"
        : undefined;
  const active = business ?? legacyBusiness ?? "all";
  const businesses = Array.from(
    new Map(products.map((product) => [product.businessSlug, product.business])).entries(),
  ).map(([value, label]) => ({ value, label }));
  const filters = [{ value: "all", label: "All products" }, ...businesses];
  const visible =
    active === "all"
      ? products
      : products.filter((product) => product.businessSlug === active);

  return (
    <>
      <nav
        aria-label="Filter products by business"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0"
      >
        {filters.map((filter) => (
          <Link
            key={filter.value}
            href={filter.value === "all" ? "/products/" : `/products/?business=${filter.value}`}
            aria-current={active === filter.value ? "page" : undefined}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center border px-5 text-sm font-semibold transition-colors",
              active === filter.value
                ? "border-brand bg-brand text-white"
                : "border-border bg-surface hover:border-brand",
            )}
          >
            {filter.label}
          </Link>
        ))}
      </nav>
      <div className="mt-10">
        {visible.length ? (
          <ProductGrid products={visible} />
        ) : (
          <div className="border-l-2 border-brand bg-surface p-7">
            <h2 className="text-2xl font-semibold">
              No products are available in this selection.
            </h2>
            <Link
              href="/products/"
              className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand underline underline-offset-4"
            >
              View all products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
