"use server";

import { deliverLead } from "@/lib/leads/submit";
import {
  agentSchema,
  contactSchema,
  corporateSupplySchema,
  formObject,
  quoteSchema,
  type LeadActionState,
} from "@/lib/validation/leads";
import type { ZodType } from "zod";

const businessSlug: Record<string, string | undefined> = {
  "Nova Water": "water-beverages",
  "Agro Processing": "agro-processing",
  Packaging: "packaging",
  "Real Estate": "real-estate",
  Transportation: "transportation-distribution",
  Distribution: "transportation-distribution",
  Recycling: "recycling",
};

const fail = (message: string): LeadActionState => ({ status: "error", message });

async function execute<T extends { website?: string }>(
  schema: ZodType<T>,
  formData: FormData,
  build: (data: T) => Parameters<typeof deliverLead>[0],
): Promise<LeadActionState> {
  const parsed = schema.safeParse(formObject(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }
  if (parsed.data.website) return fail("Submission could not be accepted.");

  try {
    const saved = await deliverLead(build(parsed.data));
    return {
      status: "success",
      message: "Thank you. Your request has been received.",
      reference: saved.reference,
    };
  } catch {
    return fail(
      "We could not send your request right now. Please try again shortly or email Ayubgwg@gmail.com.",
    );
  }
}

export async function submitContact(_state: LeadActionState, formData: FormData) {
  return execute(contactSchema, formData, (d) => ({
    leadType: "CONTACT",
    submissionKey: d.submissionKey,
    fullName: d.fullName,
    organization: d.organization,
    email: d.email,
    phone: d.phone,
    message: d.message,
    sourcePath: "/contact",
    businessSlug: businessSlug[d.business],
    detail: { subject: d.subject, business: d.business },
  }));
}

export async function submitQuote(_state: LeadActionState, formData: FormData) {
  return execute(quoteSchema, formData, (d) => ({
    leadType: "QUOTE",
    submissionKey: d.submissionKey,
    fullName: d.fullName,
    organization: d.organization,
    email: d.email,
    phone: d.phone,
    city: d.city,
    message: d.message,
    sourcePath: "/get-a-quote",
    businessSlug: businessSlug[d.interest],
    detail: {
      interest: d.interest,
      quantity: d.quantity,
      deliveryLocation: d.deliveryLocation,
      timing: d.timing,
    },
  }));
}

export async function submitCorporateSupply(
  _state: LeadActionState,
  formData: FormData,
) {
  return execute(corporateSupplySchema, formData, (d) => ({
    leadType: "CORPORATE_SUPPLY",
    submissionKey: d.submissionKey,
    fullName: d.fullName,
    organization: d.organization,
    email: d.email,
    phone: d.phone,
    city: d.city,
    message: d.message,
    sourcePath: "/corporate-supply",
    businessSlug: "water-beverages",
    detail: {
      interest: d.interest,
      quantity: d.quantity,
      deliveryLocation: d.deliveryLocation,
      timing: d.timing,
    },
  }));
}

export async function submitAgentApplication(
  _state: LeadActionState,
  formData: FormData,
) {
  return execute(agentSchema, formData, (d) => ({
    leadType: "AGENT_APPLICATION",
    submissionKey: d.submissionKey,
    fullName: d.fullName,
    organization: d.businessName,
    email: d.email,
    phone: d.phone,
    city: d.city,
    message: d.message,
    sourcePath: "/become-an-agent",
    businessSlug: "water-beverages",
    detail: {
      businessName: d.businessName,
      region: d.region,
      city: d.city,
      interestedProduct: d.interestedProduct,
      businessExperience: d.businessExperience,
      vehicleAvailability: d.vehicleAvailability,
    },
  }));
}
