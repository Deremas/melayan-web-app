CREATE TABLE media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_provider text NOT NULL DEFAULT 'LOCAL' CHECK (storage_provider IN ('LOCAL', 'S3', 'CLOUDINARY', 'OTHER')),
  path text NOT NULL UNIQUE,
  original_filename text,
  mime_type text NOT NULL,
  byte_size bigint CHECK (byte_size IS NULL OR byte_size >= 0),
  width integer CHECK (width IS NULL OR width > 0),
  height integer CHECK (height IS NULL OR height > 0),
  alt_text text,
  focal_position_x numeric(5,2) CHECK (focal_position_x IS NULL OR focal_position_x BETWEEN 0 AND 100),
  focal_position_y numeric(5,2) CHECK (focal_position_y IS NULL OR focal_position_y BETWEEN 0 AND 100),
  created_by uuid REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  route_path text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  seo_title text,
  seo_description text,
  canonical_url text,
  open_graph_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  no_index boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT pages_route_path_format CHECK (route_path LIKE '/%')
);

CREATE TABLE page_sections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
  section_type text NOT NULL CHECK (section_type IN ('HERO', 'RICH_TEXT', 'IMAGE_TEXT', 'STATISTICS', 'BUSINESS_SHOWCASE', 'PRODUCT_SHOWCASE', 'FEATURE_LIST', 'PROCESS', 'GALLERY', 'VIDEO', 'LEGAL_DOCUMENTS', 'CERTIFICATIONS', 'TESTIMONIALS', 'CTA', 'FAQ', 'CONTACT')),
  heading text,
  content jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_enabled boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (page_id, sort_order)
);

CREATE TABLE hero_slides (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid REFERENCES pages(id) ON DELETE CASCADE,
  business_unit_id uuid REFERENCES business_units(id) ON DELETE SET NULL,
  eyebrow text,
  title text NOT NULL,
  description text,
  desktop_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  mobile_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  primary_cta_label text,
  primary_cta_href text,
  secondary_cta_label text,
  secondary_cta_href text,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT hero_slides_schedule_valid CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at)
);

CREATE TABLE statistics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE,
  business_unit_id uuid REFERENCES business_units(id) ON DELETE CASCADE,
  label text NOT NULL,
  value_text text NOT NULL,
  note text,
  source_type text NOT NULL DEFAULT 'UNVERIFIED' CHECK (source_type IN ('OFFICIAL_DOCUMENT', 'MANAGEMENT_SUPPLIED', 'CMS_AUTHORED', 'UNVERIFIED')),
  source_reference text,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE legal_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  document_type text NOT NULL,
  title text NOT NULL,
  issuer text,
  document_number text,
  registration_number text,
  tin text,
  issue_date_text text,
  first_issue_date_text text,
  modified_date_text text,
  description text,
  file_url text,
  thumbnail_url text,
  media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  thumbnail_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  is_public boolean NOT NULL DEFAULT false,
  is_featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE certifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid REFERENCES companies(id) ON DELETE CASCADE,
  business_unit_id uuid REFERENCES business_units(id) ON DELETE CASCADE,
  title text NOT NULL,
  issuer text,
  certificate_number text,
  issue_date_text text,
  expiry_date_text text,
  description text,
  media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  is_public boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE process_steps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_unit_id uuid NOT NULL REFERENCES business_units(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  is_public boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (business_unit_id, sort_order)
);

CREATE TABLE quality_features (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_unit_id uuid REFERENCES business_units(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  icon_key text,
  is_public boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE galleries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_unit_id uuid REFERENCES business_units(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text,
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'REVIEW', 'PUBLISHED', 'ARCHIVED')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE gallery_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  gallery_id uuid NOT NULL REFERENCES galleries(id) ON DELETE CASCADE,
  media_id uuid NOT NULL REFERENCES media(id) ON DELETE RESTRICT,
  caption text,
  sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (gallery_id, sort_order)
);

CREATE INDEX pages_public_idx ON pages (route_path) WHERE status = 'PUBLISHED' AND NOT no_index;
CREATE INDEX hero_slides_public_idx ON hero_slides (page_id, sort_order) WHERE status = 'PUBLISHED';
CREATE INDEX statistics_public_idx ON statistics (sort_order) WHERE status = 'PUBLISHED';
CREATE INDEX legal_documents_public_idx ON legal_documents (company_id, sort_order) WHERE status = 'PUBLISHED' AND is_public;
CREATE INDEX certifications_public_idx ON certifications (business_unit_id, sort_order) WHERE status = 'PUBLISHED' AND is_public;
CREATE INDEX process_steps_public_idx ON process_steps (business_unit_id, sort_order) WHERE status = 'PUBLISHED' AND is_public;
CREATE INDEX gallery_items_gallery_idx ON gallery_items (gallery_id, sort_order);

CREATE TRIGGER media_set_updated_at BEFORE UPDATE ON media FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER pages_set_updated_at BEFORE UPDATE ON pages FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER page_sections_set_updated_at BEFORE UPDATE ON page_sections FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER hero_slides_set_updated_at BEFORE UPDATE ON hero_slides FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER statistics_set_updated_at BEFORE UPDATE ON statistics FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER legal_documents_set_updated_at BEFORE UPDATE ON legal_documents FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER certifications_set_updated_at BEFORE UPDATE ON certifications FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER process_steps_set_updated_at BEFORE UPDATE ON process_steps FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER quality_features_set_updated_at BEFORE UPDATE ON quality_features FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER galleries_set_updated_at BEFORE UPDATE ON galleries FOR EACH ROW EXECUTE FUNCTION set_updated_at();
