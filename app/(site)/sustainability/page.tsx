import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { isPublicPage } from "@/lib/queries/site-chrome";
import { getPageMetadata } from "@/lib/queries/metadata";

export const dynamic = "force-dynamic";
const fallbackMetadata: Metadata = { title: "Sustainability" };
export function generateMetadata() { return getPageMetadata("/sustainability", fallbackMetadata); }

export default async function SustainabilityPage() {
  if (await isPublicPage("/businesses/recycling")) redirect("/businesses/recycling");
  notFound();
}
