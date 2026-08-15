import "server-only";

import { leadNotificationRecipient } from "@/lib/services/notifications/recipient";

type LeadNotice = {
  leadId: string;
  reference: string;
  type: string;
  fullName: string;
  email?: string;
  phone?: string;
  summary: string;
  recipient?: string;
};

export async function sendLeadEmail(notice: LeadNotice) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_EMAIL_FROM;
  const to = notice.recipient ?? leadNotificationRecipient;

  if (!apiKey || !from || !to) {
    throw new Error("Email notification is not configured.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `melayan-lead-${notice.leadId}`,
      "User-Agent": "melayan-web/1.0",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New ${notice.type.replaceAll("_", " ").toLowerCase()} — ${notice.reference}`,
      text: [
        `Reference: ${notice.reference}`,
        `Name: ${notice.fullName}`,
        notice.email ? `Email: ${notice.email}` : "",
        notice.phone ? `Phone: ${notice.phone}` : "",
        "",
        notice.summary,
      ]
        .filter((line, index, lines) => !(line === "" && lines[index - 1] === ""))
        .join("\n"),
    }),
  });

  if (!response.ok) {
    throw new Error(`Email provider returned ${response.status}.`);
  }
}
