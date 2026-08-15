import "server-only";

import type { PoolClient } from "pg";

import { getPool } from "@/lib/db";
import { deliverNotification } from "@/lib/services/notifications/delivery";

type LeadType = "CONTACT" | "QUOTE" | "AGENT_APPLICATION" | "CORPORATE_SUPPLY";
type DetailTable = "contact_messages" | "quote_requests" | "agent_applications";
type Submission = {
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
  detailTable: DetailTable;
  detail: Record<string, unknown>;
};

const reference = (id: string) => `MLY-${id.slice(0, 8).toUpperCase()}`;

async function existingLead(client: PoolClient, table: DetailTable, key: string) {
  const result = await client.query<{ lead_id: string }>(`SELECT lead_id FROM ${table} WHERE submission_key=$1`, [key]);
  return result.rows[0]?.lead_id;
}

export async function persistLead(input: Submission) {
  const client = await getPool().connect();
  let leadId = "";
  let deliveryIds: string[] = [];
  try {
    await client.query("BEGIN");
    const existing = await existingLead(client, input.detailTable, input.submissionKey);
    if (existing) {
      await client.query("COMMIT");
      return { leadId: existing, reference: reference(existing), duplicate: true };
    }

    let businessUnitId: string | null = null;
    if (input.businessSlug) {
      const business = await client.query<{ id: string }>("SELECT id FROM business_units WHERE slug=$1 LIMIT 1", [input.businessSlug]);
      businessUnitId = business.rows[0]?.id ?? null;
    }
    const lead = await client.query<{ id: string }>(
      `INSERT INTO leads(lead_type,business_unit_id,full_name,organization,email,phone,city,message,source_path,consent_at)
       VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,now()) RETURNING id`,
      [input.leadType, businessUnitId, input.fullName, input.organization || null, input.email || null, input.phone || null, input.city || null, input.message, input.sourcePath],
    );
    leadId = lead.rows[0].id;

    if (input.detailTable === "contact_messages") {
      await client.query(
        `INSERT INTO contact_messages(lead_id,submission_key,subject,message,metadata) VALUES($1,$2,$3,$4,$5)`,
        [leadId, input.submissionKey, input.detail.subject || null, input.message, input.detail.metadata ?? {}],
      );
    } else if (input.detailTable === "quote_requests") {
      await client.query(
        `INSERT INTO quote_requests(lead_id,submission_key,request_type,quantity_text,delivery_location,requirements,metadata) VALUES($1,$2,$3,$4,$5,$6,$7)`,
        [leadId, input.submissionKey, input.detail.requestType ?? "GENERAL", input.detail.quantity || null, input.detail.deliveryLocation || null, input.message, input.detail.metadata ?? {}],
      );
    } else {
      await client.query(
        `INSERT INTO agent_applications(lead_id,submission_key,business_name,requested_area,experience_summary,current_distribution_capacity,metadata) VALUES($1,$2,$3,$4,$5,$6,$7)`,
        [leadId, input.submissionKey, input.detail.businessName || null, input.detail.requestedArea || null, input.detail.experienceSummary || null, input.detail.distributionCapacity || null, input.detail.metadata ?? {}],
      );
    }

    const deliveries = await client.query<{ id: string }>(
      `INSERT INTO notification_deliveries(lead_id,channel)
       VALUES($1,'EMAIL') RETURNING id`,
      [leadId],
    );
    deliveryIds = deliveries.rows.map((row) => row.id);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }

  await Promise.allSettled(deliveryIds.map((deliveryId) => deliverNotification(deliveryId, leadId)));
  return { leadId, reference: reference(leadId), duplicate: false };
}
