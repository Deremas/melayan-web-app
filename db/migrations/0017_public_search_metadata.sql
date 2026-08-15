UPDATE pages
SET seo_title = CASE route_path
  WHEN '/' THEN 'Melayan | Manufacturing, Agro Processing & Nova Water Ethiopia'
  WHEN '/about' THEN 'About Melayan Manufacturing Businesses in Ethiopia'
  WHEN '/businesses' THEN 'Melayan Businesses in Ethiopia'
  WHEN '/businesses/water-beverages/nova-water' THEN 'Nova Water Ethiopia — 10L, 15L & 20L'
  WHEN '/businesses/agro-processing' THEN 'Agro Processing Products — Melex PLC Ethiopia'
  WHEN '/products' THEN 'Nova Water & Agro Processing Products'
  WHEN '/contact' THEN 'Contact Melayan Ethiopia'
  WHEN '/get-a-quote' THEN 'Request a Product or Supply Quote'
  WHEN '/become-an-agent' THEN 'Become a Nova Water Agent in Ethiopia'
  ELSE seo_title
END,
seo_description = CASE route_path
  WHEN '/' THEN 'Explore Melayan manufacturing businesses in Ethiopia, including Nova Water, agro-processing products, packaging, distribution, and business enquiries.'
  WHEN '/about' THEN 'Learn about Melayan businesses, values, companies, manufacturing scale, and public corporate records in Ethiopia.'
  WHEN '/businesses' THEN 'Explore Melayan businesses across water and beverages, agro processing, packaging, development, transportation, and distribution in Ethiopia.'
  WHEN '/businesses/water-beverages/nova-water' THEN 'Explore Nova Water 10L, 15L, and 20L formats, quality information, corporate supply, and distribution enquiries in Ethiopia.'
  WHEN '/businesses/agro-processing' THEN 'Explore sunflower oil, soybean oil, and soybean meal products from Melex PLC in Ethiopia.'
  WHEN '/products' THEN 'Browse Nova Water and agro-processing products from Melayan businesses in Ethiopia.'
  WHEN '/contact' THEN 'Contact Ayub about Melayan businesses, Nova Water, agro-processing products, supply, distribution, and partnerships.'
  WHEN '/get-a-quote' THEN 'Request a quote for Nova Water, agro-processing, packaging, transportation, distribution, or other Melayan business needs.'
  WHEN '/become-an-agent' THEN 'Submit an expression of interest for Nova Water distribution and agency opportunities in Ethiopia.'
  ELSE seo_description
END,
updated_at = now()
WHERE route_path IN ('/','/about','/businesses','/businesses/water-beverages/nova-water','/businesses/agro-processing','/products','/contact','/get-a-quote','/become-an-agent');

UPDATE pages SET status='DRAFT',no_index=true,updated_at=now() WHERE route_path='/sustainability';
