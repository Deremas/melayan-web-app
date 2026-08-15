# Melayan Corporate Website

A public showcase website for Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC. The site presents their approved businesses, products, corporate records, and enquiry paths in one focused public experience.

## What the website includes

- Server-rendered public pages built with Next.js App Router and strict TypeScript
- Business discovery and publication-gated business detail pages
- Nova Water and agro-processing product catalogue and product details
- About, quality, news, legal-document, and contact content
- Contact, quote, corporate-supply, and agent forms validated with Zod
- Email delivery to Ayub at `Ayubgwg@gmail.com` via Resend
- Responsive navigation, loaders, empty/error states, structured metadata, sitemap, and robots

There is no Admin interface and no website database. Content changes are made in typed modules under `lib/content/`.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui and Base UI primitives
- lucide-react
- Zod
- Resend for enquiry email delivery

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env`:

   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Start development:

   ```bash
   npm run dev
   ```

## Email delivery

Public forms send enquiry details by email. Production delivery requires:

```env
RESEND_API_KEY=re_...
LEAD_EMAIL_FROM=Melayan Website <website@your-verified-domain.com>
```

All public form notifications are addressed to Ayub at `Ayubgwg@gmail.com`. Resubmissions with the same `submissionKey` reuse Resend’s idempotency key.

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
app/                 Next.js routes, layouts, actions, metadata
components/          Public UI and shared interaction components
lib/content/         Typed public content source of truth
lib/queries/         Thin content accessors used by pages
lib/leads/           Email-only enquiry delivery
lib/services/        Resend email integration
lib/validation/      Zod schemas
public/              Optimized public assets
scripts/             QA and visual tools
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
- Keep Melayan website data separate from Nova ERP data.
- Use a maximum of five essential photographic assets until final company photography is supplied.

See [docs/CONTENT.md](docs/CONTENT.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and [docs/TODO-CONTENT.md](docs/TODO-CONTENT.md) for the current content boundary.
