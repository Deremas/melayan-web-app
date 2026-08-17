# Architecture

The website uses Next.js App Router with strict TypeScript and no `src` directory. Production is a static export (`output: "export"`). Pages are generated at build time and served as files from cPanel. No Node.js runtime, admin panel, CMS, or database is part of this site.

Server Components are the default at build time. Client Components are reserved for browser interaction.

`app/(site)` contains the public showcase routes. Domain components live under `components`. Typed public content lives under `lib/content`. Thin accessors in `lib/queries` keep page imports stable. Content changes are code changes.

Public form submissions are validated with Zod in the browser and again in `public/contact.php`. The PHP endpoint delivers email through Resend using a private config file outside the web root.

Key boundaries:

- `lib/site.ts`: public site URL and contact endpoint
- `lib/content`: typed public content source of truth
- `lib/queries`: page-facing content accessors and metadata helpers
- `lib/validation`: shared Zod schemas
- `public/contact.php`: cPanel email handler (no secrets in the frontend)

SEO-critical content is generated at build time. Client-side fetching is not used for ordinary page content. Routes with insufficient approved content remain unpublished or return not found.

Deployment: [CPANEL_STATIC_DEPLOYMENT.md](../CPANEL_STATIC_DEPLOYMENT.md).
