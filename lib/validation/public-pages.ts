import { z } from "zod";

const actionSchema = z.object({ label: z.string().min(1), href: z.string().startsWith("/") });

export const interiorPageHeroSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  primaryAction: actionSchema,
  secondaryAction: actionSchema,
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(1),
});

const companySchema = z.object({
  legalName: z.string().min(1),
  displayName: z.string().min(1),
  slug: z.string().min(1),
  businesses: z.array(z.string().min(1)),
});

const statisticSchema = z.object({ value: z.string().min(1), label: z.string().min(1), note: z.string().min(1) });
const legalDocumentSchema = z.object({
  type: z.string().min(1),
  title: z.string().min(1),
  issuer: z.string().min(1).optional(),
  reference: z.string().min(1).optional(),
  dateLabel: z.string().min(1),
  date: z.string().min(1),
  description: z.string().min(1).optional(),
  fileUrl: z.string().min(1).optional(),
  thumbnailUrl: z.string().min(1).optional(),
});
const businessSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  description: z.string().min(1),
  href: z.string().startsWith("/"),
  accent: z.enum(["water", "agro", "industry", "real-estate", "transport", "recycling"]),
  image: z.string().startsWith("/").optional(),
  imageAlt: z.string().min(1).optional(),
  publicationNote: z.string().min(1).optional(),
});

export const aboutPageContentSchema = z.object({
  hero: interiorPageHeroSchema,
  whoWeAre: z.string().min(1),
  ownerMessage: z.string().min(1),
  vision: z.string().min(1),
  mission: z.string().min(1),
  values: z.array(z.string().min(1)).min(1),
  motto: z.string().min(1),
  companies: z.array(companySchema),
  statistics: z.array(statisticSchema),
  legalDocuments: z.array(legalDocumentSchema),
});

export const businessesPageContentSchema = z.object({
  hero: interiorPageHeroSchema,
  businesses: z.array(businessSchema),
  companies: z.array(companySchema),
});
