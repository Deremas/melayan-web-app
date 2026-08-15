INSERT INTO media (id, storage_provider, path, original_filename, mime_type, byte_size, alt_text, focal_position_x, focal_position_y)
VALUES (
  'a1000000-0000-0000-0000-000000000016',
  'LOCAL',
  '/images/images/nova-jars.png',
  'nova-jars.png',
  'image/png',
  1594204,
  'Nova Water jars arranged as a product family',
  50,
  50
)
ON CONFLICT (id) DO UPDATE
SET path = EXCLUDED.path,
    original_filename = EXCLUDED.original_filename,
    mime_type = EXCLUDED.mime_type,
    byte_size = EXCLUDED.byte_size,
    alt_text = EXCLUDED.alt_text,
    focal_position_x = EXCLUDED.focal_position_x,
    focal_position_y = EXCLUDED.focal_position_y,
    updated_at = now();

UPDATE business_units
SET featured_media_id = 'a1000000-0000-0000-0000-000000000016',
    is_homepage_featured = true,
    updated_at = now()
WHERE slug = 'water-beverages';

UPDATE business_units
SET featured_media_id = 'a1000000-0000-0000-0000-000000000008',
    is_homepage_featured = true,
    updated_at = now()
WHERE slug = 'transportation-distribution'
  AND publication_status = 'PUBLISHED'
  AND is_active = true;
