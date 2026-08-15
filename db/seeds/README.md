# Database seeds

Ordered SQL seed files are executed transactionally by `npm run db:seed`.

Every seed must be safe to run repeatedly. Use stable identifiers and `ON CONFLICT` clauses, and never seed invented public claims or uncertain document values. Seeded records default to draft unless their source and publication wording are explicitly established.

`0005_business_area_pages.sql` publishes only Agro Processing. Other Phase 7 sector pages remain draft until their outstanding content checklist is resolved.
