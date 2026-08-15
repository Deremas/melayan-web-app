import type { BusinessAccent } from "@/lib/content/homepage";
import type { ProductSummary } from "@/lib/content/nova";
import type { InteriorPageHero } from "@/lib/content/public-pages";

export type SectorPageContent = {
  name: string;
  shortName: string;
  slug: string;
  description: string;
  accent: BusinessAccent;
  companyName?: string;
  hero: InteriorPageHero;
  products: ProductSummary[];
};
