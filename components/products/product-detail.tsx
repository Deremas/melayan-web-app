import Image from "next/image";
import { Check, PackageCheck } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ProductGrid } from "@/components/products/product-grid";
import { SiteBreadcrumbs } from "@/components/navigation/site-breadcrumbs";
import { CtaLink } from "@/components/ui/cta-link";
import type { ProductDetail as ProductDetailType } from "@/lib/content/nova";
import { isProductDisplayImage } from "@/lib/content/media";
import { cn } from "@/lib/utils";

export function ProductDetail({ product }: { product: ProductDetailType }) {
  const productDisplay = Boolean(
    product.image && isProductDisplayImage(product.image),
  );

  return (
    <>
      <section className="border-b border-border bg-surface">
        <Container>
          <div className="py-6">
            <SiteBreadcrumbs
              currentPath={`/products/${product.slug}`}
              items={[
                { label: "Products", href: "/products" },
                { label: product.name },
              ]}
            />
          </div>
          <div className="grid pb-12 lg:grid-cols-2 lg:gap-16 lg:pb-20">
            <div
              className={cn(
                "relative aspect-square",
                productDisplay ? "bg-white" : "overflow-hidden bg-[#e8f3f6]",
              )}
            >
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.imageAlt ?? ""}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width:1024px) 100vw,50vw"
                  className={cn(
                    productDisplay ? "object-contain p-8 sm:p-12" : "object-cover",
                  )}
                  unoptimized
                />
              ) : (
                <div className="grid size-full place-items-center">
                  <PackageCheck
                    aria-hidden
                    className="size-16 text-water/35"
                    strokeWidth={1.2}
                  />
                </div>
              )}
            </div>
            <div className="flex flex-col py-10 lg:py-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-water">
                {product.business}
              </p>
              <h1 className="mt-5 text-[clamp(3.25rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.06em]">
                {product.name}
              </h1>
              {product.sizeText ? (
                <p className="mt-7 text-5xl font-semibold tracking-[-0.05em] text-water">
                  {product.sizeText}
                  <span className="ml-1 text-xl">{product.unit}</span>
                </p>
              ) : null}
              <p className="mt-7 max-w-xl text-lg leading-8 text-text-secondary">
                {product.description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <CtaLink href="/get-a-quote">Request a quote</CtaLink>
                <CtaLink href="/corporate-supply" variant="outline">
                  Corporate supply
                </CtaLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <Section className="border-b border-border">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-water">
                Packaging
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight">
                Product details
              </h2>
              <p className="mt-5 leading-7 text-text-secondary">
                {product.packagingDetails ??
                  "Contact the team for packaging and supply details."}
              </p>
            </div>
            <div className="grid sm:grid-cols-2">
              {product.features.length ? (
                <div>
                  <h3 className="font-semibold">Product points</h3>
                  <ul className="mt-5 space-y-3">
                    {product.features.map((x) => (
                      <li
                        key={x}
                        className="flex gap-3 text-sm text-text-secondary"
                      >
                        <Check
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-water"
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {product.suitableUses.length ? (
                <div className="mt-9 sm:mt-0">
                  <h3 className="font-semibold">Suitable uses</h3>
                  <ul className="mt-5 space-y-3">
                    {product.suitableUses.map((x) => (
                      <li
                        key={x}
                        className="flex gap-3 text-sm text-text-secondary"
                      >
                        <PackageCheck
                          aria-hidden
                          className="mt-0.5 size-4 shrink-0 text-water"
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
      {product.gallery.length > 1 ? (
        <Section className="border-b border-border bg-surface">
          <Container>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-water">
              Product gallery
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Additional product views.
            </h2>
            <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {product.gallery.map((item, index) => {
                const jarShot = isProductDisplayImage(item.image);
                return (
                  <figure
                    key={`${item.image}-${index}`}
                    className={cn(
                      "relative aspect-[4/3]",
                      jarShot ? "bg-white" : "overflow-hidden bg-surface-muted",
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width:640px) 100vw,(max-width:1024px) 50vw,33vw"
                      className={cn(
                        jarShot ? "object-contain p-6" : "object-cover",
                      )}
                      unoptimized
                    />
                  </figure>
                );
              })}
            </div>
          </Container>
        </Section>
      ) : null}
      {product.related.length ? (
        <Section className="bg-surface">
          <Container>
            <h2 className="text-3xl font-semibold tracking-tight">
              Related products
            </h2>
            <div className="mt-9">
              <ProductGrid products={product.related} />
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
