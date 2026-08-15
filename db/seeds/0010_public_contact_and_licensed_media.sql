UPDATE media
SET path = CASE id
      WHEN 'a0000000-0000-0000-0000-000000000001' THEN '/images/homepage/melayan-manufacturing-hero.webp'
      WHEN 'a0000000-0000-0000-0000-000000000002' THEN '/images/homepage/nova-water.webp'
      WHEN 'a0000000-0000-0000-0000-000000000003' THEN '/images/homepage/agro-processing.webp'
      WHEN 'a0000000-0000-0000-0000-000000000004' THEN '/images/homepage/logistics-development.webp'
    END,
    mime_type = 'image/webp',
    byte_size = CASE id
      WHEN 'a0000000-0000-0000-0000-000000000001' THEN 218656
      WHEN 'a0000000-0000-0000-0000-000000000002' THEN 220856
      WHEN 'a0000000-0000-0000-0000-000000000003' THEN 391978
      WHEN 'a0000000-0000-0000-0000-000000000004' THEN 200144
    END,
    alt_text = CASE id
      WHEN 'a0000000-0000-0000-0000-000000000001' THEN 'Industrial production machinery arranged across an empty factory floor'
      WHEN 'a0000000-0000-0000-0000-000000000002' THEN 'Bottled water moving through an automated packaging line'
      WHEN 'a0000000-0000-0000-0000-000000000003' THEN 'Sunflower field under a clear sky'
      WHEN 'a0000000-0000-0000-0000-000000000004' THEN 'Empty industrial loading area with stacked wooden pallets'
    END
WHERE id IN (
  'a0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000002',
  'a0000000-0000-0000-0000-000000000003',
  'a0000000-0000-0000-0000-000000000004'
);

UPDATE galleries
SET title = 'Nova Water Gallery',
    description = 'Representative production, quality, product, and distribution photography.'
WHERE id = 'c0000000-0000-0000-0000-000000000001';

UPDATE gallery_items
SET caption = CASE id
  WHEN 'd0000000-0000-0000-0000-000000000001' THEN 'Automated water packaging line'
END
WHERE id = 'd0000000-0000-0000-0000-000000000001';

INSERT INTO site_settings (id, setting_key, value, description, is_public)
VALUES (
  '90000000-0000-0000-0000-000000000020',
  'contact.public',
  '[{"company":"Melayan Manufacturing PLC","address":"Sebeta, Oromia, Ethiopia - P.O. Box 4055","phones":[{"label":"Telephone","value":"+251 11 366 2099"},{"label":"Mobile","value":"+251 96 567 575"}],"contacts":[{"name":"Ayub","phones":[{"label":"Mobile","value":"+251 91 151 3620"},{"label":"Mobile","value":"+251 91 121 7724"}],"email":"Ayubgwg@gmail.com"}]}]'::jsonb,
  'Public telephone, mobile, postal, and named contact options.',
  true
)
ON CONFLICT (setting_key) DO UPDATE
SET value = EXCLUDED.value,
    description = EXCLUDED.description,
    is_public = EXCLUDED.is_public;

UPDATE companies
SET address = 'Sebeta, Oromia, Ethiopia - P.O. Box 4055',
    phone = '+251 11 366 2099',
    email = 'Ayubgwg@gmail.com'
WHERE id = '10000000-0000-0000-0000-000000000001';

UPDATE legal_documents
SET issuer = 'Oromia Trade Bureau',
    issue_date_text = '22/4/2011',
    modified_date_text = '22/4/2018',
    file_url = '/documents/melayan-business-license.pdf'
WHERE id = '80000000-0000-0000-0000-000000000001';

UPDATE legal_documents
SET issuer = 'Ministry of Trade and Regional Integration',
    modified_date_text = '20/4/2018',
    file_url = '/documents/melayan-commercial-registration.pdf'
WHERE id = '80000000-0000-0000-0000-000000000002';

UPDATE legal_documents
SET file_url = '/documents/melayan-investment-license.jpeg',
    thumbnail_url = '/documents/melayan-investment-license.jpeg'
WHERE id = '80000000-0000-0000-0000-000000000003'
  AND document_type = 'INVESTMENT_LICENSE';

UPDATE galleries
SET slug = 'nova-water-gallery'
WHERE id = 'c0000000-0000-0000-0000-000000000001';
