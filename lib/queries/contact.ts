import "server-only";

import {
  publicContactDetails,
  type PublicContactDetails,
} from "@/lib/content/contact";

export type { PublicContactDetails };

export async function getPublicContactDetails() {
  return publicContactDetails;
}
