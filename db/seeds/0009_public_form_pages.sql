INSERT INTO pages (id,title,slug,route_path,status,seo_title,seo_description,no_index,published_at)
VALUES
  ('50000000-0000-0000-0000-000000000020','Contact','contact','/contact','PUBLISHED','Contact Melayan','Send an enquiry to the appropriate Melayan business team.',false,now()),
  ('50000000-0000-0000-0000-000000000021','Request a Quote','get-a-quote','/get-a-quote','PUBLISHED','Request a Quote','Prepare a structured commercial enquiry across the represented Melayan businesses.',false,now()),
  ('50000000-0000-0000-0000-000000000022','Become an Agent','become-an-agent','/become-an-agent','PUBLISHED','Become a Nova Water Agent','Submit an expression of interest for Nova Water agency opportunities.',false,now()),
  ('50000000-0000-0000-0000-000000000023','Corporate Supply','corporate-supply','/corporate-supply','PUBLISHED','Nova Water Corporate Supply','Prepare a Nova Water supply enquiry for your organization.',false,now())
ON CONFLICT (route_path) DO UPDATE SET
  title=excluded.title,
  slug=excluded.slug,
  seo_title=excluded.seo_title,
  seo_description=excluded.seo_description,
  updated_at=now();
