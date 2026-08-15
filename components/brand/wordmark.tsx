import Link from "next/link";

import { cn } from "@/lib/utils";

type WordmarkProps = {
  className?: string;
  inverse?: boolean;
};

export function Wordmark({ className, inverse = false }: WordmarkProps) {
  return (
    <Link
      href="/"
      aria-label="Melayan home"
      className={cn(
        "group inline-flex min-h-11 items-center gap-3 focus-visible:outline-offset-4",
        inverse ? "text-white" : "text-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 grid-cols-2 gap-0.5 border p-1 transition-colors duration-150",
          inverse
            ? "border-white/40 group-hover:border-white"
            : "border-brand/40 group-hover:border-brand",
        )}
      >
        <span className="bg-water" />
        <span className="bg-agro" />
        <span className="bg-industry" />
        <span className="bg-brand" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-semibold tracking-[0.16em]">MELAYAN</span>
        <span
          className={cn(
            "mt-1 font-mono text-[0.58rem] uppercase tracking-[0.2em] max-[360px]:hidden",
            inverse ? "text-white/60" : "text-text-muted",
          )}
        >
          Multiple businesses. One vision.
        </span>
      </span>
    </Link>
  );
}
