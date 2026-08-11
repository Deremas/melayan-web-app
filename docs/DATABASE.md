# Database

PostgreSQL is accessed directly with `pg`; no ORM is used. All public input must use parameterized queries and server-side Zod validation.

Ordered `.sql` files live in `db/migrations`. Run them with `npm run db:migrate`. The runner records applied filenames in `schema_migrations` and applies each pending file transactionally. `0000_extensions.sql` enables `pgcrypto` for database-generated UUIDs.

Environment variables:

- `DATABASE_URL`: website PostgreSQL connection string; required for database operations
- `DATABASE_SSL`: `true` for providers requiring TLS, otherwise `false`
- `NEXT_PUBLIC_SITE_URL`: canonical public origin

The complete domain schema and verified seed data are Phase 3 work.
