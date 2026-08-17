import {
  CheckCircle2,
  Clock3,
  Globe2,
  Inbox,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { SiteBreadcrumbs } from "@/components/navigation/site-breadcrumbs";
import type { PublicContactDetails } from "@/lib/queries/contact";

const phoneHref = (value: string) => `tel:${value.replace(/[^+\d]/g, "")}`;

type LeadPageProps = {
  title: string;
  description: string;
  asideTitle: string;
  asideBody: string;
  contactDetails?: PublicContactDetails[];
  children: React.ReactNode;
};

export function LeadHero({
  title,
  description,
}: Pick<LeadPageProps, "title" | "description">) {
  return (
    <section className="border-b border-border bg-brand text-white">
      <Container>
        <div className="py-8 [&_a]:text-white/60 [&_[data-slot=breadcrumb-page]]:text-white/75 [&_[data-slot=breadcrumb-separator]]:text-white/35">
          <SiteBreadcrumbs items={[{ label: title }]} />
        </div>
        <div className="grid gap-8 pb-14 pt-6 lg:grid-cols-12 lg:pb-20">
          <div className="lg:col-span-8">
            <h1 className="max-w-4xl text-[clamp(2.8rem,7vw,6.7rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
              {title}
            </h1>
          </div>
          <p className="self-end text-lg leading-8 text-white/70 lg:col-span-4">
            {description}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function LeadFormSection({
  asideTitle,
  asideBody,
  contactDetails = [],
  children,
}: Omit<LeadPageProps, "title" | "description">) {
  return (
    <section className="bg-surface py-14 sm:py-20">
      <Container>
        <div className="grid min-w-0 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-16">
          <div className="min-w-0">{children}</div>
          <aside className="space-y-5 lg:sticky lg:top-24">
            <div className="border-t-2 border-brand bg-background p-6">
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-brand">
                What happens next
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight">
                {asideTitle}
              </h2>
              <p className="mt-3 text-sm leading-6 text-text-secondary">
                {asideBody}
              </p>
              <ul className="mt-6 border-t border-border text-sm text-text-secondary">
                <li className="flex gap-3 border-b border-border py-4">
                  <Inbox
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-water"
                  />
                  Your request is emailed for review
                </li>
                <li className="flex gap-3 border-b border-border py-4">
                  <Clock3
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-water"
                  />
                  We will review the submitted details
                </li>
                <li className="flex gap-3 py-4">
                  <ShieldCheck
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-water"
                  />
                  A response uses the contact method you provide
                </li>
              </ul>
            </div>
            {contactDetails.length ? (
              <ContactDetails details={contactDetails} />
            ) : null}
          </aside>
        </div>
      </Container>
    </section>
  );
}

export function LeadPage({ title, description, ...props }: LeadPageProps) {
  return (
    <>
      <LeadHero title={title} description={description} />
      <LeadFormSection {...props} />
    </>
  );
}

function ContactDetails({ details }: { details: PublicContactDetails[] }) {
  return (
    <div className="border border-border bg-background p-6">
      <div className="mt-5 space-y-6">
        {details.map((contact) => (
          <section key={contact.company}>
            <h2 className="font-semibold">{contact.company}</h2>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-text-secondary">
              {contact.address ? (
                <li className="flex gap-3">
                  <MapPin
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-water"
                  />
                  <span>{contact.address}</span>
                </li>
              ) : null}
              {contact.phones?.map((phone) => (
                <li
                  className="flex gap-3"
                  key={`${phone.label}-${phone.value}`}
                >
                  <Phone
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-water"
                  />
                  <span>
                    <span className="block font-medium text-foreground">
                      {phone.label}
                    </span>
                    <a
                      className="break-all underline underline-offset-4"
                      href={phoneHref(phone.value)}
                    >
                      {phone.value}
                    </a>
                  </span>
                </li>
              ))}
              {contact.email ? (
                <li className="flex gap-3">
                  <Mail
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-water"
                  />
                  <a
                    className="break-all underline underline-offset-4"
                    href={`mailto:${contact.email}`}
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              {contact.website ? (
                <li className="flex gap-3">
                  <Globe2
                    aria-hidden
                    className="mt-1 size-4 shrink-0 text-water"
                  />
                  <a
                    className="underline underline-offset-4"
                    href={contact.website}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Website
                  </a>
                </li>
              ) : null}
            </ul>
            {contact.contacts?.map((person) => (
              <div
                className="mt-5 border-t border-border pt-5"
                key={person.name}
              >
                <h3 className="text-sm font-semibold">{person.name}</h3>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-text-secondary">
                  {person.phones?.map((phone) => (
                    <li
                      className="flex gap-3"
                      key={`${person.name}-${phone.value}`}
                    >
                      <Phone
                        aria-hidden
                        className="mt-1 size-4 shrink-0 text-water"
                      />
                      <span>
                        <span className="block font-medium text-foreground">
                          {phone.label}
                        </span>
                        <a
                          className="break-all underline underline-offset-4"
                          href={phoneHref(phone.value)}
                        >
                          {phone.value}
                        </a>
                      </span>
                    </li>
                  ))}
                  {person.email ? (
                    <li className="flex gap-3">
                      <Mail
                        aria-hidden
                        className="mt-1 size-4 shrink-0 text-water"
                      />
                      <a
                        className="break-all underline underline-offset-4"
                        href={`mailto:${person.email}`}
                      >
                        {person.email}
                      </a>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}

export function LeadSuccess({
  message,
  reference,
}: {
  message: string;
  reference: string;
}) {
  return (
    <div
      className="border border-success/35 bg-success/6 p-6 sm:p-8"
      role="status"
    >
      <CheckCircle2 aria-hidden className="size-8 text-success" />
      <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-success">
        Submission received
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight">{message}</h2>
      <p className="mt-5 text-sm text-text-secondary">
        Keep this reference if you need to follow up.
      </p>
      <p className="mt-2 w-fit border border-success/30 bg-surface px-3 py-2 font-mono text-sm font-semibold tracking-[0.08em] text-success">
        {reference}
      </p>
    </div>
  );
}
