# Architecture

The website uses Next.js App Router with strict TypeScript and no `src` directory. Server Components are the default; Client Components are reserved for browser interaction.

`app/(site)` contains public routes and `app/admin` reserves the CMS namespace. Domain components live under `components`, database access under `lib`, and versioned PostgreSQL SQL under `db`.

Public content will be queried by Server Components through parameterized `pg` calls. Public submissions will be validated with Zod on the server and persisted before optional notification delivery.

The website database is separate from Nova ERP. Any later ERP connection must use a defined authenticated API.

Key boundaries:

- `lib/env.ts`: validated environment configuration
- `lib/db.ts`: lazy PostgreSQL pool and query helper
- `lib/queries`: read models (Phase 4)
- `lib/services`: application and integration services
- `lib/validation`: shared Zod schemas
- `db/migrations`: ordered, transactional SQL migrations
- `db/seeds`: idempotent verified seed data

SEO-critical content renders on the server. Client-side fetching is not used for ordinary page content. Routes with insufficient approved content remain unpublished or return not found.
