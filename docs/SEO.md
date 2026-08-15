# Search and social metadata

Public metadata follows the Next.js App Router metadata conventions and is generated on the server from published CMS records.

## Managed fields

Pages, products, and news articles support:

- SEO title and description;
- canonical URL;
- social-sharing image;
- explicit no-index control.

Pages use their Open Graph media relationship. Products and news can select a dedicated social image and otherwise fall back to their public hero or featured image. If neither is available, the application serves the branded 1200×630 default image from `/opengraph-image`.

Canonical URLs default to the public route beneath `NEXT_PUBLIC_SITE_URL`. Enter a custom canonical only when the same approved content genuinely exists at another preferred URL.

## Discovery endpoints

- `/sitemap.xml` includes only published, indexable pages, products, and news.
- `/robots.txt` allows the public showcase and advertises the sitemap.
- `/manifest.webmanifest` describes the public site identity.

Draft, archived, inactive, future-dated, and no-index records are excluded where applicable. Redirect-only URLs are not added to the sitemap.

## Structured data

The public shell emits `WebSite` and CMS-backed organization data. Product pages emit `Product` data without invented offers, pricing, ratings, or availability. News pages emit `Article` data from published article fields.

Structured data must not be expanded with addresses, contact points, certifications, claims, prices, or availability unless those values are approved and already represented by the public CMS record.

## Production requirement

Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin before building or deploying. Canonical URLs, sitemap entries, structured-data identifiers, and social images derive from it.

Run `node scripts/seo-contract-check.mjs` against a running application to verify the generated endpoints and markup.
