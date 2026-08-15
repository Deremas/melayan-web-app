import "server-only";

import { homepageContent, type HomepageContent } from "@/lib/content/homepage";
import { homepageContentSchema } from "@/lib/validation/homepage";

export async function getHomepageContent(): Promise<HomepageContent> {
  return homepageContentSchema.parse(homepageContent);
}
