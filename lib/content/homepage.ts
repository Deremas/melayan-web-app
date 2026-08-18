import { media } from "@/lib/content/media";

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
  publicationNote?: string;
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

export const homepageContent: HomepageContent = {
  hero: {
    eyebrow: "Diversified Ethiopian enterprise",
    title: "Building quality. Creating value.",
    description:
      "One corporate platform connecting manufacturing, agro-processing, packaging, development, and distribution businesses.",
    primaryAction: { label: "Explore our businesses", href: "/businesses" },
    secondaryAction: { label: "About the organization", href: "/about" },
    image: media.jarFillingCapping,
    imageAlt:
      "Nova Water jars being filled on the production line inside a clean manufacturing hall",
  },
  businesses: [
    {
      name: "Water & Beverages",
      shortName: "Water",
      description:
        "Nova Water today, with an architecture ready for future beverage lines.",
      href: "/businesses/water-beverages",
      accent: "water",
      image: media.novaJars,
      imageAlt: "Nova Water reusable jars arranged as a product family",
    },
    {
      name: "Agro Processing",
      shortName: "Agro",
      description:
        "Edible oils and soybean meal represented through Melex PLC.",
      href: "/businesses/agro-processing",
      accent: "agro",
      image: media.agroProcessing,
      imageAlt: "Conceptual image of an edible-oil packaging environment",
    },
    {
      name: "Packaging",
      shortName: "Industry",
      description:
        "A dedicated path for approved packaging products, capabilities, and quote requests.",
      href: "/businesses/packaging",
      accent: "industry",
      image: media.packaging,
      imageAlt: "Image representing the packaging business",
      publicationNote: "Profile pending approved content",
    },
    {
      name: "Real Estate",
      shortName: "Development",
      description:
        "A structured home for verified projects, availability, and inquiries.",
      href: "/businesses/real-estate",
      accent: "real-estate",
      image: media.realEstate,
      imageAlt: "Image representing real estate and development",
      publicationNote: "Profile pending approved content",
    },
    {
      name: "Transportation & Distribution",
      shortName: "Logistics",
      description:
        "A direct route for transport, distribution, and partnership inquiries.",
      href: "/businesses/transportation-distribution",
      accent: "transport",
      image: media.transportation,
      imageAlt: "Image representing transportation and distribution",
      publicationNote: "Profile pending approved content",
    },
    {
      name: "Recycling & Resource Recovery",
      shortName: "Sustainability",
      description:
        "A capability area awaiting publication and legal-relationship confirmation.",
      href: "/businesses/recycling",
      accent: "recycling",
      image: media.recycling,
      imageAlt: "Image representing plastic recycling and resource recovery",
      publicationNote: "Publication pending confirmation",
    },
  ],
  introduction: {
    eyebrow: "One umbrella / Multiple businesses",
    title: "Built to create value across essential sectors.",
    body: "The website brings the businesses associated with Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC into one clear corporate experience.",
    vision:
      "To become a leading and trusted manufacturing and business group recognized for quality, innovation, and sustainable growth.",
    motto: "Dream Big, Start Small.",
  },
  statistics: [
    { value: "305", label: "Employees", note: "Management-supplied" },
    { value: "15,000 m²", label: "Plant size", note: "Management-supplied" },
    {
      value: "20,000",
      label: "Jars per day",
      note: "Management-supplied capacity",
    },
    {
      value: "500,000",
      label: "Bottles per day",
      note: "Management-supplied capacity",
    },
  ],
  products: [
    {
      name: "Nova Water 10L",
      category: "Water & Beverages",
      href: "/products/nova-water-10l",
    },
    {
      name: "Nova Water 15L",
      category: "Water & Beverages",
      href: "/products/nova-water-15l",
    },
    {
      name: "Nova Water 20L",
      category: "Water & Beverages",
      href: "/products/nova-water-20l",
    },
    {
      name: "Sunflower Oil",
      category: "Agro Processing",
      href: "/businesses/agro-processing",
    },
    {
      name: "Soybean Oil",
      category: "Agro Processing",
      href: "/businesses/agro-processing",
    },
    {
      name: "Soybean Meal",
      category: "Agro Processing",
      href: "/businesses/agro-processing",
    },
  ],
  legalDocuments: [
    {
      type: "Business license",
      title: "Drinking Water & Non-Alcoholic Beverage Manufacturing",
      reference: "ORO/SEBETA/04/187790/9070541/2011",
      dateLabel: "First license date",
      date: "8/9/2008",
    },
    {
      type: "Commercial registration",
      title: "MELAYAN MANUFACTURING PLC",
      reference: "MT/AA/2/0020610/2005",
      dateLabel: "First registration date",
      date: "23/4/2005",
    },
    {
      type: "Investment license",
      title: "Water Bottling, Beverage and Edible Oil Manufacturing",
      reference: "Document number pending verified entry",
      dateLabel: "Issuer",
      date: "Oromia Regional Government",
    },
  ],
};
