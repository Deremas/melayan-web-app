UPDATE site_settings
SET value = to_jsonb('Melayan brings together manufacturing, agro-processing, packaging, development, and distribution under one business group.'::text)
WHERE setting_key IN ('homepage.introduction.body', 'about.who_we_are');

UPDATE hero_slides hs
SET description = CASE p.route_path
  WHEN '/businesses/water-beverages/nova-water' THEN 'Explore 10L, 15L, and 20L Nova Water formats for homes, workplaces, distribution, and partnership needs.'
  WHEN '/products' THEN 'Browse Nova Water formats and agro-processing product families across the group.'
  WHEN '/quality' THEN 'Explore the quality, manufacturing, and compliance principles behind Nova Water.'
  WHEN '/businesses/agro-processing' THEN 'Explore edible oils and soybean meal from Melex PLC.'
  ELSE hs.description
END,
updated_at = now()
FROM pages p
WHERE hs.page_id = p.id
  AND p.route_path IN (
    '/businesses/water-beverages/nova-water',
    '/products',
    '/quality',
    '/businesses/agro-processing'
  );

UPDATE hero_slides hs
SET title = 'Essential products for everyday markets.', updated_at = now()
FROM pages p
WHERE hs.page_id = p.id AND p.route_path = '/businesses/agro-processing';

UPDATE business_units
SET description = 'Edible oils and soybean meal from Melex PLC.', updated_at = now()
WHERE slug = 'agro-processing';
