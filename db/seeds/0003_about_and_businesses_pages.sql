INSERT INTO pages (
  id, title, slug, route_path, status, seo_title, seo_description, published_at
)
VALUES
  (
    '50000000-0000-0000-0000-000000000002',
    'About',
    'about',
    '/about',
    'PUBLISHED',
    'About the Organization',
    'Learn about the vision, mission, values, companies, and verified corporate records represented by the Melayan corporate website.',
    now()
  ),
  (
    '50000000-0000-0000-0000-000000000003',
    'Businesses',
    'businesses',
    '/businesses',
    'PUBLISHED',
    'Our Businesses',
    'Explore water and beverages, agro processing, packaging, real estate, transportation and distribution, and the pending recycling capability.',
    now()
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO hero_slides (
  id, page_id, eyebrow, title, description, desktop_media_id, mobile_media_id,
  primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href,
  status, sort_order
)
VALUES
  (
    '60000000-0000-0000-0000-000000000002',
    '50000000-0000-0000-0000-000000000002',
    'About the organization',
    'One vision. Multiple businesses.',
    'A corporate platform representing manufacturing, agro-processing, development, and distribution businesses.',
    'a0000000-0000-0000-0000-000000000001',
    'a0000000-0000-0000-0000-000000000001',
    'Explore our businesses',
    '/businesses',
    'View legal records',
    '/about#legal-records',
    'PUBLISHED',
    10
  ),
  (
    '60000000-0000-0000-0000-000000000003',
    '50000000-0000-0000-0000-000000000003',
    'Our business portfolio',
    'Choose the business that matters to you.',
    'One connected corporate experience with a direct path into each product, capability, project, or partnership area.',
    'a0000000-0000-0000-0000-000000000004',
    'a0000000-0000-0000-0000-000000000004',
    'Browse the portfolio',
    '/businesses#portfolio',
    'Contact the group',
    '/contact',
    'PUBLISHED',
    10
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO site_settings (id, setting_key, value, description, is_public)
VALUES
  (
    '90000000-0000-0000-0000-000000000007',
    'about.who_we_are',
    to_jsonb('The website brings the businesses associated with Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC into one clear corporate experience.'::text),
    'Approved About page organization introduction.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000008',
    'about.owner_message',
    to_jsonb('Welcome to our company. We believe that every great achievement begins with a bold vision and a humble first step. Our guiding motto is “Dream Big, Start Small.” It reminds us that success is built through determination, continuous improvement, and a commitment to excellence. Thank you for visiting us—we look forward to building a better future together.'::text),
    'Management-supplied owner message. Owner name, position, and photo remain unpublished until confirmed.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000009',
    'group.mission',
    to_jsonb('To create value through high-quality products, responsible business practices, and continuous innovation while contributing to the growth of our customers, employees, and communities.'::text),
    'Management-supplied group mission.',
    true
  ),
  (
    '90000000-0000-0000-0000-000000000010',
    'group.values',
    '["Integrity", "Quality", "Innovation", "Customer Commitment", "Teamwork", "Sustainability"]'::jsonb,
    'Management-supplied group values.',
    true
  )
ON CONFLICT (id) DO NOTHING;
