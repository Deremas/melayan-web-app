import type { Metadata } from "next";

import { NovaPage } from "@/components/nova/nova-page";
import { getPageMetadata } from "@/lib/queries/metadata";
import { getNovaPageContent } from "@/lib/queries/nova";

const fallbackMetadata: Metadata = {
  title: "Nova Water Ethiopia — 10L, 15L & 20L",
  description:
    "Explore Nova Water 10L, 15L, and 20L formats, quality information, corporate supply, and distribution enquiries in Ethiopia.",
};

export function generateMetadata() {
  return getPageMetadata("/businesses/water-beverages", fallbackMetadata);
}

export default async function WaterBeveragesPage() {
  return <NovaPage content={await getNovaPageContent()} />;
}
