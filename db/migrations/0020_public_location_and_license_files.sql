UPDATE companies
SET address = 'Sebeta, Oromia, Ethiopia - P.O. Box 4055'
WHERE id = '10000000-0000-0000-0000-000000000001';

UPDATE site_settings
SET value = '[{"company":"Melayan Manufacturing PLC","address":"Sebeta, Oromia, Ethiopia - P.O. Box 4055","phones":[{"label":"Telephone","value":"+251 11 366 2099"},{"label":"Mobile","value":"+251 96 567 575"}],"contacts":[{"name":"Ayub","phones":[{"label":"Mobile","value":"+251 91 151 3620"},{"label":"Mobile","value":"+251 91 121 7724"}],"email":"Ayubgwg@gmail.com"}]}]'::jsonb,
    is_public = true
WHERE setting_key = 'contact.public';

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

UPDATE galleries
SET slug = 'nova-water-gallery'
WHERE id = 'c0000000-0000-0000-0000-000000000001';
