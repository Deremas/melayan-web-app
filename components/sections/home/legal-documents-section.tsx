import { FileCheck2, Landmark } from "lucide-react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { DocumentViewer } from "@/components/media/document-viewer";
import type { PublicLegalDocument } from "@/lib/content/public-pages";

export function LegalDocumentsSection({ documents }: { documents: PublicLegalDocument[] }) {
  if (!documents.length) return null;

  return (
    <Section className="border-b border-border bg-background">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <SectionHeading
            eyebrow="Public records"
            title="Licenses and registrations, identified clearly."
            description="Public records are presented by their actual document type. A record appears here only when it is approved for publication."
          />
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {documents.map((document, index) => {
              return (
                <article
                  className="flex min-w-0 flex-col bg-surface"
                  key={`${document.type}-${document.reference ?? index}`}
                >
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <FileCheck2 aria-hidden className="size-6 shrink-0 text-brand" strokeWidth={1.6} />
                      <p className="text-right font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-text-muted">
                        {document.type}
                      </p>
                    </div>
                    <h3 className="mt-7 text-xl font-semibold tracking-tight">{document.title}</h3>
                    {document.issuer ? (
                      <p className="mt-3 flex items-start gap-2 text-sm leading-6 text-text-secondary">
                        <Landmark aria-hidden className="mt-1 size-4 shrink-0" />
                        {document.issuer}
                      </p>
                    ) : null}
                    {document.description ? (
                      <p className="mt-4 text-sm leading-6 text-text-secondary">{document.description}</p>
                    ) : null}
                    <dl className="mt-5 grid gap-4 border-t border-border pt-5 text-sm">
                      {document.reference ? (
                        <div>
                          <dt className="text-text-muted">Reference</dt>
                          <dd className="mt-1 break-words font-medium">{document.reference}</dd>
                        </div>
                      ) : null}
                      <div>
                        <dt className="text-text-muted">{document.dateLabel}</dt>
                        <dd className="mt-1 font-medium">{document.date}</dd>
                      </div>
                    </dl>
                    {document.fileUrl ? (
                      <div className="mt-auto pt-6">
                        <DocumentViewer fileUrl={document.fileUrl} title={document.title} />
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </Section>
  );
}
