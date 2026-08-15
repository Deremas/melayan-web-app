import Link, { type LinkProps } from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CtaLinkProps = LinkProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> & {
    children: ReactNode;
    variant?: "default" | "outline" | "ghost";
    showArrow?: boolean;
  };

export function CtaLink({
  children,
  className,
  variant = "default",
  showArrow = true,
  ...props
}: CtaLinkProps) {
  return (
    <Link
      className={cn(buttonVariants({ variant, size: "lg" }), "group", className)}
      {...props}
    >
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight
          aria-hidden="true"
          className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      ) : null}
    </Link>
  );
}
