import { Container } from "@/components/layout/container";
import { CtaLink } from "@/components/ui/cta-link";

export function PartnershipCta() {
  return (
    <section className="bg-industry py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/62">Work with us</p>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance sm:text-5xl lg:text-6xl">Start the right conversation with the right business.</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">Choose the inquiry route that best matches your product, supply, distribution, project, or partnership need.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <CtaLink href="/contact" className="bg-white text-industry hover:bg-white/90">Contact the group</CtaLink>
            <CtaLink href="/businesses" variant="outline" className="border-white/45 text-white hover:border-white hover:bg-white/10 hover:text-white">Choose a business</CtaLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
