INSERT INTO companies (
  id, legal_name, display_name, slug, registration_date_text, tin,
  commercial_registration_number, is_active, sort_order
)
VALUES
  ('10000000-0000-0000-0000-000000000001', 'MELAYAN MANUFACTURING BUSINESS PLC', 'Melayan Manufacturing PLC', 'melayan-manufacturing-business', '23/4/2005', '0003369699', 'MT/AA/2/0020610/2005', true, 10),
  ('10000000-0000-0000-0000-000000000002', 'MELEX PLC', 'Melex PLC', 'melex', NULL, NULL, NULL, true, 20),
  ('10000000-0000-0000-0000-000000000003', 'BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC', 'Bonanza Construction, Industry & Transport PLC', 'bonanza-construction-industry-transport', NULL, NULL, NULL, true, 30)
ON CONFLICT (id) DO NOTHING;

INSERT INTO business_units (
  id, company_id, name, short_name, slug, description, accent_key,
  publication_status, legal_relationship_note, is_active, sort_order
)
VALUES
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Water & Beverages', 'Water', 'water-beverages', 'Nova Water today, with an architecture ready for future beverage lines.', 'water', 'PUBLISHED', NULL, true, 10),
  ('20000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 'Agro Processing', 'Agro', 'agro-processing', 'Edible oils and soybean meal from Melex PLC.', 'agro', 'PUBLISHED', NULL, true, 20),
  ('20000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000003', 'Packaging', 'Industry', 'packaging', 'A dedicated path for approved packaging products, capabilities, and quote requests.', 'industry', 'PUBLISHED', NULL, true, 30),
  ('20000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000003', 'Real Estate', 'Development', 'real-estate', 'A structured home for verified projects, availability, and inquiries.', 'real-estate', 'PUBLISHED', NULL, true, 40),
  ('20000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000003', 'Transportation & Distribution', 'Logistics', 'transportation-distribution', 'A direct route for transport, distribution, and partnership inquiries.', 'transport', 'PUBLISHED', NULL, true, 50),
  ('20000000-0000-0000-0000-000000000006', NULL, 'Recycling & Resource Recovery', 'Sustainability', 'recycling', 'A capability area awaiting publication and legal-relationship confirmation.', 'recycling', 'DRAFT', 'Legal-company relationship and publication approval pending confirmation.', true, 60)
ON CONFLICT (id) DO NOTHING;

INSERT INTO pages (
  id, title, slug, route_path, status, seo_title, seo_description, published_at
)
VALUES (
  '50000000-0000-0000-0000-000000000001',
  'Homepage',
  'home',
  '/',
  'PUBLISHED',
  'Building Quality. Creating Value.',
  'Explore Melayan businesses, products, capabilities, and partnership opportunities.',
  now()
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO hero_slides (
  id, page_id, eyebrow, title, description,
  primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href,
  status, sort_order
)
VALUES (
  '60000000-0000-0000-0000-000000000001',
  '50000000-0000-0000-0000-000000000001',
  'Diversified Ethiopian enterprise',
  'Building quality. Creating value.',
  'Manufacturing, agro-processing, packaging, development, and distribution under one shared direction.',
  'Explore our businesses',
  '/businesses',
  'About the organization',
  '/about',
  'PUBLISHED',
  10
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO statistics (
  id, label, value_text, note, source_type, source_reference, status, sort_order
)
VALUES
  ('70000000-0000-0000-0000-000000000001', 'Employees', '305', 'Management-supplied', 'MANAGEMENT_SUPPLIED', 'Master website guide', 'PUBLISHED', 10),
  ('70000000-0000-0000-0000-000000000002', 'Plant size', '15,000 m²', 'Management-supplied', 'MANAGEMENT_SUPPLIED', 'Master website guide', 'PUBLISHED', 20),
  ('70000000-0000-0000-0000-000000000003', 'Jars per day', '20,000', 'Management-supplied capacity', 'MANAGEMENT_SUPPLIED', 'Master website guide', 'PUBLISHED', 30),
  ('70000000-0000-0000-0000-000000000004', 'Bottles per day', '500,000', 'Management-supplied capacity', 'MANAGEMENT_SUPPLIED', 'Master website guide', 'PUBLISHED', 40)
ON CONFLICT (id) DO NOTHING;

INSERT INTO legal_documents (
  id, company_id, document_type, title, issuer, document_number,
  registration_number, tin, first_issue_date_text, description,
  is_public, is_featured, status, sort_order
)
VALUES
  (
    '80000000-0000-0000-0000-000000000001',
    '10000000-0000-0000-0000-000000000001',
    'BUSINESS_LICENSE',
    'Drinking Water & Non-Alcoholic Beverage Manufacturing',
    NULL,
    'ORO/SEBETA/04/187790/9070541/2011',
    NULL,
    '0003369699',
    '8/9/2008',
    'Business activities recorded in the supplied business-license document.',
    true,
    true,
    'PUBLISHED',
    10
  ),
  (
    '80000000-0000-0000-0000-000000000002',
    '10000000-0000-0000-0000-000000000001',
    'COMMERCIAL_REGISTRATION',
    'MELAYAN MANUFACTURING BUSINESS PLC',
    NULL,
    NULL,
    'MT/AA/2/0020610/2005',
    '0003369699',
    '23/4/2005',
    'Commercial registration details from the supplied official document.',
    true,
    true,
    'PUBLISHED',
    20
  ),
  (
    '80000000-0000-0000-0000-000000000003',
    '10000000-0000-0000-0000-000000000001',
    'INVESTMENT_LICENSE',
    'Water Bottling, Beverage and Edible Oil Manufacturing',
    'Oromia Regional Government',
    NULL,
    NULL,
    NULL,
    NULL,
    'Only confidently readable information from the supplied investment license is recorded.',
    true,
    true,
    'PUBLISHED',
    30
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO product_categories (
  id, business_unit_id, name, slug, status, sort_order
)
VALUES
  ('30000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'Water', 'water', 'PUBLISHED', 10),
  ('30000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000002', 'Edible Oils', 'edible-oils', 'PUBLISHED', 10),
  ('30000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000002', 'Soybean Meal', 'soybean-meal', 'PUBLISHED', 20)
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (
  id, business_unit_id, product_category_id, name, slug,
  status, is_featured, sort_order, published_at
)
VALUES
  ('40000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Nova Water 10L', 'nova-water-10l', 'PUBLISHED', true, 10, now()),
  ('40000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Nova Water 15L', 'nova-water-15l', 'PUBLISHED', true, 20, now()),
  ('40000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001', 'Nova Water 20L', 'nova-water-20l', 'PUBLISHED', true, 30, now()),
  ('40000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Sunflower Oil', 'sunflower-oil', 'PUBLISHED', true, 10, now()),
  ('40000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000002', 'Soybean Oil', 'soybean-oil', 'PUBLISHED', true, 20, now()),
  ('40000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000003', 'Soybean Meal', 'soybean-meal', 'PUBLISHED', true, 30, now())
ON CONFLICT (id) DO NOTHING;

INSERT INTO site_settings (id, setting_key, value, description, is_public)
VALUES
  (
    '90000000-0000-0000-0000-000000000001',
    'group.vision',
    to_jsonb('To become a leading and trusted manufacturing and business group recognized for quality, innovation, and sustainable growth.'::text),
    'Management-supplied group vision.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000002',
    'group.motto',
    to_jsonb('Dream Big, Start Small.'::text),
    'Management-supplied group motto.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000003',
    'group.public_name',
    'null'::jsonb,
    'Official umbrella group public name remains pending confirmation.',
    false
  )
ON CONFLICT (id) DO NOTHING;
