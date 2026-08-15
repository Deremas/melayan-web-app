# Architecture

The website uses Next.js App Router with strict TypeScript and no `src` directory. Server Components are the default; Client Components are reserved for browser interaction.

`app/(site)` contains the public showcase routes. Domain components live under `components`. Typed public content lives under `lib/content`. Thin accessors in `lib/queries` keep page imports stable.

There is no website database and no Admin CMS. Content changes are code changes reviewed like any other feature.

Public form submissions are validated with Zod on the server and delivered by email through Resend. The website never writes enquiry data to a database and must not connect to Nova ERP directly.

Key boundaries:

- `lib/env.ts`: validated environment configuration
- `lib/content`: typed public content source of truth
- `lib/queries`: page-facing content accessors and metadata helpers
- `lib/leads`: enquiry delivery
- `lib/services/notifications`: Resend email integration
- `lib/validation`: shared Zod schemas

SEO-critical content renders on the server. Client-side fetching is not used for ordinary page content. Routes with insufficient approved content remain unpublished or return not found.
