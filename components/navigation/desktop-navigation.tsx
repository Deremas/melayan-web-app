"use client";

import { ChevronDown, MoveRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import type { SiteChrome } from "@/lib/queries/site-chrome";
import { cn } from "@/lib/utils";

const accentClasses = {
  water: "border-water",
  agro: "border-agro",
  industry: "border-industry",
  "real-estate": "border-real-estate",
  transport: "border-transport",
  recycling: "border-recycling",
};

const groupLabels = {
  water: "Water & Beverages",
  agro: "Agro Processing",
  industry: "Packaging & Industry",
  "real-estate": "Real Estate",
  transport: "Transportation & Distribution",
  recycling: "Resource Recovery",
};

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname.startsWith(href);
}

export function DesktopNavigation({ navigation }: { navigation: SiteChrome }) {
  const pathname = usePathname();
  const [businessesOpen, setBusinessesOpen] = useState(false);
  const menuId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setBusinessesOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && businessesOpen) {
        setBusinessesOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [businessesOpen]);

  const leading = navigation.primary.filter((item) => ["/", "/about"].includes(item.href));
  const trailing = navigation.primary.filter((item) => !["/", "/about"].includes(item.href));
  const groups = Object.entries(groupLabels)
    .map(([accent, label]) => ({
      accent: accent as keyof typeof groupLabels,
      label,
      items: navigation.businesses.filter((item) => item.accent === accent),
    }))
    .filter((group) => group.items.length);

  return (
    <div ref={rootRef} className="flex items-center">
      <nav aria-label="Primary navigation" className="flex items-center gap-0.5">
        {leading.map((item) => <DesktopLink key={item.href} {...item} active={isCurrent(pathname, item.href)} />)}
        {groups.length ? (
          <button
            ref={triggerRef}
            type="button"
            aria-controls={menuId}
            aria-expanded={businessesOpen}
            className={cn(
              "relative flex h-11 items-center gap-1.5 px-3 text-[0.82rem] font-medium transition-colors duration-150 hover:text-brand",
              "focus-visible:outline-offset-0",
              pathname.startsWith("/businesses") && "text-brand",
            )}
            onClick={() => setBusinessesOpen((open) => !open)}
          >
            Businesses
            <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-150", businessesOpen && "rotate-180")} />
            {(pathname.startsWith("/businesses") || businessesOpen) && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-brand" aria-hidden />}
          </button>
        ) : null}
        {trailing.map((item) => <DesktopLink key={item.href} {...item} active={isCurrent(pathname, item.href)} />)}
      </nav>

      {groups.length ? (
        <div
          id={menuId}
          className={cn(
            "absolute inset-x-0 top-full z-40 border-y border-border bg-surface shadow-[0_20px_40px_-32px_rgba(23,33,29,0.45)]",
            "origin-top transition-[opacity,transform,visibility] duration-200 ease-out",
            businessesOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
          )}
        >
          <div className={cn("grid divide-x divide-border", groups.length === 1 ? "grid-cols-1" : groups.length === 2 ? "grid-cols-2" : groups.length === 3 ? "grid-cols-3" : "grid-cols-5")}>
            {groups.map((group) => (
              <div className={cn("border-t-2 px-6 py-6", accentClasses[group.accent])} key={group.accent}>
                <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-text-muted">{group.label}</p>
                <ul className="mt-4 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noreferrer" : undefined}
                        onClick={() => setBusinessesOpen(false)}
                        className="group flex min-h-10 items-center gap-2 text-sm font-medium text-text-secondary transition-colors duration-150 hover:text-foreground"
                      >
                        <MoveRight aria-hidden className="size-0 text-brand transition-[width] duration-150 group-hover:size-4" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-border px-6 py-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-text-muted">
            <span>Explore Melayan businesses</span>
            <Link href="/businesses" onClick={() => setBusinessesOpen(false)} className="font-semibold text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand">View all businesses</Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function DesktopLink({ label, href, external, active }: { label: string; href: string; external: boolean; active: boolean }) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      aria-current={active ? "page" : undefined}
      className={cn("relative flex h-11 items-center px-3 text-[0.82rem] font-medium transition-colors duration-150 hover:text-brand", active && "text-brand")}
    >
      {label}
      {active ? <span className="absolute inset-x-3 bottom-0 h-0.5 bg-brand" aria-hidden /> : null}
    </Link>
  );
}
