import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectorPage } from "@/components/business/sector-page";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getSectorPageContent } from "@/lib/queries/sector-pages";
export const dynamic="force-dynamic";
const fallbackMetadata:Metadata={title:"Packaging",description:"Explore packaging capabilities across Melayan Group."};
export function generateMetadata(){return getPageMetadata("/businesses/packaging",fallbackMetadata);}
export default async function Page(){const content=await getSectorPageContent("packaging");if(!content)notFound();return <SectorPage content={content}/>;}
