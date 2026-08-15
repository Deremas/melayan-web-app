INSERT INTO media (id, storage_provider, path, original_filename, mime_type, byte_size, alt_text, focal_position_x, focal_position_y)
VALUES
  ('a1000000-0000-0000-0000-000000000017', 'LOCAL', '/images/images/Nova-10L-jar.png', 'Nova-10L-jar.png', 'image/png', 1738700, 'Nova Water 10L jar on a clean studio background', 50, 50),
  ('a1000000-0000-0000-0000-000000000018', 'LOCAL', '/images/images/Nova-15L-jar.png', 'Nova-15L-jar.png', 'image/png', 1731058, 'Nova Water 15L jar on a clean studio background', 50, 50),
  ('a1000000-0000-0000-0000-000000000019', 'LOCAL', '/images/images/Nova-20L-jar.png', 'Nova-20L-jar.png', 'image/png', 1927181, 'Nova Water 20L jar on a clean studio background', 50, 50)
ON CONFLICT (id) DO UPDATE
SET path = EXCLUDED.path,
    original_filename = EXCLUDED.original_filename,
    mime_type = EXCLUDED.mime_type,
    byte_size = EXCLUDED.byte_size,
    alt_text = EXCLUDED.alt_text,
    focal_position_x = EXCLUDED.focal_position_x,
    focal_position_y = EXCLUDED.focal_position_y,
    updated_at = now();

UPDATE products
SET hero_media_id = CASE slug
      WHEN 'nova-water-10l' THEN 'a1000000-0000-0000-0000-000000000017'::uuid
      WHEN 'nova-water-15l' THEN 'a1000000-0000-0000-0000-000000000018'::uuid
      WHEN 'nova-water-20l' THEN 'a1000000-0000-0000-0000-000000000019'::uuid
      ELSE hero_media_id
    END,
    updated_at = now()
WHERE slug IN ('nova-water-10l', 'nova-water-15l', 'nova-water-20l');
