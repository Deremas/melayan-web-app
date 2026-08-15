# NOVA / MELAYAN WEBSITE — CODEX PROJECT RULES

## Project

Build a premium umbrella corporate website for several related businesses.

This is NOT only a Nova Water website. Visitors must be able to select the business they are interested in.

## Required Stack

- Next.js App Router
- TypeScript
- NO `src` directory
- Server Components / SSR by default
- Tailwind CSS
- shadcn/ui
- lucide-react
- Zod
- React Hook Form where useful
- Email delivery (Resend) for public form submissions

Do not introduce an ORM or database unless explicitly requested.

## Folder Rule

Never create a `/src` directory. Use `app/`, `components/`, `lib/`, `types/`, and `public/`.

## Rendering

Use Server Components by default. Primary public content must be server-rendered. Use Client Components only for genuine browser interaction. Do not fetch basic page content through `useEffect`.

## Content

Public page copy and catalogues live in typed modules under `lib/content/`. Keep unpublished business profiles and unverified claims out of the public site.

## UI

Always use the installed `design-engineer` skill for major UI work.

Design direction: premium corporate, manufacturing, editorial, modern, trustworthy, visual, responsive, photography-led, sophisticated but not flashy.

Avoid generic SaaS UI, excessive cards or rounded corners, excessive gradients, pervasive glassmorphism, random animations, unusably large decorative headings, repetitive layouts, and template-looking corporate design.

## Mobile

Mobile is first-class. Test at 320px, 375px, 390px, 430px, 768px, 1024px, and 1440px. Prevent horizontal overflow and make navigation, forms, galleries, CTAs, menus, and images touch-friendly.

## Content Integrity

Never invent licenses, certifications, phone numbers, company history, production processes, product specifications, addresses, production claims, or water-quality claims. Keep unknown information unpublished and configurable.

The official documents currently use `MELAYAN MANUFACTURING PLC`. Company display and legal names must remain editable in `lib/content`.

Do not publish the claims “First to introduce 5L, 7L and 10L packaging sizes to Ethiopia” or “Largest manufacturer of jar water in Ethiopia” as verified. Store them only as draft claims requiring approval.

## Website / ERP Boundary

The public website must not access the Nova ERP database directly. Future integration must use authenticated APIs.

## Code Quality

- Strict TypeScript
- Zod server validation
- Reusable components; no giant page components or duplicated business templates
- Accessibility and semantic HTML
- Loading, error, and empty states
- Responsive images and proper metadata
- Idempotent public submissions via Resend idempotency keys

## Definition of Done

Before public UI completion, run lint, TypeScript checks, and a production build; inspect mobile, tablet, and desktop; check keyboard navigation, focus states, image crops, overflow, loading/error states, and reduced-motion behavior.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
