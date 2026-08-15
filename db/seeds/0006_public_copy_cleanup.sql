UPDATE hero_slides
SET description = 'Explore the principles, product points, and public records that shape the current quality experience.'
WHERE id = '60000000-0000-0000-0000-000000000006';

UPDATE media
SET alt_text = CASE id
  WHEN 'a0000000-0000-0000-0000-000000000001' THEN 'Industrial production machinery arranged across an empty factory floor'
  WHEN 'a0000000-0000-0000-0000-000000000002' THEN 'Bottled water moving through an automated packaging line'
  WHEN 'a0000000-0000-0000-0000-000000000003' THEN 'Sunflower field under a clear sky'
  WHEN 'a0000000-0000-0000-0000-000000000004' THEN 'Empty industrial loading area with stacked wooden pallets'
  WHEN 'a0000000-0000-0000-0000-000000000005' THEN 'Laboratory workbench with sample tubes and testing equipment'
  WHEN 'a0000000-0000-0000-0000-000000000006' THEN 'Freight trucks traveling on an open road'
  WHEN 'a0000000-0000-0000-0000-000000000007' THEN 'Close view of an automated bottled-water production line'
  ELSE alt_text
END
WHERE id IN (
  'a0000000-0000-0000-0000-000000000001',
  'a0000000-0000-0000-0000-000000000002',
  'a0000000-0000-0000-0000-000000000003',
  'a0000000-0000-0000-0000-000000000004',
  'a0000000-0000-0000-0000-000000000005',
  'a0000000-0000-0000-0000-000000000006',
  'a0000000-0000-0000-0000-000000000007'
);

UPDATE business_units
SET description = CASE slug
  WHEN 'water-beverages' THEN 'Explore Nova Water formats and pathways for product, supply, and distribution enquiries.'
  WHEN 'agro-processing' THEN 'Explore edible oils and soybean meal represented through Melex PLC.'
  WHEN 'packaging' THEN 'Connect with the group about packaging requirements and commercial enquiries.'
  WHEN 'real-estate' THEN 'Start an enquiry about development and real estate interests.'
  WHEN 'transportation-distribution' THEN 'Discuss transportation, distribution, and supply coordination.'
  WHEN 'recycling' THEN 'Contact the group about recycling and resource-recovery enquiries.'
  ELSE description
END
WHERE slug IN (
  'water-beverages',
  'agro-processing',
  'packaging',
  'real-estate',
  'transportation-distribution',
  'recycling'
);

UPDATE products
SET packaging_details = 'Reusable water container format.'
WHERE slug IN ('nova-water-10l', 'nova-water-15l', 'nova-water-20l');

UPDATE quality_features
SET description = CASE title
  WHEN 'High-tech purification' THEN 'Nova Water is produced using a high-tech purification approach.'
  WHEN 'Packed at the source' THEN 'Packing at the source is a defining point of the current product line.'
  WHEN 'Own packaging manufacturing' THEN 'Packaging manufacturing is represented within the group''s capabilities.'
  WHEN 'No flavor, preservatives, or additives' THEN 'A straightforward product profile for everyday water needs.'
  WHEN 'Fair pricing' THEN 'Nova Water is positioned around practical access for everyday supply needs.'
  ELSE description
END,
source_note = 'Company information'
WHERE business_unit_id = '20000000-0000-0000-0000-000000000001';

UPDATE galleries
SET title = 'Nova Water Gallery',
    description = 'Product, quality, and distribution themes surrounding the Nova Water experience.'
WHERE id = 'c0000000-0000-0000-0000-000000000001';

UPDATE gallery_items
SET caption = CASE id
  WHEN 'd0000000-0000-0000-0000-000000000001' THEN 'Water packaging environment'
  WHEN 'd0000000-0000-0000-0000-000000000002' THEN 'Quality laboratory'
  WHEN 'd0000000-0000-0000-0000-000000000003' THEN 'Distribution fleet'
  WHEN 'd0000000-0000-0000-0000-000000000004' THEN 'Product formats'
  ELSE caption
END
WHERE gallery_id = 'c0000000-0000-0000-0000-000000000001';
