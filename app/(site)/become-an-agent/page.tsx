import { randomUUID } from "node:crypto";
import type { Metadata } from "next";
import { AgentLandingPage } from "@/components/leads/agent-landing-page";
import { PublicLeadForm } from "@/components/leads/public-lead-form";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getPublicContactDetails } from "@/lib/queries/contact";
const fallbackMetadata:Metadata={title:"Become a Nova Water Agent in Ethiopia",description:"Submit an expression of interest for Nova Water distribution and agency opportunities in Ethiopia."};
export function generateMetadata(){return getPageMetadata("/become-an-agent",fallbackMetadata);}
export default async function Page(){const contactDetails=await getPublicContactDetails();return <AgentLandingPage contactDetails={contactDetails}><PublicLeadForm kind="agent" submissionKey={randomUUID()}/></AgentLandingPage>}
