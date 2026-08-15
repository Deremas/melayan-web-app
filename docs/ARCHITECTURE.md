# Architecture

The website uses Next.js App Router with strict TypeScript and no `src` directory. Server Components are the default; Client Components are reserved for browser interaction.

`app/(site)` contains the public showcase routes. Domain components live under `components`, database access under `lib`, and versioned PostgreSQL SQL under `db`. The project does not ship an Admin interface.

Phase 3 establishes the normalized website schema across identity, organization, content, catalog, editorial configuration, engagement, notifications, and audit history. Ordered migrations are immutable after application; corrective schema changes must be added as new migration files. Verified seed files are independent, transactional, and repeatable.

Phase 4 connects the homepage Server Component to a server-only, parameterized `pg` read model. Database rows are mapped into a UI-specific view model and validated with Zod before being passed to section components. Public read models use shared cache tags, and successful CMS mutations expire `public-content` and `site-chrome` for immediate publication integrity.

When `DATABASE_URL` is absent, development uses an explicitly scoped typed fallback so visual work can continue. Production throws and uses the route error boundary; it never silently serves fallback content. Public submissions will be validated with Zod on the server and persisted before optional notification delivery.

The website database is separate from Nova ERP. Any later ERP connection must use a defined authenticated API.

Key boundaries:

- `lib/env.ts`: validated environment configuration
- `lib/db.ts`: lazy PostgreSQL pool and query helper
- `lib/queries`: server-only parameterized read models
- `lib/services`: application and integration services
- `lib/validation`: shared Zod schemas
- `db/migrations`: ordered, transactional SQL migrations
- `db/seeds`: idempotent verified seed data

SEO-critical content renders on the server. Client-side fetching is not used for ordinary page content. Routes with insufficient approved content remain unpublished or return not found.

Phase 5 adds database-backed `/about` and `/businesses` routes through `lib/queries/public-pages.ts`. Reusable business components live under `components/business`; later Nova and sector pages should compose these primitives rather than duplicate page templates. Both routes retain development fallbacks but require PostgreSQL in production.

Phase 6 adds server-rendered Nova Water, global catalogue, product-detail, quality, and commercial-pathway routes. `lib/queries/nova.ts` is the public read boundary. Comparative marketing claims live in a dedicated approval table; public queries never read pending claims, and a database constraint prevents publication unless a claim is approved.

Phase 7 adds one reusable sector-page view model and composition for Agro Processing, Packaging, Real Estate, Transportation & Distribution, and Recycling. `lib/queries/sector-pages.ts` requires the business unit, page, and hero to all be published before returning public content. Agro Processing currently satisfies that gate; the other four route implementations deliberately return not found until their draft records are approved.

The showcase has no Admin route or browser-based CMS. Public content is maintained through typed read models and versioned, reviewable PostgreSQL migrations/seeds.

The public shell is server-backed through `lib/queries/site-chrome.ts`. Enabled navigation items are filtered again against business and news publication state before they reach the header or footer. `lib/queries/news.ts` exposes only published articles, while the article route returns the shared not-found state for unknown or non-public slugs. Legal-document previews remain unavailable until an approved `file_url` is attached; the public viewer never infers or exposes a private media record.
