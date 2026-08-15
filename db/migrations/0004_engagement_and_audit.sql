CREATE TABLE leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_type text NOT NULL CHECK (lead_type IN ('CONTACT', 'QUOTE', 'AGENT_APPLICATION', 'CORPORATE_SUPPLY', 'REAL_ESTATE', 'TRANSPORT', 'OTHER')),
  status text NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'REJECTED', 'ARCHIVED')),
  business_unit_id uuid REFERENCES business_units(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  organization text,
  email text,
  phone text,
  country text,
  city text,
  message text,
  source_path text,
  consent_at timestamptz,
  assigned_to uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  last_contacted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT leads_contact_method_required CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

CREATE INDEX leads_work_queue_idx ON leads (status, created_at DESC);
CREATE INDEX leads_business_idx ON leads (business_unit_id, created_at DESC);

CREATE TABLE contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL UNIQUE REFERENCES leads(id) ON DELETE CASCADE,
  submission_key text NOT NULL UNIQUE,
  subject text,
  message text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL UNIQUE REFERENCES leads(id) ON DELETE CASCADE,
  submission_key text NOT NULL UNIQUE,
  request_type text NOT NULL DEFAULT 'GENERAL' CHECK (request_type IN ('GENERAL', 'PRODUCT', 'CORPORATE_SUPPLY', 'PACKAGING', 'REAL_ESTATE', 'TRANSPORT')),
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  quantity_text text,
  delivery_location text,
  requirements text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE agent_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL UNIQUE REFERENCES leads(id) ON DELETE CASCADE,
  submission_key text NOT NULL UNIQUE,
  business_name text,
  requested_area text,
  experience_summary text,
  current_distribution_capacity text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE notification_deliveries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
  channel text NOT NULL CHECK (channel IN ('EMAIL', 'TELEGRAM')),
  status text NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'SENT', 'FAILED', 'RETRYING', 'CANCELLED')),
  attempt_count integer NOT NULL DEFAULT 0 CHECK (attempt_count >= 0),
  next_attempt_at timestamptz,
  last_error text,
  sent_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX notification_deliveries_retry_idx ON notification_deliveries (status, next_attempt_at) WHERE status IN ('PENDING', 'FAILED', 'RETRYING');

CREATE TABLE audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id uuid,
  before_data jsonb,
  after_data jsonb,
  ip_address inet,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX audit_logs_entity_idx ON audit_logs (entity_type, entity_id, created_at DESC);
CREATE INDEX audit_logs_actor_idx ON audit_logs (admin_user_id, created_at DESC);

CREATE TRIGGER leads_set_updated_at BEFORE UPDATE ON leads FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER quote_requests_set_updated_at BEFORE UPDATE ON quote_requests FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER agent_applications_set_updated_at BEFORE UPDATE ON agent_applications FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER notification_deliveries_set_updated_at BEFORE UPDATE ON notification_deliveries FOR EACH ROW EXECUTE FUNCTION set_updated_at();
