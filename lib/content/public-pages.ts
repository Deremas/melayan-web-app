import { homepageContent, type HomepageBusiness, type HomepageContent, type HomepageStatistic } from "@/lib/content/homepage";
import { media } from "@/lib/content/media";

export type InteriorPageHero = HomepageContent["hero"];

export type CompanySummary = {
  legalName: string;
  displayName: string;
  slug: string;
  businesses: string[];
};

export type PublicLegalDocument = HomepageContent["legalDocuments"][number];

export type AboutPageContent = {
  hero: InteriorPageHero;
  whoWeAre: string;
  ownerMessage: string;
  vision: string;
  mission: string;
  values: string[];
  motto: string;
  companies: CompanySummary[];
  statistics: HomepageStatistic[];
  legalDocuments: PublicLegalDocument[];
};

export type BusinessesPageContent = {
  hero: InteriorPageHero;
  businesses: HomepageBusiness[];
  companies: CompanySummary[];
};

export const aboutPageContent: AboutPageContent = {
  hero: {
    eyebrow: "About the organization",
    title: "One vision. Multiple businesses.",
    description:
      "Manufacturing, agro-processing, development, and distribution businesses working toward one shared vision.",
    primaryAction: { label: "Explore our businesses", href: "/businesses" },
    secondaryAction: {
      label: "View legal records",
      href: "/about#legal-records",
    },
    image: media.injectionRoom,
    imageAlt:
      "Packaging production machinery inside the Melayan manufacturing environment",
  },
  whoWeAre: homepageContent.introduction.body,
  ownerMessage:
    "Welcome to our company. We believe that every great achievement begins with a bold vision and a humble first step. Our guiding motto is “Dream Big, Start Small.” It reminds us that success is built through determination, continuous improvement, and a commitment to excellence. Thank you for visiting us—we look forward to building a better future together.",
  vision: homepageContent.introduction.vision,
  mission:
    "To create value through high-quality products, responsible business practices, and continuous innovation while contributing to the growth of our customers, employees, and communities.",
  values: [
    "Integrity",
    "Quality",
    "Innovation",
    "Customer Commitment",
    "Teamwork",
    "Sustainability",
  ],
  motto: homepageContent.introduction.motto,
  companies: [
    {
      legalName: "MELAYAN MANUFACTURING PLC",
      displayName: "Melayan Manufacturing PLC",
      slug: "melayan-manufacturing",
      businesses: ["Water & Beverages"],
    },
    {
      legalName: "MELEX PLC",
      displayName: "Melex PLC",
      slug: "melex",
      businesses: ["Agro Processing"],
    },
    {
      legalName: "BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC",
      displayName: "Bonanza Construction, Industry & Transport PLC",
      slug: "bonanza-construction-industry-transport",
      businesses: ["Packaging", "Real Estate", "Transportation & Distribution"],
    },
  ],
  statistics: homepageContent.statistics,
  legalDocuments: homepageContent.legalDocuments,
};

export const businessesPageContent: BusinessesPageContent = {
  hero: {
    eyebrow: "Our business portfolio",
    title: "Choose the business that matters to you.",
    description:
      "One connected corporate experience with a direct path into each product, capability, project, or partnership area.",
    primaryAction: {
      label: "Browse the portfolio",
      href: "/businesses#portfolio",
    },
    secondaryAction: { label: "Contact the group", href: "/contact" },
    image: media.jarsInWarehouse,
    imageAlt: "Finished Nova Water jars stored and ready for distribution",
  },
  businesses: homepageContent.businesses,
  companies: aboutPageContent.companies,
};
