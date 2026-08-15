INSERT INTO media (id, storage_provider, path, original_filename, mime_type, byte_size, alt_text, focal_position_x, focal_position_y)
VALUES
  ('a1000000-0000-0000-0000-000000000001', 'LOCAL', '/images/nova/nova-water-10l-studio.webp', 'nova-water-10l-studio.webp', 'image/webp', 35682, 'Nova Water 10L jar on a clean studio background', 50, 50),
  ('a1000000-0000-0000-0000-000000000002', 'LOCAL', '/images/nova/nova-water-15l-studio.webp', 'nova-water-15l-studio.webp', 'image/webp', 55552, 'Nova Water 15L jar on a clean studio background', 50, 50),
  ('a1000000-0000-0000-0000-000000000003', 'LOCAL', '/images/nova/nova-water-20l-studio.webp', 'nova-water-20l-studio.webp', 'image/webp', 66622, 'Nova Water 20L jar on a clean studio background', 50, 50),
  ('a1000000-0000-0000-0000-000000000004', 'LOCAL', '/images/nova/nova-water-family-lineup.webp', 'nova-water-family-lineup.webp', 'image/webp', 57116, 'Nova Water 10L, 15L, and 20L jars arranged together', 50, 50),
  ('a1000000-0000-0000-0000-000000000005', 'LOCAL', '/images/nova/nova-water-filling-capping.webp', 'nova-water-filling-capping.webp', 'image/webp', 138978, 'Water jars moving through a clean filling and capping line', 50, 50),
  ('a1000000-0000-0000-0000-000000000006', 'LOCAL', '/images/nova/nova-water-quality-lab.webp', 'nova-water-quality-lab.webp', 'image/webp', 114950, 'Quality technician testing water samples in a laboratory', 50, 50),
  ('a1000000-0000-0000-0000-000000000007', 'LOCAL', '/images/nova/nova-water-warehouse-abundance.webp', 'nova-water-warehouse-abundance.webp', 'image/webp', 274934, 'Finished water jars arranged in an orderly warehouse', 50, 50),
  ('a1000000-0000-0000-0000-000000000008', 'LOCAL', '/images/nova/nova-water-dispatch.webp', 'nova-water-dispatch.webp', 'image/webp', 149768, 'Workers loading Nova Water jars for dispatch', 50, 50),
  ('a1000000-0000-0000-0000-000000000009', 'LOCAL', '/images/nova/nova-water-preform-production.webp', 'nova-water-preform-production.webp', 'image/webp', 163736, 'Preform production area inside a water packaging facility', 50, 50),
  ('a1000000-0000-0000-0000-000000000010', 'LOCAL', '/images/nova/nova-water-jar-washing.webp', 'nova-water-jar-washing.webp', 'image/webp', 168632, 'Reusable water jars moving through a washing line', 50, 50),
  ('a1000000-0000-0000-0000-000000000011', 'LOCAL', '/images/nova/nova-water-finished-goods.webp', 'nova-water-finished-goods.webp', 'image/webp', 224710, 'Finished Nova Water jars stored for distribution', 50, 50),
  ('a1000000-0000-0000-0000-000000000012', 'LOCAL', '/images/nova/nova-water-home-use.webp', 'nova-water-home-use.webp', 'image/webp', 68102, 'Nova Water jar in a home setting with a glass of water', 50, 50),
  ('a1000000-0000-0000-0000-000000000013', 'LOCAL', '/images/nova/nova-water-fresh-pour.webp', 'nova-water-fresh-pour.webp', 'image/webp', 97920, 'Clear water being poured into a glass from a Nova Water jar', 50, 50),
  ('a1000000-0000-0000-0000-000000000014', 'LOCAL', '/images/nova/nova-water-purity-splash.webp', 'nova-water-purity-splash.webp', 'image/webp', 68148, 'Clean water splash detail with a Nova Water jar', 50, 50),
  ('a1000000-0000-0000-0000-000000000015', 'LOCAL', '/images/nova/nova-water-office-dispenser.webp', 'nova-water-office-dispenser.webp', 'image/webp', 71058, 'Nova Water jar used with an office dispenser', 50, 50)
