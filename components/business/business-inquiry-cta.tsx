import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/ui/cta-link";

export function BusinessInquiryCta({ title = "Start with the right business.", description = "Tell us what you need and choose the business area that best matches your inquiry." }: { title?: string; description?: string }) {
  return (
    <section className="bg-industry py-16 text-white sm:py-20">
      <Container className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-white/58">Work with us</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">{description}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <CtaLink href="/contact" className="bg-white text-industry hover:bg-white/90">Contact the group</CtaLink>
          <CtaLink href="/get-a-quote" variant="outline" className="border-white/45 text-white hover:border-white hover:bg-white/10 hover:text-white">Request a quote</CtaLink>
        </div>
      </Container>
    </section>
  );
}
