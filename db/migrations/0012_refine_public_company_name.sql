UPDATE site_settings
SET value = replace(
  value::text,
  'Melayan Manufacturing Business PLC',
  'Melayan Manufacturing PLC'
)::jsonb
WHERE value::text LIKE '%Melayan Manufacturing Business PLC%';
