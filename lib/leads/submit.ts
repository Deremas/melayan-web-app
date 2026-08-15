import "server-only";

import { leadNotificationRecipient } from "@/lib/services/notifications/recipient";
import { sendLeadEmail } from "@/lib/services/notifications/email";

type LeadType = "CONTACT" | "QUOTE" | "AGENT_APPLICATION" | "CORPORATE_SUPPLY";

export type LeadSubmission = {
  leadType: LeadType;
  submissionKey: string;
  fullName: string;
  organization?: string;
  email?: string;
  phone?: string;
  city?: string;
  message: string;
  sourcePath: string;
  businessSlug?: string;
  detail: Record<string, unknown>;
};

const referenceFor = (submissionKey: string) =>
  `MLY-${submissionKey.replaceAll("-", "").slice(0, 8).toUpperCase()}`;

function detailLines(detail: Record<string, unknown>) {
  return Object.entries(detail)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => {
      const label = key
        .replaceAll(/([A-Z])/g, " $1")
        .replace(/^./, (char) => char.toUpperCase());
      if (typeof value === "object") {
        return `${label}: ${JSON.stringify(value)}`;
      }
      return `${label}: ${String(value)}`;
    });
}

export async function deliverLead(input: LeadSubmission) {
  const reference = referenceFor(input.submissionKey);
  const summary = [
    `Type: ${input.leadType.replaceAll("_", " ")}`,
    `Source: ${input.sourcePath}`,
    input.organization ? `Organization: ${input.organization}` : "",
    input.city ? `City: ${input.city}` : "",
    input.businessSlug ? `Business: ${input.businessSlug}` : "",
    ...detailLines(input.detail),
    "",
    input.message,
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 4000);

  await sendLeadEmail({
    leadId: input.submissionKey,
    reference,
    type: input.leadType,
    fullName: input.fullName,
    email: input.email,
    phone: input.phone,
    summary,
    recipient: leadNotificationRecipient,
  });

  return { reference, duplicate: false };
}
