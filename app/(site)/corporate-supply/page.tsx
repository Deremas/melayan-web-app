import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { LeadPage } from "@/components/leads/lead-page";
import { PublicLeadForm } from "@/components/leads/public-lead-form";
import { getPageMetadata } from "@/lib/queries/metadata";
const fallbackMetadata:Metadata={title:"Corporate Supply",description:"Prepare a Nova Water supply discussion for your organization."};
export function generateMetadata(){return getPageMetadata("/corporate-supply",fallbackMetadata);}
export default function Page(){return <LeadPage title="Corporate supply" description="Prepare a clear supply discussion for workplaces, institutions, and other organizations." asideTitle="A practical procurement starting point." asideBody="Provide an estimated order pattern and delivery area. Availability, scheduling, and commercial terms require review."><PublicLeadForm kind="corporate" submissionKey={randomUUID()}/></LeadPage>}
