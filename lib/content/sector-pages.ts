import type { BusinessAccent } from "@/lib/content/homepage";
import { media } from "@/lib/content/media";
import { agroProducts, type ProductSummary } from "@/lib/content/nova";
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

export const sectorPagesContent: Record<string, SectorPageContent> = {
  "agro-processing": {
    name: "Agro Processing",
    shortName: "Agro",
    slug: "agro-processing",
    accent: "agro",
    companyName: "Melex PLC",
    description: "Edible oils and soybean meal from Melex PLC.",
    hero: {
      eyebrow: "Melex PLC / Agro Processing",
      title: "Essential products for everyday markets.",
      description: "Explore edible oils and soybean meal from Melex PLC.",
      primaryAction: {
        label: "Explore products",
        href: "/products?category=agro",
      },
      secondaryAction: { label: "Request a quote", href: "/get-a-quote" },
      image: media.agroProcessing,
      imageAlt: "Conceptual image of an edible-oil packaging environment",
    },
    products: agroProducts,
  },
};
