import { MapPinned, PackageCheck, Route } from "lucide-react";

import { Container } from "@/components/layout/container";
import { LeadFormSection, LeadHero } from "@/components/leads/lead-page";
import type { PublicContactDetails } from "@/lib/queries/contact";

const applicationDetails = [
  { title: "Operating area", body: "Tell us the region and city where you plan to operate.", icon: MapPinned },
  { title: "Relevant experience", body: "Summarize your sales, distribution, or market experience.", icon: Route },
  { title: "Current capacity", body: "Share the resources currently available to support distribution.", icon: PackageCheck },
] as const;

export function AgentLandingPage({ contactDetails, children }: { contactDetails: PublicContactDetails[]; children: React.ReactNode }) {
  return (
    <>
      <LeadHero title="Become a Nova Water agent" description="Submit an expression of interest for distribution opportunities in your operating area." />
      <section className="border-b border-border bg-background py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-water">Agency applications</p>
              <h2 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl">Start with your market and experience.</h2>
              <p className="mt-5 max-w-xl leading-7 text-text-secondary">This is an application for review, not automatic appointment or ERP registration.</p>
            </div>
            <ol className="grid border-t border-border sm:grid-cols-3">
              {applicationDetails.map((item, index) => {
                const Icon = item.icon;
                return <li className="border-b border-border py-6 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:last:pr-0" key={item.title}><div className="flex items-center justify-between"><Icon aria-hidden className="size-5 text-water" strokeWidth={1.7} /><span className="font-mono text-[0.62rem] text-text-muted">0{index + 1}</span></div><h3 className="mt-6 text-lg font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-text-secondary">{item.body}</p></li>;
              })}
            </ol>
          </div>
        </Container>
      </section>
      <LeadFormSection asideTitle="Application first. Onboarding later." asideBody="Application details are reviewed before any appointment or onboarding step. Submission does not guarantee appointment." contactDetails={contactDetails}>{children}</LeadFormSection>
    </>
  );
}
