UPDATE hero_slides hs
SET description = CASE p.route_path
  WHEN '/' THEN 'Manufacturing, agro-processing, packaging, development, and distribution under one shared direction.'
  WHEN '/about' THEN 'Manufacturing, agro-processing, development, and distribution businesses working toward one shared vision.'
  ELSE hs.description
END,
updated_at = now()
FROM pages p
WHERE hs.page_id = p.id AND p.route_path IN ('/', '/about');

UPDATE pages
SET seo_description = CASE route_path
  WHEN '/' THEN 'Explore Melayan businesses, products, capabilities, and partnership opportunities.'
  WHEN '/about' THEN 'Learn about Melayan''s vision, values, companies, and public corporate records.'
  WHEN '/products' THEN 'Browse products across the Melayan business portfolio.'
  WHEN '/quality' THEN 'Explore Melayan product, manufacturing, and corporate-record principles.'
  WHEN '/businesses/agro-processing' THEN 'Explore edible oils and soybean meal from Melex PLC.'
  WHEN '/get-a-quote' THEN 'Request product, supply, or partnership information from the appropriate Melayan team.'
  WHEN '/news' THEN 'News and updates from the Melayan businesses.'
  ELSE seo_description
END,
updated_at = now()
WHERE route_path IN ('/', '/about', '/products', '/quality', '/businesses/agro-processing', '/get-a-quote', '/news');
