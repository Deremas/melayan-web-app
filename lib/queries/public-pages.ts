import "server-only";

import {
  aboutPageContent,
  businessesPageContent,
} from "@/lib/content/public-pages";
import {
  aboutPageContentSchema,
  businessesPageContentSchema,
} from "@/lib/validation/public-pages";

export async function getAboutPageContent() {
  return aboutPageContentSchema.parse(aboutPageContent);
}

export async function getBusinessesPageContent() {
  return businessesPageContentSchema.parse(businessesPageContent);
}
