import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { LeadPage } from "@/components/leads/lead-page";
import { PublicLeadForm } from "@/components/leads/public-lead-form";
import { getPageMetadata } from "@/lib/queries/metadata";
const fallbackMetadata:Metadata={title:"Request a Product or Supply Quote",description:"Request a quote for Nova Water, agro-processing, packaging, transportation, distribution, or other Melayan business needs."};
export function generateMetadata(){return getPageMetadata("/get-a-quote",fallbackMetadata);}
export default function Page(){return <LeadPage title="Request a quote" description="Start with the product or business area, quantity, location, and timing needed for a useful response." asideTitle="A structured request, ready for review." asideBody="Provide the details available to you. Commercial terms and availability are confirmed after review."><PublicLeadForm kind="quote" submissionKey={randomUUID()}/></LeadPage>}
