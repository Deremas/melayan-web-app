import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectorPage } from "@/components/business/sector-page";
import { getSectorPageContent } from "@/lib/queries/sector-pages";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic="force-dynamic";
const fallbackMetadata:Metadata={title:"Agro Processing Products — Melex PLC Ethiopia",description:"Explore sunflower oil, soybean oil, and soybean meal products from Melex PLC in Ethiopia."};
export function generateMetadata(){return getPageMetadata("/businesses/agro-processing",fallbackMetadata);}
export default async function Page(){const content=await getSectorPageContent("agro-processing");if(!content)notFound();return <SectorPage content={content}/>;}
