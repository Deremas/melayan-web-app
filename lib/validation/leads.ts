import { z } from "zod";

export const MAX_MESSAGE_CHARS = 2000;

const clean = (max: number) =>
  z
    .string()
    .trim()
    .min(1, "This field is required.")
    .max(max, `Use ${max} characters or fewer.`);
const optional = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Use ${max} characters or fewer.`)
    .optional()
    .default("");
const email = z
  .string()
  .trim()
  .email("Enter a valid email address.")
  .max(254)
  .or(z.literal(""));
const phone = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number.")
  .max(40)
  .or(z.literal(""));

const messageField = clean(MAX_MESSAGE_CHARS);

export const interests = [
  "Nova Water",
  "Juice",
  "Carbonated Drinks",
  "Agro Processing",
  "Packaging",
  "Real Estate",
  "Transportation",
  "Distribution",
  "Recycling",
  "Other",
] as const;
export const businessChoices = ["Group / General", ...interests] as const;

const base = z
  .object({
    submissionKey: z.string().uuid(),
    fullName: clean(120),
    organization: optional(160),
    email,
    phone,
    city: optional(120),
    message: messageField,
    consent: z.literal("on", {
      error: "Please confirm that we may use these details to respond.",
    }),
    website: z.string().max(0).optional().default(""),
  })
  .refine((value) => Boolean(value.email || value.phone), {
    message: "Provide an email address or phone number.",
    path: ["email"],
  });

export const contactSchema = z
  .object({
    submissionKey: z.string().uuid(),
    fullName: clean(120),
    organization: optional(160),
    email,
    phone,
    business: z.enum(businessChoices),
    subject: optional(180),
    message: messageField,
    consent: z.literal("on", {
      error: "Please confirm that we may use these details to respond.",
    }),
    website: z.string().max(0).optional().default(""),
  })
  .refine((value) => Boolean(value.email || value.phone), {
    message: "Provide an email address or phone number.",
    path: ["email"],
  });

export const quoteSchema = base.safeExtend({
  interest: z.enum(interests),
  quantity: optional(120),
  deliveryLocation: optional(240),
  timing: optional(160),
});

export const agentSchema = base.safeExtend({
  businessName: clean(160),
  region: clean(120),
  interestedProduct: clean(160),
  businessExperience: clean(2000),
  vehicleAvailability: z.enum([
    "Yes",
    "No",
    "Not currently",
    "Prefer to discuss",
  ]),
});

export const corporateSupplySchema = base.safeExtend({
  interest: z.enum(["Nova Water", "Juice", "Carbonated Drinks", "Other"]),
  quantity: optional(120),
  deliveryLocation: clean(240),
  timing: optional(160),
});

export type LeadActionState = {
  status: "idle" | "error" | "success";
  message?: string;
  reference?: string;
  fieldErrors?: Record<string, string[]>;
};
export const initialLeadActionState: LeadActionState = { status: "idle" };

export function formObject(formData: FormData) {
  return Object.fromEntries(
    Array.from(formData.entries()).filter(
      ([key]) => !key.startsWith("$ACTION_"),
    ),
  );
}
