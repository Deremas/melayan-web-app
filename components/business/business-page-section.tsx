import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { cn } from "@/lib/utils";

type BusinessPageSectionProps = React.ComponentPropsWithoutRef<"section"> & {
  eyebrow?: string;
  title: string;
  description?: string;
  contentClassName?: string;
};

export function BusinessPageSection({ eyebrow, title, description, contentClassName, className, children, ...props }: BusinessPageSectionProps) {
  return (
    <Section className={cn("border-b border-border", className)} {...props}>
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <div className={contentClassName}>{children}</div>
        </div>
      </Container>
    </Section>
  );
}
