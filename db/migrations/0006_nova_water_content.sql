ALTER TABLE products
  ADD COLUMN size_text text,
  ADD COLUMN unit text,
  ADD COLUMN packaging_details text,
  ADD COLUMN features jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN suitable_uses jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN hero_media_id uuid REFERENCES media(id) ON DELETE SET NULL;

ALTER TABLE quality_features
  ADD COLUMN source_note text;

CREATE TABLE marketing_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_unit_id uuid REFERENCES business_units(id) ON DELETE CASCADE,
  claim_text text NOT NULL,
  evidence_note text,
  approval_status text NOT NULL DEFAULT 'PENDING_APPROVAL'
    CHECK (approval_status IN ('DRAFT', 'PENDING_APPROVAL', 'APPROVED', 'REJECTED', 'ARCHIVED')),
  is_public boolean NOT NULL DEFAULT false,
  approved_by uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  approved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT marketing_claims_public_requires_approval
    CHECK (NOT is_public OR approval_status = 'APPROVED')
);

CREATE INDEX marketing_claims_review_idx
ON marketing_claims (approval_status, created_at DESC)
WHERE approval_status IN ('DRAFT', 'PENDING_APPROVAL');

CREATE TRIGGER marketing_claims_set_updated_at
BEFORE UPDATE ON marketing_claims
FOR EACH ROW EXECUTE FUNCTION set_updated_at();
