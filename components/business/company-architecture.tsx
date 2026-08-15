import { Building2 } from "lucide-react";

import { BusinessPageSection } from "@/components/business/business-page-section";
import type { CompanySummary } from "@/lib/content/public-pages";

export function CompanyArchitecture({ companies }: { companies: CompanySummary[] }) {
  return (
    <BusinessPageSection className="bg-surface" eyebrow="Group companies" title="Distinct companies. One shared direction." description="Explore each company and the business areas it leads across the group.">
      <div className="border-t border-border">
        {companies.map((company, index) => (
          <article className="grid gap-5 border-b border-border py-7 sm:grid-cols-[auto_1fr]" key={company.slug}>
            <div className="grid size-11 place-items-center border border-border text-brand"><Building2 aria-hidden="true" className="size-5" strokeWidth={1.6} /></div>
            <div>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-muted">Company {String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{company.displayName}</h3>
              <p className="mt-2 text-xs uppercase tracking-[0.1em] text-text-muted">Legal name: {company.legalName}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {company.businesses.map((business) => <span className="border border-border px-2.5 py-1 text-xs text-text-secondary" key={business}>{business}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </BusinessPageSection>
  );
}
