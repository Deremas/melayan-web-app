"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Wordmark } from "@/components/brand/wordmark";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { SiteChrome } from "@/lib/queries/site-chrome";
import { cn } from "@/lib/utils";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export function MobileNavigation({ navigation }: { navigation: SiteChrome }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon-lg" aria-label="Open navigation menu" className="border border-border bg-surface" />}><Menu aria-hidden /></SheetTrigger>
      <SheetContent className="w-[min(100vw,30rem)] max-w-none gap-0 overflow-hidden border-l-border bg-background p-0">
        <SheetHeader className="border-b border-border px-5 py-4 pr-16 text-left sm:px-8">
          <SheetTitle className="sr-only">Site navigation</SheetTitle>
          <SheetDescription className="sr-only">Navigate Melayan businesses and corporate information.</SheetDescription>
          <Wordmark />
        </SheetHeader>
        <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8">
          <ul className="divide-y divide-border border-y border-border">
            {navigation.primary.slice(0, 2).map((item) => <MobileLink key={item.href} {...item} active={isCurrent(pathname, item.href)} />)}
            {navigation.businesses.length ? (
              <li>
                <details className="group/businesses">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                    <span>Businesses</span><ChevronDown aria-hidden className="size-4 transition-transform duration-150 group-open/businesses:rotate-180" />
                  </summary>
                  <ul className="border-t border-border py-3">
                    {navigation.businesses.map((item) => (
                      <li key={item.href}>
                        <SheetClose nativeButton={false} render={<Link href={item.href} className={cn("flex min-h-11 items-center border-l-2 border-transparent pl-3 text-sm text-text-secondary", isCurrent(pathname, item.href) && "border-brand font-semibold text-brand")} />}>
                          {item.label}
                        </SheetClose>
                      </li>
                    ))}
                    <li><SheetClose nativeButton={false} render={<Link href="/businesses" className="mt-2 inline-flex min-h-11 items-center pl-3 text-sm font-semibold text-brand underline underline-offset-4" />}>View all businesses</SheetClose></li>
                  </ul>
                </details>
              </li>
            ) : null}
            {navigation.primary.slice(2).map((item) => <MobileLink key={item.href} {...item} active={isCurrent(pathname, item.href)} />)}
          </ul>
        </nav>
        <SheetFooter className="border-t border-border bg-surface px-5 py-5 sm:px-8">
          <SheetClose nativeButton={false} render={<Link href="/get-a-quote" className="inline-flex min-h-12 items-center justify-center bg-brand px-5 text-sm font-semibold text-brand-foreground" />}>Get a Quote</SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function MobileLink({ label, href, external, active }: { label: string; href: string; external: boolean; active: boolean }) {
  return (
    <li>
      <SheetClose nativeButton={false} render={<Link href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-current={active ? "page" : undefined} className={cn("flex min-h-14 items-center border-l-2 border-transparent py-3 pl-3 text-base font-semibold", active && "border-brand text-brand")} />}>
        {label}
      </SheetClose>
    </li>
  );
}
