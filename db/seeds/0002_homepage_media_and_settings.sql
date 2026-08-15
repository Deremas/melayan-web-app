INSERT INTO media (
  id, storage_provider, path, mime_type, byte_size, alt_text,
  focal_position_x, focal_position_y
)
VALUES
  ('a0000000-0000-0000-0000-000000000001', 'LOCAL', '/images/homepage/melayan-manufacturing-hero.png', 'image/png', 2153734, 'Conceptual editorial image of an Ethiopian manufacturing team working beside a production line', 58, 50),
  ('a0000000-0000-0000-0000-000000000002', 'LOCAL', '/images/homepage/nova-water.png', 'image/png', 2534612, 'Conceptual image of clear water jars and bottles on a packaging line', 50, 50),
  ('a0000000-0000-0000-0000-000000000003', 'LOCAL', '/images/homepage/agro-processing.png', 'image/png', 2360973, 'Conceptual image of an edible-oil packaging environment', 50, 50),
  ('a0000000-0000-0000-0000-000000000004', 'LOCAL', '/images/homepage/logistics-development.png', 'image/png', 2516115, 'Conceptual image of an organized warehouse distribution yard and industrial development', 50, 50)
ON CONFLICT (id) DO NOTHING;

UPDATE hero_slides
SET desktop_media_id = 'a0000000-0000-0000-0000-000000000001',
    mobile_media_id = 'a0000000-0000-0000-0000-000000000001'
WHERE id = '60000000-0000-0000-0000-000000000001';

UPDATE business_units
SET featured_media_id = CASE id
      WHEN '20000000-0000-0000-0000-000000000001' THEN 'a0000000-0000-0000-0000-000000000002'::uuid
      WHEN '20000000-0000-0000-0000-000000000002' THEN 'a0000000-0000-0000-0000-000000000003'::uuid
      WHEN '20000000-0000-0000-0000-000000000003' THEN 'a0000000-0000-0000-0000-000000000001'::uuid
      WHEN '20000000-0000-0000-0000-000000000004' THEN 'a0000000-0000-0000-0000-000000000004'::uuid
      WHEN '20000000-0000-0000-0000-000000000005' THEN 'a0000000-0000-0000-0000-000000000004'::uuid
      ELSE featured_media_id
    END,
    is_homepage_featured = true
WHERE id IN (
  '20000000-0000-0000-0000-000000000001',
  '20000000-0000-0000-0000-000000000002',
  '20000000-0000-0000-0000-000000000003',
  '20000000-0000-0000-0000-000000000004',
  '20000000-0000-0000-0000-000000000005',
  '20000000-0000-0000-0000-000000000006'
);

INSERT INTO site_settings (id, setting_key, value, description, is_public)
VALUES
  ('90000000-0000-0000-0000-000000000004', 'homepage.introduction.eyebrow', to_jsonb('One umbrella / Multiple businesses'::text), 'Homepage group introduction eyebrow.', true),
  ('90000000-0000-0000-0000-000000000005', 'homepage.introduction.title', to_jsonb('Built to create value across essential sectors.'::text), 'Homepage group introduction title.', true),
  ('90000000-0000-0000-0000-000000000006', 'homepage.introduction.body', to_jsonb('The website brings the businesses associated with Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC into one clear corporate experience.'::text), 'Homepage group introduction copy.', true)
ON CONFLICT (id) DO NOTHING;
