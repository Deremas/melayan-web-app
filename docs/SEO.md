# SEO and discovery

Public metadata follows the Next.js App Router metadata conventions and is generated at build time from typed content modules and page fallbacks.

Canonical URLs, Open Graph, Twitter cards, robots, sitemap, and structured data are produced without client-side content fetching.

The public shell emits `WebSite` and organization data from approved company names in `lib/content`. Product pages emit `Product` data without invented offers, pricing, ratings, or availability. News pages emit `Article` data only when published articles exist.

Structured data must not be expanded with addresses, contact points, certifications, claims, prices, or availability unless those values are approved and already represented in public content.
