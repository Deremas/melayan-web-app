INSERT INTO navigation_items (id, label, href, location, business_unit_id, is_external, is_enabled, sort_order)
VALUES
  ('f0000000-0000-0000-0000-000000000001', 'Home', '/', 'HEADER', NULL, false, true, 10),
  ('f0000000-0000-0000-0000-000000000002', 'About', '/about', 'HEADER', NULL, false, true, 20),
  ('f0000000-0000-0000-0000-000000000003', 'Products', '/products', 'HEADER', NULL, false, true, 30),
  ('f0000000-0000-0000-0000-000000000004', 'Quality', '/quality', 'HEADER', NULL, false, true, 40),
  ('f0000000-0000-0000-0000-000000000005', 'News', '/news', 'HEADER', NULL, false, true, 50),
  ('f0000000-0000-0000-0000-000000000006', 'Contact', '/contact', 'HEADER', NULL, false, true, 60),
  ('f0000000-0000-0000-0000-000000000011', 'Water & Beverages', '/businesses/water-beverages', 'BUSINESSES_MENU', '20000000-0000-0000-0000-000000000001', false, true, 10),
  ('f0000000-0000-0000-0000-000000000012', 'Nova Water', '/businesses/water-beverages/nova-water', 'BUSINESSES_MENU', '20000000-0000-0000-0000-000000000001', false, true, 20),
  ('f0000000-0000-0000-0000-000000000013', 'Agro Processing', '/businesses/agro-processing', 'BUSINESSES_MENU', '20000000-0000-0000-0000-000000000002', false, true, 30),
  ('f0000000-0000-0000-0000-000000000021', 'About', '/about', 'FOOTER', NULL, false, true, 10),
  ('f0000000-0000-0000-0000-000000000022', 'Quality', '/quality', 'FOOTER', NULL, false, true, 20),
  ('f0000000-0000-0000-0000-000000000023', 'News', '/news', 'FOOTER', NULL, false, true, 30),
  ('f0000000-0000-0000-0000-000000000031', 'Get a Quote', '/get-a-quote', 'UTILITY', NULL, false, true, 10),
  ('f0000000-0000-0000-0000-000000000032', 'Become an Agent', '/become-an-agent', 'UTILITY', NULL, false, true, 20),
  ('f0000000-0000-0000-0000-000000000033', 'Contact', '/contact', 'UTILITY', NULL, false, true, 30)
ON CONFLICT (id) DO NOTHING;

INSERT INTO pages (id, title, slug, route_path, status, seo_title, seo_description, published_at)
VALUES
  ('50000000-0000-0000-0000-000000000012', 'News', 'news', '/news', 'PUBLISHED', 'News', 'Published news and updates from the Melayan businesses.', now()),
  ('50000000-0000-0000-0000-000000000013', 'Sustainability', 'sustainability', '/sustainability', 'DRAFT', 'Sustainability', NULL, NULL)
ON CONFLICT (id) DO NOTHING;
