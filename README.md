# Melayan Corporate Website

A public showcase website for Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC. The site presents their approved businesses, products, corporate records, and enquiry paths in one focused public experience.

## What the website includes

- Statically generated public pages built with Next.js App Router and strict TypeScript
- Business discovery and publication-gated business detail pages
- Nova Water and agro-processing product catalogue and product details
- About, quality, news, legal-document, and contact content
- Contact, quote, corporate-supply, and agent forms validated with Zod
- Email delivery through a small PHP endpoint that calls Resend
- Responsive navigation, loaders, empty/error states, structured metadata, sitemap, and robots

All public copy lives in typed modules under `lib/content/`. Production hosting serves the `out/` static export. Node.js is not required on the server.

## Stack

- Next.js 16 App Router (`output: "export"`)
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui and Base UI primitives
- lucide-react
- Zod
- PHP + Resend for enquiry email delivery on cPanel

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start development:

   ```bash
   npm run dev
   ```

Page content needs no environment variables. Form email delivery is handled by `/contact.php` after a static deploy; it will not send mail from `next dev` unless that PHP endpoint is available.

## Production build

```bash
npm run typecheck
npm run lint
npm run build
```

Upload the contents of `out/` to the cPanel document root for `melayanmanufacturing.com`. See [CPANEL_STATIC_DEPLOYMENT.md](CPANEL_STATIC_DEPLOYMENT.md).

## Email delivery

Public forms POST JSON to `/contact.php`. That PHP handler validates the submission and sends email through Resend. The Resend API key stays in a private file outside the web root. It must never appear in Next.js env vars, `out/`, or browser JavaScript.

**Rotate the old Resend API key and use a newly generated key.** The previous key was visible during deployment/debugging and must not be reused.

## Public routes

- `/`
- `/about`
- `/businesses`
- `/businesses/water-beverages`
- `/businesses/water-beverages/nova-water`
- `/businesses/agro-processing`
- `/products`
- `/products/[slug]`
- `/quality`
- `/news`
- `/contact`
- `/get-a-quote`
- `/corporate-supply`
- `/become-an-agent`

Business routes without approved content remain unavailable rather than displaying invented information.

## Project structure

```text
app/                 Next.js routes, layouts, and metadata
components/          Public UI and shared interaction components
lib/content/         Typed public content source of truth
lib/queries/         Thin content accessors used by pages
lib/validation/      Zod schemas
public/              Public assets and contact.php
deployment/          PHP example config and cPanel notes
docs/                Architecture and content documentation
```

## Validation

Run before release:

```bash
npm run lint
npm run typecheck
npm run build
```

Responsive QA targets are 320, 375, 390, 430, 768, 1024, and 1440 pixels. Public content must never expose drafts, internal notes, unsupported claims, or personal submission values in URLs.

## Content rules

- Publish only supplied or verified facts.
- Keep optional sections hidden when approved content is absent.
- Do not invent specifications, certifications, capacities, locations, projects, or environmental claims.
- Do not add an admin panel, CMS, database, or Nova ERP connection.
- Use a maximum of five essential photographic assets until final company photography is supplied.

See [docs/CONTENT.md](docs/CONTENT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/TODO-CONTENT.md](docs/TODO-CONTENT.md) for the current content boundary.
