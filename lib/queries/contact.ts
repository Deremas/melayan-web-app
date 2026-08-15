import "server-only";

import { unstable_cache } from "next/cache";
import { z } from "zod";

import { query } from "@/lib/db";
import { env } from "@/lib/env";

export type PublicContactDetails = {
  company: string;
  address?: string;
  phones?: Array<{ label: string; value: string }>;
  email?: string;
  website?: string;
  contacts?: Array<{
    name: string;
    phones?: Array<{ label: string; value: string }>;
    email?: string;
  }>;
};

const phoneSchema = z.object({ label: z.string().trim().min(1), value: z.string().trim().min(1) });
const publicContactSchema = z.object({
  company: z.string().trim().min(1),
  address: z.string().trim().min(1).optional(),
  phones: z.array(phoneSchema).optional(),
  email: z.string().trim().email().optional(),
  website: z.string().trim().url().optional(),
  contacts: z.array(z.object({
    name: z.string().trim().min(1),
    phones: z.array(phoneSchema).optional(),
    email: z.string().trim().email().optional(),
  })).optional(),
});

async function loadPublicContactDetails(): Promise<PublicContactDetails[]> {
  const configured = await query<{ value: unknown }>(
    `SELECT value FROM site_settings WHERE setting_key='contact.public' AND is_public=true LIMIT 1`,
  );
  const configuredContacts = z.array(publicContactSchema).safeParse(configured.rows[0]?.value);
  if (configuredContacts.success) return configuredContacts.data;

  const result = await query<{display_name:string;address:string|null;phone:string|null;email:string|null;website:string|null}>(
    `SELECT display_name,address,phone,email,website
     FROM companies
     WHERE is_active=true
       AND (NULLIF(address,'') IS NOT NULL OR NULLIF(phone,'') IS NOT NULL OR NULLIF(email,'') IS NOT NULL OR NULLIF(website,'') IS NOT NULL)
     ORDER BY sort_order,display_name`,
  );
  return result.rows.map((row) => ({
    company: row.display_name,
    ...(row.address ? { address: row.address } : {}),
    ...(row.phone ? { phones: [{ label: "Telephone", value: row.phone }] } : {}),
    ...(row.email ? { email: row.email } : {}),
    ...(row.website ? { website: row.website } : {}),
  }));
}

const cachedContactDetails = unstable_cache(loadPublicContactDetails, ["public-contact-details"], {
  revalidate: 300,
  tags: ["public-content", "site-chrome"],
});

export async function getPublicContactDetails() {
  if (!env.DATABASE_URL) return [];
  return cachedContactDetails();
}
