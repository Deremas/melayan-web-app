ALTER TABLE products
  ADD COLUMN canonical_url text,
  ADD COLUMN open_graph_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  ADD COLUMN no_index boolean NOT NULL DEFAULT false;

ALTER TABLE news_posts
  ADD COLUMN canonical_url text,
  ADD COLUMN open_graph_media_id uuid REFERENCES media(id) ON DELETE SET NULL,
  ADD COLUMN no_index boolean NOT NULL DEFAULT false;

CREATE INDEX products_public_seo_idx ON products (slug) WHERE status='PUBLISHED' AND no_index=false;
CREATE INDEX news_posts_public_seo_idx ON news_posts (slug) WHERE status='PUBLISHED' AND no_index=false;
