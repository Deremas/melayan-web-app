UPDATE business_units
SET publication_status = CASE slug
  WHEN 'agro-processing' THEN 'PUBLISHED'
  ELSE 'DRAFT'
END
WHERE slug IN ('agro-processing', 'packaging', 'real-estate', 'transportation-distribution', 'recycling');

INSERT INTO pages (id, title, slug, route_path, status, seo_title, seo_description, published_at)
VALUES
  ('50000000-0000-0000-0000-000000000007', 'Agro Processing', 'agro-processing', '/businesses/agro-processing', 'PUBLISHED', 'Agro Processing', 'Explore the currently represented edible-oil and soybean-meal products associated with Melex PLC.', now()),
  ('50000000-0000-0000-0000-000000000008', 'Packaging', 'packaging', '/businesses/packaging', 'DRAFT', 'Packaging', NULL, NULL),
  ('50000000-0000-0000-0000-000000000009', 'Real Estate', 'real-estate', '/businesses/real-estate', 'DRAFT', 'Real Estate', NULL, NULL),
  ('50000000-0000-0000-0000-000000000010', 'Transportation & Distribution', 'transportation-distribution', '/businesses/transportation-distribution', 'DRAFT', 'Transportation & Distribution', NULL, NULL),
  ('50000000-0000-0000-0000-000000000011', 'Recycling & Resource Recovery', 'recycling', '/businesses/recycling', 'DRAFT', 'Recycling & Resource Recovery', NULL, NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hero_slides (
  id, page_id, business_unit_id, eyebrow, title, description,
  desktop_media_id, mobile_media_id, primary_cta_label, primary_cta_href,
  secondary_cta_label, secondary_cta_href, status, sort_order
)
VALUES
  ('60000000-0000-0000-0000-000000000007', '50000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000002', 'Melex PLC / Agro Processing', 'Essential products for everyday markets.', 'Explore edible oils and soybean meal from Melex PLC.', 'a0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000003', 'Explore products', '/products?category=agro', 'Request a quote', '/get-a-quote', 'PUBLISHED', 10),
  ('60000000-0000-0000-0000-000000000008', '50000000-0000-0000-0000-000000000008', '20000000-0000-0000-0000-000000000003', 'Bonanza / Packaging', 'Packaging profile in preparation.', 'Products, materials, capabilities, and specifications remain unpublished until approved information is supplied.', 'a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'View businesses', '/businesses', 'Request a quote', '/get-a-quote', 'DRAFT', 10),
  ('60000000-0000-0000-0000-000000000009', '50000000-0000-0000-0000-000000000009', '20000000-0000-0000-0000-000000000004', 'Bonanza / Real Estate', 'Project information in preparation.', 'Project names, locations, status, availability, and imagery remain unpublished until approved information is supplied.', 'a0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000004', 'View businesses', '/businesses', 'Contact the group', '/contact', 'DRAFT', 10),
  ('60000000-0000-0000-0000-000000000010', '50000000-0000-0000-0000-000000000010', '20000000-0000-0000-0000-000000000005', 'Bonanza / Logistics', 'Service information in preparation.', 'Routes, fleet, coverage, and service details remain unpublished until approved information is supplied.', 'a0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000004', 'View businesses', '/businesses', 'Request a quote', '/get-a-quote', 'DRAFT', 10),
  ('60000000-0000-0000-0000-000000000011', '50000000-0000-0000-0000-000000000011', '20000000-0000-0000-0000-000000000006', 'Resource Recovery', 'Capability information in preparation.', 'The legal relationship, accepted materials, process, capacity, and service model remain unpublished pending confirmation.', 'a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'View businesses', '/businesses', 'Contact the group', '/contact', 'DRAFT', 10)
ON CONFLICT (id) DO NOTHING;
