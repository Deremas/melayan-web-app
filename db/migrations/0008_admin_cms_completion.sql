WITH resources(resource,label) AS (VALUES
  ('product-media','Product media'),
  ('news-categories','News categories')
), actions(action) AS (VALUES ('CREATE'),('READ'),('UPDATE'),('DELETE'))
INSERT INTO admin_permissions(resource,action,label)
SELECT resource,action,label||' — '||initcap(lower(action))
FROM resources CROSS JOIN actions
ON CONFLICT (resource,action) DO UPDATE SET label=excluded.label;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'SUPER_ADMIN',resource,action
FROM admin_permissions
WHERE resource IN ('product-media','news-categories')
ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'CONTENT_ADMIN',resource,action
FROM admin_permissions
WHERE resource IN ('product-media','news-categories')
ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'MARKETING',resource,action
FROM admin_permissions
WHERE (resource='news-categories')
   OR (resource='product-media' AND action='READ')
ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'VIEWER',resource,action
FROM admin_permissions
WHERE resource IN ('product-media','news-categories') AND action='READ'
ON CONFLICT DO NOTHING;
