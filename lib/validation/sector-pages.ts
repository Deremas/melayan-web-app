import { z } from "zod";

import { productSummarySchema } from "@/lib/validation/nova";
import { interiorPageHeroSchema } from "@/lib/validation/public-pages";

export const sectorPageContentSchema = z.object({
  name: z.string().min(1), shortName: z.string().min(1), slug: z.string().min(1), description: z.string().min(1),
  accent: z.enum(["water", "agro", "industry", "real-estate", "transport", "recycling"]),
  companyName: z.string().min(1).optional(), hero: interiorPageHeroSchema, products: z.array(productSummarySchema),
});
