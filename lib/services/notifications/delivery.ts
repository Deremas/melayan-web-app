import "server-only";

import { getPool } from "@/lib/db";
import { sendLeadEmail } from "@/lib/services/notifications/email";
export type NotificationChannel = "EMAIL";

type DeliveryRow = {
  id: string;
  channel: NotificationChannel;
  lead_id: string;
  lead_type: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  message: string | null;
};

const reference = (id: string) => `MLY-${id.slice(0, 8).toUpperCase()}`;

export async function deliverNotification(deliveryId: string, leadId?: string, force = false) {
  const result = await getPool().query<DeliveryRow>(
    `UPDATE notification_deliveries n
       SET status='RETRYING', attempt_count=attempt_count+1, last_attempt_at=now()
      FROM leads l
     WHERE n.id=$1
       AND n.lead_id=l.id
       AND ($2::uuid IS NULL OR n.lead_id=$2)
       AND n.status NOT IN ('SENT','CANCELLED')
       AND (
         $3::boolean
         OR n.status='PENDING'
         OR (n.status='FAILED' AND (n.next_attempt_at IS NULL OR n.next_attempt_at<=now()))
         OR (n.status='RETRYING' AND n.last_attempt_at<now()-interval '10 minutes')
       )
     RETURNING n.id,n.channel,n.lead_id,l.lead_type,l.full_name,l.email,l.phone,l.message`,
    [deliveryId, leadId ?? null, force],
  );
  const row = result.rows[0];
  if (!row) return { attempted: false, sent: false };

  const notice = {
    leadId: row.lead_id,
    reference: reference(row.lead_id),
    type: row.lead_type,
    fullName: row.full_name,
    email: row.email ?? undefined,
    phone: row.phone ?? undefined,
    summary: (row.message ?? "No message supplied.").slice(0, 500),
  };

  try {
    await sendLeadEmail(notice);
    await getPool().query(
      `UPDATE notification_deliveries
          SET status='SENT',sent_at=now(),last_error=NULL,next_attempt_at=NULL
        WHERE id=$1`,
      [row.id],
    );
    return { attempted: true, sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 500) : "Notification failed.";
    await getPool().query(
      `UPDATE notification_deliveries
          SET status='FAILED',last_error=$2,
              next_attempt_at=now() + LEAST(interval '6 hours', interval '15 minutes' * power(2, LEAST(attempt_count-1,5)))
        WHERE id=$1`,
      [row.id, message],
    );
    return { attempted: true, sent: false, error: message };
  }
}
