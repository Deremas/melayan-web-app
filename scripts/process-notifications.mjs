import process from "node:process";

import pg from "pg";

const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false,
});
const limit = Math.min(Math.max(Number(process.env.NOTIFICATION_BATCH_SIZE ?? 25), 1), 100);
const leadNotificationRecipient = "Ayubgwg@gmail.com";

async function sendEmail(row) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.LEAD_EMAIL_FROM;
  const to = leadNotificationRecipient;
  if (!apiKey || !from || !to) throw new Error("Email notification is not configured.");
  const reference = `MLY-${row.lead_id.slice(0, 8).toUpperCase()}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `melayan-lead-${row.lead_id}`,
      "User-Agent": "melayan-web/1.0",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New ${row.lead_type.replaceAll("_", " ").toLowerCase()} — ${reference}`,
      text: [
        `Reference: ${reference}`,
        `Name: ${row.full_name}`,
        row.email ? `Email: ${row.email}` : "",
        row.phone ? `Phone: ${row.phone}` : "",
        `Summary: ${(row.message ?? "No message supplied.").slice(0, 500)}`,
      ].filter(Boolean).join("\n"),
    }),
  });
  if (!response.ok) throw new Error(`Email provider returned ${response.status}.`);
}

const client = await pool.connect();
let claimed = [];
try {
  await client.query("BEGIN");
  const result = await client.query(
    `WITH due AS (
       SELECT id
         FROM notification_deliveries
        WHERE (status='PENDING' OR (status='FAILED' AND (next_attempt_at IS NULL OR next_attempt_at<=now())) OR (status='RETRYING' AND last_attempt_at<now()-interval '10 minutes'))
        ORDER BY created_at
        FOR UPDATE SKIP LOCKED
        LIMIT $1
     )
     UPDATE notification_deliveries n
        SET status='RETRYING',attempt_count=attempt_count+1,last_attempt_at=now()
       FROM due,leads l
      WHERE n.id=due.id AND l.id=n.lead_id
      RETURNING n.id,n.channel,n.lead_id,l.lead_type,l.full_name,l.email,l.phone,l.message`,
    [limit],
  );
  claimed = result.rows;
  await client.query("COMMIT");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
}

let sent = 0;
let failed = 0;
for (const row of claimed) {
  try {
    if (row.channel !== "EMAIL") throw new Error("Unsupported notification channel.");
    await sendEmail(row);
    await pool.query(`UPDATE notification_deliveries SET status='SENT',sent_at=now(),last_error=NULL,next_attempt_at=NULL WHERE id=$1`, [row.id]);
    sent += 1;
  } catch (error) {
    const message = error instanceof Error ? error.message.slice(0, 500) : "Notification failed.";
    await pool.query(
      `UPDATE notification_deliveries SET status='FAILED',last_error=$2,next_attempt_at=now()+LEAST(interval '6 hours',interval '15 minutes'*power(2,LEAST(attempt_count-1,5))) WHERE id=$1`,
      [row.id, message],
    );
    failed += 1;
  }
}

await pool.end();
console.log(`Notification worker complete: ${claimed.length} claimed, ${sent} sent, ${failed} failed.`);
