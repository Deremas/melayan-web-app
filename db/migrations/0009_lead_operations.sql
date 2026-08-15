CREATE TABLE lead_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  admin_user_id uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  note text NOT NULL CHECK (char_length(btrim(note)) BETWEEN 1 AND 5000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX lead_notes_lead_idx ON lead_notes (lead_id, created_at DESC);
CREATE INDEX leads_assignment_queue_idx ON leads (assigned_to, status, created_at DESC);

ALTER TABLE notification_deliveries
  ADD COLUMN last_attempt_at timestamptz;

CREATE UNIQUE INDEX notification_deliveries_lead_channel_idx
  ON notification_deliveries (lead_id, channel);

COMMENT ON TABLE lead_notes IS 'Immutable internal notes for website lead review; never exposed publicly.';
