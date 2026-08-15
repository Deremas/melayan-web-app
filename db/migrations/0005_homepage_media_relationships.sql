ALTER TABLE business_units
  ADD COLUMN featured_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  ADD COLUMN is_homepage_featured boolean NOT NULL DEFAULT false;

CREATE INDEX business_units_homepage_idx
ON business_units (sort_order)
WHERE is_homepage_featured AND is_active;
