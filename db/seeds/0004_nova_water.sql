INSERT INTO pages (id, title, slug, route_path, status, seo_title, seo_description, published_at)
VALUES
  ('50000000-0000-0000-0000-000000000004', 'Nova Water', 'nova-water', '/businesses/water-beverages/nova-water', 'PUBLISHED', 'Nova Water', 'Explore Nova Water product formats, management-supplied differentiators, quality commitment, and distribution pathways.', now()),
  ('50000000-0000-0000-0000-000000000005', 'Products', 'products', '/products', 'PUBLISHED', 'Products', 'Explore the currently published water and agro-processing product families.', now()),
  ('50000000-0000-0000-0000-000000000006', 'Quality', 'quality', '/quality', 'PUBLISHED', 'Quality Commitment', 'Learn how verified quality, manufacturing, packaging, and certification information is presented.', now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO hero_slides (
  id, page_id, business_unit_id, eyebrow, title, description,
  desktop_media_id, mobile_media_id, primary_cta_label, primary_cta_href,
  secondary_cta_label, secondary_cta_href, status, sort_order
)
VALUES
  ('60000000-0000-0000-0000-000000000004', '50000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001', 'Nova Water', 'Clear choices for everyday water needs.', 'Explore 10L, 15L, and 20L Nova Water formats for homes, workplaces, distribution, and partnership needs.', 'a0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000002', 'Explore products', '/products?business=water-beverages', 'Request a quote', '/get-a-quote', 'PUBLISHED', 10),
  ('60000000-0000-0000-0000-000000000005', '50000000-0000-0000-0000-000000000005', NULL, 'Product portfolio', 'Products across essential categories.', 'Browse Nova Water formats and agro-processing product families across the group.', 'a0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000002', 'View Nova Water', '/businesses/water-beverages/nova-water', 'Contact the group', '/contact', 'PUBLISHED', 10),
  ('60000000-0000-0000-0000-000000000006', '50000000-0000-0000-0000-000000000006', NULL, 'Quality commitment', 'Verified information builds trust.', 'Explore the quality, manufacturing, and compliance principles behind Nova Water.', 'a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'Explore Nova Water', '/businesses/water-beverages/nova-water', 'View legal records', '/about#legal-records', 'PUBLISHED', 10)
ON CONFLICT (id) DO NOTHING;

UPDATE products
SET size_text = CASE slug WHEN 'nova-water-10l' THEN '10' WHEN 'nova-water-15l' THEN '15' WHEN 'nova-water-20l' THEN '20' END,
    unit = 'L',
    hero_media_id = 'a0000000-0000-0000-0000-000000000002',
    packaging_details = 'Reusable water container format. Further packaging details pending approved entry.',
    features = '["No flavor", "No preservatives", "No additives"]'::jsonb,
    suitable_uses = '["Homes", "Offices", "Workplaces"]'::jsonb
WHERE slug IN ('nova-water-10l', 'nova-water-15l', 'nova-water-20l');

INSERT INTO quality_features (id, business_unit_id, title, description, icon_key, is_public, status, sort_order, source_note)
VALUES
  ('b0000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'High-tech purification', 'Detailed treatment stages remain unpublished until the exact process sequence is confirmed.', 'waves', true, 'PUBLISHED', 10, 'Management-supplied differentiator'),
  ('b0000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', 'Packed at the source', 'Presented as supplied company information; the exact public water-source description remains pending.', 'package-check', true, 'PUBLISHED', 20, 'Management-supplied differentiator'),
  ('b0000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001', 'Own packaging manufacturing', 'A management-supplied capability represented without publishing an unconfirmed production process.', 'factory', true, 'PUBLISHED', 30, 'Management-supplied differentiator'),
  ('b0000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001', 'No flavor, preservatives, or additives', 'A concise product point supplied for the current Nova Water experience.', 'droplets', true, 'PUBLISHED', 40, 'Management-supplied product point'),
  ('b0000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000001', 'Fair pricing', 'A management-supplied positioning point without publishing comparative pricing claims.', 'badge', true, 'PUBLISHED', 50, 'Management-supplied differentiator')
ON CONFLICT (id) DO NOTHING;

INSERT INTO galleries (id, business_unit_id, title, slug, description, status)
VALUES ('c0000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'Nova Water Gallery', 'nova-water-gallery', 'Representative production, quality, product, and distribution photography.', 'PUBLISHED')
ON CONFLICT (id) DO NOTHING;

INSERT INTO gallery_items (id, gallery_id, media_id, caption, sort_order)
VALUES
  ('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000002', 'Automated water packaging line', 10)
ON CONFLICT (id) DO NOTHING;

INSERT INTO marketing_claims (id, business_unit_id, claim_text, evidence_note, approval_status, is_public)
VALUES
  ('e0000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'First to introduce 5L, 7L and 10L packaging sizes to Ethiopia', 'Management-supplied comparative claim; supporting approval required before publication.', 'PENDING_APPROVAL', false),
  ('e0000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', 'Largest manufacturer of jar water in Ethiopia', 'Management-supplied superlative claim; supporting approval required before publication.', 'PENDING_APPROVAL', false)
ON CONFLICT (id) DO NOTHING;
