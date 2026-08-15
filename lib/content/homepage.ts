export type BusinessAccent =
  | "water"
  | "agro"
  | "industry"
  | "real-estate"
  | "transport"
  | "recycling";

export type HomepageBusiness = {
  name: string;
  shortName: string;
  description: string;
  href: string;
  accent: BusinessAccent;
  image?: string;
  imageAlt?: string;
  contactOnly?: boolean;
};

export type HomepageStatistic = {
  value: string;
  label: string;
  note: string;
};

export type HomepageContent = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryAction: { label: string; href: string };
    secondaryAction: { label: string; href: string };
    image: string;
    imageAlt: string;
  };
  businesses: HomepageBusiness[];
  introduction: {
    eyebrow: string;
    title: string;
    body: string;
    vision: string;
    motto: string;
  };
  statistics: HomepageStatistic[];
  products: Array<{ name: string; category: string; href: string }>;
  legalDocuments: Array<{
    type: string;
    title: string;
    issuer?: string;
    reference?: string;
    dateLabel: string;
    date: string;
    description?: string;
    fileUrl?: string;
    thumbnailUrl?: string;
  }>;
};

export const homepageFallbackContent: HomepageContent = {
  hero: {
    eyebrow: "Diversified Ethiopian enterprise",
    title: "Building quality. Creating value.",
    description: "Manufacturing, agro-processing, packaging, development, and distribution under one shared direction.",
    primaryAction: { label: "Explore our businesses", href: "/businesses" },
    secondaryAction: { label: "About the organization", href: "/about" },
    image: "/images/homepage/melayan-manufacturing-hero.webp",
    imageAlt: "Industrial production machinery arranged across an empty factory floor",
  },
  businesses: [
    { name: "Water & Beverages", shortName: "Water", description: "Explore Nova Water formats and pathways for product, supply, and distribution enquiries.", href: "/businesses/water-beverages", accent: "water", image: "/images/images/nova-jars.png", imageAlt: "Nova Water jars arranged as a product family" },
    { name: "Agro Processing", shortName: "Agro", description: "Explore edible oils and soybean meal from Melex PLC.", href: "/businesses/agro-processing", accent: "agro", image: "/images/homepage/agro-processing.webp", imageAlt: "Sunflower field under a clear sky" },
    { name: "Transportation & Distribution", shortName: "Logistics", description: "A direct route for transport, distribution, and partnership inquiries.", href: "/businesses/transportation-distribution", accent: "transport", image: "/images/nova/nova-water-dispatch.webp", imageAlt: "Workers loading Nova Water jars for dispatch" },
  ],
  introduction: {
    eyebrow: "Melayan businesses",
    title: "Built to create value across essential sectors.",
    body: "Melayan operates across manufacturing, agro-processing, packaging, development, and distribution. Each business has a distinct focus and contributes to one shared direction.",
    vision: "To become a leading and trusted manufacturing and business group recognized for quality, innovation, and sustainable growth.",
    motto: "Dream Big, Start Small.",
  },
  statistics: [
    { value: "305", label: "Employees", note: "Management-supplied" },
    { value: "15,000 m²", label: "Plant size", note: "Management-supplied" },
    { value: "20,000", label: "Jars per day", note: "Management-supplied capacity" },
    { value: "500,000", label: "Bottles per day", note: "Management-supplied capacity" },
  ],
  products: [
    { name: "Nova Water 10L", category: "Water & Beverages", href: "/products/nova-water-10l" },
    { name: "Nova Water 15L", category: "Water & Beverages", href: "/products/nova-water-15l" },
    { name: "Nova Water 20L", category: "Water & Beverages", href: "/products/nova-water-20l" },
    { name: "Sunflower Oil", category: "Agro Processing", href: "/businesses/agro-processing" },
    { name: "Soybean Oil", category: "Agro Processing", href: "/businesses/agro-processing" },
    { name: "Soybean Meal", category: "Agro Processing", href: "/businesses/agro-processing" },
  ],
  legalDocuments: [
    { type: "Business license", title: "Drinking Water & Non-Alcoholic Beverage Manufacturing", reference: "ORO/SEBETA/04/187790/9070541/2011", dateLabel: "First license date", date: "8/9/2008" },
    { type: "Commercial registration", title: "MELAYAN MANUFACTURING PLC", reference: "MT/AA/2/0020610/2005", dateLabel: "First registration date", date: "23/4/2005" },
  ],
};
