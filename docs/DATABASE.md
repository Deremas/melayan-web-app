# Database

PostgreSQL is accessed directly through `pg`; no ORM is used. Queries are parameterized and public submissions are validated with Zod on the server.

## Commands

- `npm run db:migrate`: apply pending ordered migrations
- `npm run db:seed`: apply idempotent verified seed files
- `npm run db:check`: verify required schema and seed contracts

Migrations are immutable once applied. Corrective changes use a new ordered migration. Seeds use stable identifiers and conflict handling so they can run repeatedly.

The active public groups are organization, content, catalogue, editorial configuration, and engagement. Historical identity/governance tables created by earlier migrations are not used by the application and no Admin runtime is shipped.

Public forms write a generic lead, the corresponding contact/quote/agent detail, and one EMAIL delivery record in a transaction. Submission keys prevent duplicate creation. Delivery failure never discards the stored enquiry.

The website database remains separate from Nova ERP. Any future integration must use an authenticated API.
