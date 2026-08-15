UPDATE site_settings
SET value = replace(value::text, '+251 96 556 757', '+251 96 567 575')::jsonb
WHERE setting_key = 'contact.public'
  AND value::text LIKE '%+251 96 556 757%';
