CREATE TABLE admin_roles (
  code text PRIMARY KEY,
  name text NOT NULL UNIQUE,
  description text,
  is_system boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT admin_roles_code_format CHECK (code ~ '^[A-Z][A-Z0-9_]{2,39}$')
);

INSERT INTO admin_roles (code,name,description,is_system) VALUES
  ('SUPER_ADMIN','Super administrator','Full CRUD access to every website resource and access-control setting.',true),
  ('CONTENT_ADMIN','Content administrator','Manages public website content; access-control records remain read-only.',true),
  ('MARKETING','Marketing','Manages leads, news, and media while reading approved content context.',true),
  ('VIEWER','Viewer','Read-only access to content and lead records.',true)
ON CONFLICT (code) DO NOTHING;

ALTER TABLE admin_users ADD COLUMN username text;
UPDATE admin_users SET username=lower(regexp_replace(split_part(email,'@',1),'[^a-z0-9_.-]','','g'))||'-'||substr(replace(id::text,'-',''),1,6) WHERE username IS NULL;
ALTER TABLE admin_users ALTER COLUMN username SET NOT NULL;
ALTER TABLE admin_users ADD CONSTRAINT admin_users_username_normalized CHECK (username=lower(btrim(username)) AND username ~ '^[a-z0-9][a-z0-9_.-]{2,39}$');
CREATE UNIQUE INDEX admin_users_username_unique ON admin_users (lower(username));
ALTER TABLE admin_users ADD COLUMN must_change_password boolean NOT NULL DEFAULT false;
ALTER TABLE admin_users ADD COLUMN password_changed_at timestamptz;
ALTER TABLE admin_users DROP CONSTRAINT IF EXISTS admin_users_role_check;
ALTER TABLE admin_users ADD CONSTRAINT admin_users_role_fk FOREIGN KEY (role) REFERENCES admin_roles(code) ON UPDATE CASCADE;

CREATE TABLE admin_permissions (
  resource text NOT NULL,
  action text NOT NULL CHECK (action IN ('CREATE','READ','UPDATE','DELETE')),
  label text NOT NULL,
  PRIMARY KEY (resource,action),
  CONSTRAINT admin_permissions_resource_format CHECK (resource ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

WITH resources(resource,label) AS (VALUES
  ('companies','Companies'),('businesses','Businesses'),('product-categories','Product categories'),('products','Products'),
  ('pages','Pages and SEO'),('hero','Hero slides'),('statistics','Statistics'),('legal-documents','Legal documents'),
  ('certifications','Certifications'),('process','Process steps'),('quality','Quality features'),('gallery','Galleries'),
  ('gallery-items','Gallery items'),('media','Media library'),('news','News'),('navigation','Navigation'),
  ('social-links','Social links'),('settings','Site settings'),('leads','Lead queue'),('users','Administrators'),
  ('roles','Roles and permissions'),('audit-log','Audit log')
), actions(action) AS (VALUES ('CREATE'),('READ'),('UPDATE'),('DELETE'))
INSERT INTO admin_permissions(resource,action,label)
SELECT resource,action,label||' — '||initcap(lower(action)) FROM resources CROSS JOIN actions
ON CONFLICT (resource,action) DO NOTHING;

CREATE TABLE admin_role_permissions (
  role_code text NOT NULL REFERENCES admin_roles(code) ON DELETE CASCADE ON UPDATE CASCADE,
  resource text NOT NULL,
  action text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (role_code,resource,action),
  FOREIGN KEY (resource,action) REFERENCES admin_permissions(resource,action) ON DELETE CASCADE
);

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'SUPER_ADMIN',resource,action FROM admin_permissions ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'CONTENT_ADMIN',resource,action FROM admin_permissions
WHERE resource NOT IN ('users','roles','audit-log','leads')
   OR (resource IN ('users','roles','audit-log','leads') AND action='READ')
ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'MARKETING',resource,action FROM admin_permissions
WHERE (resource IN ('leads','news','media') AND action IN ('CREATE','READ','UPDATE','DELETE'))
   OR (resource NOT IN ('users','roles','audit-log','leads','news','media') AND action='READ')
   OR (resource='audit-log' AND action='READ')
ON CONFLICT DO NOTHING;

INSERT INTO admin_role_permissions(role_code,resource,action)
SELECT 'VIEWER',resource,action FROM admin_permissions
WHERE action='READ' AND resource NOT IN ('users','roles')
ON CONFLICT DO NOTHING;

CREATE INDEX admin_role_permissions_lookup_idx ON admin_role_permissions(role_code,resource,action);
CREATE TRIGGER admin_roles_set_updated_at BEFORE UPDATE ON admin_roles FOR EACH ROW EXECUTE FUNCTION set_updated_at();
