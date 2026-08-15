UPDATE business_units
SET description = 'Discuss transportation, distribution, and supply coordination for the represented businesses.',
    publication_status = 'PUBLISHED',
    featured_media_id = 'a1000000-0000-0000-0000-000000000008',
    is_homepage_featured = true,
    updated_at = now()
WHERE slug = 'transportation-distribution'
  AND is_active = true;

UPDATE pages
SET status = 'PUBLISHED',
    seo_title = 'Transportation & Distribution',
    seo_description = 'Discuss transportation, distribution, and supply coordination for Melayan business needs.',
    published_at = COALESCE(published_at, now()),
    updated_at = now()
WHERE route_path = '/businesses/transportation-distribution';

UPDATE hero_slides
SET eyebrow = 'Bonanza / Transportation',
    title = 'Distribution support for business needs.',
    description = 'Discuss transportation, distribution, and supply coordination for the represented businesses.',
    desktop_media_id = 'a1000000-0000-0000-0000-000000000008',
    mobile_media_id = 'a1000000-0000-0000-0000-000000000008',
    primary_cta_label = 'Request coordination',
    primary_cta_href = '/get-a-quote?interest=transportation',
    secondary_cta_label = 'Contact the group',
    secondary_cta_href = '/contact',
    status = 'PUBLISHED',
    updated_at = now()
WHERE page_id = '50000000-0000-0000-0000-000000000010';
