# Melayan Corporate Website

A public showcase website for Melayan Manufacturing PLC, Melex PLC, and Bonanza Construction, Industry & Transport PLC. The site presents their approved businesses, products, corporate records, and enquiry paths in one focused public experience.

## What the website includes

- Server-rendered public pages built with Next.js App Router and strict TypeScript
- Business discovery and publication-gated business detail pages
- Nova Water and agro-processing product catalogue and product details
- About, quality, sustainability, news, legal-document, and contact content
- Contact, quote, corporate-supply, and agent forms validated with Zod
- PostgreSQL persistence with idempotent form submissions
- Email notifications sent to Ayub at `Ayubgwg@gmail.com`
- Responsive navigation, loaders, empty/error states, structured metadata, sitemap, and robots

There is no public or private Admin interface. Content changes are made through the versioned PostgreSQL migrations/seeds and the typed public read models.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui and Base UI primitives
- lucide-react
- PostgreSQL through `pg`
- Zod

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and configure PostgreSQL:

   ```env
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/melayan_website
   DATABASE_SSL=false
   DATABASE_POOL_MAX=2
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Prepare the database:

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. Start development:

   ```bash
   npm run dev
   ```

## Email delivery

All public forms persist their submission before email delivery is attempted. The recipient defaults to Ayub:

```env
LEAD_NOTIFICATION_EMAIL=Ayubgwg@gmail.com
```

Production email delivery also requires a Resend API key and a verified sender:

```env
RESEND_API_KEY=re_...
LEAD_EMAIL_FROM=Melayan Website <website@your-verified-domain.com>
```

If email delivery is temporarily unavailable, the lead remains stored in PostgreSQL. Retry due email deliveries with:

```bash
npm run notifications:process
```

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
- `/sustainability`
- `/news`
- `/news/[slug]`
- `/contact`
- `/get-a-quote`
- `/corporate-supply`
- `/become-an-agent`

Business routes without approved content remain unavailable rather than displaying invented information.

## Project structure

```text
app/                 Next.js routes, layouts, actions, metadata
components/          Public UI and shared interaction components
lib/content/         Typed development fallback content
lib/queries/         Server-only PostgreSQL public read models
lib/leads/           Lead persistence
lib/services/        Email notification delivery
lib/validation/      Zod schemas
db/migrations/       Ordered immutable schema/content migrations
db/seeds/            Idempotent verified seed content
public/              Optimized public assets
scripts/             QA, database, SEO, and notification tools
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
