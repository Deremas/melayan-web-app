import "server-only";

import { sectorPagesContent, type SectorPageContent } from "@/lib/content/sector-pages";
import { sectorPageContentSchema } from "@/lib/validation/sector-pages";

export async function getSectorPageContent(
  slug: string,
): Promise<SectorPageContent | null> {
  const content = sectorPagesContent[slug];
  return content ? sectorPageContentSchema.parse(content) : null;
}
