UPDATE site_settings
SET value = to_jsonb('Melayan operates across manufacturing, agro-processing, packaging, development, and distribution. Each business has a distinct focus and contributes to one shared direction.'::text)
WHERE setting_key IN ('homepage.introduction.body', 'about.who_we_are');
