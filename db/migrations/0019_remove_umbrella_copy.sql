UPDATE site_settings
SET value=to_jsonb('Melayan businesses'::text),updated_at=now()
WHERE setting_key='homepage.introduction.eyebrow';