ON CONFLICT (id) DO UPDATE
SET path = EXCLUDED.path,
    original_filename = EXCLUDED.original_filename,
    mime_type = EXCLUDED.mime_type,
    byte_size = EXCLUDED.byte_size,
    alt_text = EXCLUDED.alt_text,
    focal_position_x = EXCLUDED.focal_position_x,
    focal_position_y = EXCLUDED.focal_position_y,
    updated_at = now();

UPDATE hero_slides
SET desktop_media_id = 'a1000000-0000-0000-0000-000000000005',
    mobile_media_id = 'a1000000-0000-0000-0000-000000000005',
    updated_at = now()
WHERE page_id = '50000000-0000-0000-0000-000000000004';

UPDATE hero_slides
SET desktop_media_id = 'a1000000-0000-0000-0000-000000000004',
    mobile_media_id = 'a1000000-0000-0000-0000-000000000004',
    updated_at = now()
WHERE page_id = '50000000-0000-0000-0000-000000000005';

UPDATE hero_slides
SET desktop_media_id = 'a1000000-0000-0000-0000-000000000006',
    mobile_media_id = 'a1000000-0000-0000-0000-000000000006',
    updated_at = now()
WHERE page_id = '50000000-0000-0000-0000-000000000006';

UPDATE products
SET hero_media_id = CASE slug
      WHEN 'nova-water-10l' THEN 'a1000000-0000-0000-0000-000000000001'::uuid
      WHEN 'nova-water-15l' THEN 'a1000000-0000-0000-0000-000000000002'::uuid
      WHEN 'nova-water-20l' THEN 'a1000000-0000-0000-0000-000000000003'::uuid
      ELSE hero_media_id
    END,
    updated_at = now()
WHERE slug IN ('nova-water-10l', 'nova-water-15l', 'nova-water-20l');

INSERT INTO process_steps (id, business_unit_id, title, description, media_id, is_public, status, sort_order)
VALUES
  ('b1000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000001', 'Container preparation', 'Preforms and containers are prepared before filling and packaging.', 'a1000000-0000-0000-0000-000000000009', true, 'PUBLISHED', 10),
  ('b1000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000001', 'Jar washing', 'Reusable water jars pass through a washing stage before production use.', 'a1000000-0000-0000-0000-000000000010', true, 'PUBLISHED', 20),
  ('b1000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000001', 'Filling and capping', 'Prepared containers move through filling and capping in a clean production environment.', 'a1000000-0000-0000-0000-000000000005', true, 'PUBLISHED', 30),
  ('b1000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000001', 'Quality checks', 'Quality review supports consistency before products move onward.', 'a1000000-0000-0000-0000-000000000006', true, 'PUBLISHED', 40),
  ('b1000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000001', 'Finished goods', 'Finished jars are organized for supply and distribution.', 'a1000000-0000-0000-0000-000000000011', true, 'PUBLISHED', 50)
ON CONFLICT (business_unit_id, sort_order) DO UPDATE
SET title = EXCLUDED.title,
    description = EXCLUDED.description,
    media_id = EXCLUDED.media_id,
    is_public = EXCLUDED.is_public,
    status = EXCLUDED.status,
    updated_at = now();

DELETE FROM gallery_items
WHERE gallery_id = 'c0000000-0000-0000-0000-000000000001';

INSERT INTO gallery_items (id, gallery_id, media_id, caption, sort_order)
VALUES
  ('d1000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000004', 'Nova Water product formats', 10),
  ('d1000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000005', 'Filling and capping line', 20),
  ('d1000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000006', 'Quality review', 30),
  ('d1000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000008', 'Dispatch preparation', 40),
  ('d1000000-0000-0000-0000-000000000005', 'c0000000-0000-0000-0000-000000000001', 'a1000000-0000-0000-0000-000000000014', 'Purity detail', 50);

UPDATE business_units
SET featured_media_id = 'a1000000-0000-0000-0000-000000000004',
    updated_at = now()
WHERE slug = 'water-beverages';

UPDATE companies
SET legal_name = 'MELAYAN MANUFACTURING PLC',
    display_name = 'Melayan Manufacturing PLC',
    slug = 'melayan-manufacturing',
    updated_at = now()
WHERE id = '10000000-0000-0000-0000-000000000001';

UPDATE legal_documents
SET title = replace(title, 'MELAYAN MANUFACTURING BUSINESS PLC', 'MELAYAN MANUFACTURING PLC'),
    updated_at = now()
WHERE title LIKE '%MELAYAN MANUFACTURING BUSINESS PLC%';
