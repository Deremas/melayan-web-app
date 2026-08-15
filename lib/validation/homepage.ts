import { z } from "zod";

const actionSchema = z.object({
  label: z.string().trim().min(1),
  href: z.string().trim().startsWith("/"),
});

export const homepageContentSchema = z.object({
  hero: z.object({
    eyebrow: z.string().trim().min(1),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    primaryAction: actionSchema,
    secondaryAction: actionSchema,
    image: z.string().trim().startsWith("/"),
    imageAlt: z.string().trim().min(1),
  }),
  businesses: z.array(
    z.object({
      name: z.string().trim().min(1),
      shortName: z.string().trim().min(1),
      description: z.string().trim().min(1),
      href: z.string().trim().startsWith("/"),
      accent: z.enum(["water", "agro", "industry", "real-estate", "transport", "recycling"]),
      image: z.string().trim().startsWith("/").optional(),
      imageAlt: z.string().trim().min(1).optional(),
      publicationNote: z.string().trim().min(1).optional(),
    }),
  ),
  introduction: z.object({
    eyebrow: z.string().trim().min(1),
    title: z.string().trim().min(1),
    body: z.string().trim().min(1),
    vision: z.string().trim().min(1),
    motto: z.string().trim().min(1),
  }),
  statistics: z.array(
    z.object({
      value: z.string().trim().min(1),
      label: z.string().trim().min(1),
      note: z.string().trim().min(1),
    }),
  ),
  products: z.array(
    z.object({
      name: z.string().trim().min(1),
      category: z.string().trim().min(1),
      href: z.string().trim().startsWith("/"),
    }),
  ),
  legalDocuments: z.array(
    z.object({
      type: z.string().trim().min(1),
      title: z.string().trim().min(1),
      issuer: z.string().trim().min(1).optional(),
      reference: z.string().trim().min(1).optional(),
      dateLabel: z.string().trim().min(1),
      date: z.string().trim().min(1),
      description: z.string().trim().min(1).optional(),
      fileUrl: z.string().trim().min(1).optional(),
      thumbnailUrl: z.string().trim().min(1).optional(),
    }),
  ),
});
