import type { Metadata } from "next";

import { QualityPage } from "@/components/quality/quality-page";
import { getQualityPageContent } from "@/lib/queries/nova";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";
const fallbackMetadata:Metadata={title:"Quality Commitment",description:"Explore Melayan product, manufacturing, and corporate-record principles."};
export function generateMetadata(){return getPageMetadata("/quality",fallbackMetadata);}
export default async function Page(){return <QualityPage content={await getQualityPageContent()}/>;}
