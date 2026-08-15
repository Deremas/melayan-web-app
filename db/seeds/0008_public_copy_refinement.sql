-- Keep editorial provenance available in Admin while ensuring published copy is visitor-facing.

UPDATE pages
SET seo_description = 'Explore Nova Water product formats, quality commitments, and pathways for supply, distribution, and partnership.',
    updated_at = now()
WHERE route_path = '/businesses/water-beverages/nova-water';

UPDATE quality_features
SET description = CASE title
  WHEN 'High-tech purification'
    THEN 'Nova Water is produced using a high-tech purification approach.'
  WHEN 'Packed at the source'
    THEN 'Packing at the source supports careful handling from filling through sealing.'
  WHEN 'Own packaging manufacturing'
    THEN 'In-house packaging manufacturing supports closer coordination between container supply and water production.'
  WHEN 'No flavor, preservatives, or additives'
    THEN 'Nova Water is presented without added flavor, preservatives, or additives.'
  WHEN 'Fair pricing'
    THEN 'Nova Water is positioned around practical access for everyday supply needs.'
  ELSE description
END,
updated_at = now()
WHERE title IN (
  'High-tech purification',
  'Packed at the source',
  'Own packaging manufacturing',
  'No flavor, preservatives, or additives',
  'Fair pricing'
);
