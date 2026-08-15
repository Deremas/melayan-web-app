import { z } from "zod";

import { interiorPageHeroSchema } from "@/lib/validation/public-pages";

export const productSummarySchema = z.object({
  name: z.string().min(1), slug: z.string().min(1), category: z.string().min(1), categorySlug: z.string().min(1),
  business: z.string().min(1), businessSlug: z.string().min(1), description: z.string().min(1),
  sizeText: z.string().min(1).optional(), unit: z.string().min(1).optional(),
  image: z.string().startsWith("/").optional(), imageAlt: z.string().min(1).optional(),
});

const qualityFeatureSchema = z.object({
  title: z.string().min(1), description: z.string().min(1), icon: z.string().min(1), sourceNote: z.string().min(1),
});
const legalDocumentSchema = z.object({
  type: z.string().min(1), title: z.string().min(1), issuer: z.string().min(1).optional(), reference: z.string().min(1).optional(), dateLabel: z.string().min(1), date: z.string().min(1),
  description: z.string().min(1).optional(), fileUrl: z.string().min(1).optional(), thumbnailUrl: z.string().min(1).optional(),
});
const processStepSchema = z.object({ title: z.string().min(1), description: z.string().min(1).optional(), image: z.string().min(1).optional(), imageAlt: z.string().min(1).optional() });
const certificationSchema = z.object({ title: z.string().min(1), issuer: z.string().min(1).optional(), reference: z.string().min(1).optional(), issueDate: z.string().min(1).optional(), expiryDate: z.string().min(1).optional(), description: z.string().min(1).optional(), fileUrl: z.string().min(1).optional() });

export const productDetailSchema = productSummarySchema.extend({
  packagingDetails: z.string().min(1).optional(), features: z.array(z.string().min(1)), suitableUses: z.array(z.string().min(1)),
  gallery: z.array(z.object({ image: z.string().startsWith("/"), imageAlt: z.string().min(1) })), related: z.array(productSummarySchema),
});

export const novaPageContentSchema = z.object({
  hero: interiorPageHeroSchema, introduction: z.string().min(1),
  statistics: z.array(z.object({ value: z.string().min(1), label: z.string().min(1), note: z.string().min(1) })),
  qualityFeatures: z.array(qualityFeatureSchema), processSteps: z.array(processStepSchema), certifications: z.array(certificationSchema), products: z.array(productSummarySchema),
  gallery: z.array(z.object({ image: z.string().startsWith("/"), imageAlt: z.string().min(1), caption: z.string().min(1) })),
  legalDocuments: z.array(legalDocumentSchema),
});

export const productsPageContentSchema = z.object({ hero: interiorPageHeroSchema, products: z.array(productSummarySchema) });
export const qualityPageContentSchema = z.object({ hero: interiorPageHeroSchema, features: z.array(qualityFeatureSchema), processSteps: z.array(processStepSchema), certifications: z.array(certificationSchema), legalDocuments: z.array(legalDocumentSchema) });
