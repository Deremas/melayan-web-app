import { randomUUID } from "node:crypto";
import type { Metadata } from "next";

import { LeadPage } from "@/components/leads/lead-page";
import { PublicLeadForm } from "@/components/leads/public-lead-form";
import { getPublicContactDetails } from "@/lib/queries/contact";
import { getPageMetadata } from "@/lib/queries/metadata";

const fallbackMetadata: Metadata = {
  title: "Contact Melayan Ethiopia",
  description:
    "Contact Melayan about Nova Water, agro-processing products, supply, distribution, and partnerships.",
};
export function generateMetadata() {
  return getPageMetadata("/contact", fallbackMetadata);
}

export default async function Page() {
  const contactDetails = await getPublicContactDetails();
  return (
    <LeadPage
      title="Contact Melayan"
      description="Choose the business area and send us a message."
      asideTitle="A direct contact line."
      asideBody="Your message is saved securely and emailed with the business context you select."
      contactDetails={contactDetails}
    >
      <PublicLeadForm kind="contact" submissionKey={randomUUID()} />
    </LeadPage>
  );
}
