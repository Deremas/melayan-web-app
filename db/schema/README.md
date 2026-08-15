# Schema map

The authoritative schema is the ordered SQL in `db/migrations`:

- `0000_extensions.sql`: PostgreSQL extensions
- `0001_identity_and_organization.sql`: admin identity, sessions, companies, and business units
- `0002_content_and_media.sql`: media, pages, homepage content, legal records, quality, process, and galleries
- `0003_catalog_and_editorial.sql`: product catalog, coverage, testimonials, news, navigation, social links, and settings
- `0004_engagement_and_audit.sql`: leads, specialized submissions, retryable notifications, and audit history

No generated ORM schema is used. Application queries must be parameterized through `pg`.
