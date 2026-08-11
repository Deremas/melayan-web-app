import { cn } from "@/lib/utils";

type SectionProps = React.ComponentPropsWithoutRef<"section">;

export function Section({ className, ...props }: SectionProps) {
  return <section className={cn("py-16 sm:py-20 lg:py-28", className)} {...props} />;
}
