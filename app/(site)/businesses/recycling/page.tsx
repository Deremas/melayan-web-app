import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectorPage } from "@/components/business/sector-page";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getSectorPageContent } from "@/lib/queries/sector-pages";
export const dynamic="force-dynamic";
const fallbackMetadata:Metadata={title:"Resource Recovery",description:"Explore resource-recovery capabilities across Melayan Group."};
export function generateMetadata(){return getPageMetadata("/businesses/recycling",fallbackMetadata);}
export default async function Page(){const content=await getSectorPageContent("recycling");if(!content)notFound();return <SectorPage content={content}/>;}
