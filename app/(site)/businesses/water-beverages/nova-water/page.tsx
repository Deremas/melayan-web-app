import type { Metadata } from "next";

import { NovaPage } from "@/components/nova/nova-page";
import { getNovaPageContent } from "@/lib/queries/nova";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";
const fallbackMetadata: Metadata = { title: "Nova Water Ethiopia — 10L, 15L & 20L", description: "Explore Nova Water 10L, 15L, and 20L formats, quality information, corporate supply, and distribution enquiries in Ethiopia." };
export function generateMetadata() { return getPageMetadata("/businesses/water-beverages/nova-water", fallbackMetadata); }
export default async function Page() { return <NovaPage content={await getNovaPageContent()} />; }
