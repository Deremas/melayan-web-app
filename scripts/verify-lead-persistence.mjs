import { randomUUID } from "node:crypto";
import pg from "pg";

const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required.");
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : false });
const client = await pool.connect();
const submissionKey = randomUUID();

try {
  await client.query("BEGIN");
  const lead = await client.query(
    `INSERT INTO leads (lead_type,full_name,email,message,source_path,consent_at)
     VALUES ('CONTACT','Persistence verification','qa-persistence@example.invalid','Rolled-back persistence verification.','/contact',now())
     RETURNING id`,
  );
  await client.query(
    `INSERT INTO contact_messages (lead_id,submission_key,message)
     VALUES ($1,$2,'Rolled-back persistence verification.')`,
    [lead.rows[0].id, submissionKey],
  );
  const admin = await client.query(`SELECT id FROM admin_users WHERE is_active=true ORDER BY created_at LIMIT 1`);
  if (!admin.rowCount) throw new Error("An active administrator is required for lead workflow verification.");
  await client.query(`UPDATE leads SET assigned_to=$1,status='QUALIFIED' WHERE id=$2`, [admin.rows[0].id, lead.rows[0].id]);
  await client.query(`INSERT INTO lead_notes(lead_id,admin_user_id,note) VALUES($1,$2,'Rolled-back workflow verification.')`, [lead.rows[0].id, admin.rows[0].id]);
  await client.query(`INSERT INTO notification_deliveries(lead_id,channel) VALUES($1,'EMAIL')`, [lead.rows[0].id]);
  const stored = await client.query(
    `SELECT l.id,cm.submission_key,l.status,l.assigned_to,
            (SELECT count(*) FROM lead_notes WHERE lead_id=l.id)::int note_count,
            (SELECT count(*) FROM notification_deliveries WHERE lead_id=l.id)::int delivery_count
     FROM leads l JOIN contact_messages cm ON cm.lead_id=l.id
     WHERE l.id=$1 AND cm.submission_key=$2`,
    [lead.rows[0].id, submissionKey],
  );
  if (stored.rowCount !== 1 || stored.rows[0].status !== "QUALIFIED" || !stored.rows[0].assigned_to || stored.rows[0].note_count !== 1 || stored.rows[0].delivery_count !== 2) throw new Error("Lead persistence verification failed.");
  await client.query("ROLLBACK");
  console.log("Lead, assignment, note, detail, and notification rows persisted inside the transaction; verification data was rolled back.");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
  await pool.end();
}
