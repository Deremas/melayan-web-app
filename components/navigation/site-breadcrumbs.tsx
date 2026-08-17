import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { JsonLd } from "@/components/seo/json-ld";
import { absoluteUrl } from "@/lib/site";

type BreadcrumbEntry = {
  label: string;
  href?: string;
};

export function SiteBreadcrumbs({ items, currentPath }: { items: BreadcrumbEntry[]; currentPath?: string }) {
  const trail = [{ label: "Home", href: "/" }, ...items.map((item, index) => ({ label: item.label, href: item.href ?? (index === items.length - 1 ? currentPath : undefined) }))];
  const structuredData = currentPath && trail.every((item) => item.href) ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href!),
    })),
  } : null;
  return (
    <><Breadcrumb>
      <BreadcrumbList className="font-mono text-xs uppercase tracking-[0.12em]">
        <BreadcrumbItem>
          <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
        </BreadcrumbItem>
        {items.map((item) => (
          <span className="contents" key={`${item.href ?? "current"}-${item.label}`}>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {item.href ? (
                <BreadcrumbLink render={<Link href={item.href} />}>{item.label}</BreadcrumbLink>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </span>
        ))}
      </BreadcrumbList>
    </Breadcrumb>{structuredData ? <JsonLd data={structuredData} /> : null}</>
  );
}
