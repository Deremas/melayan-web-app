# Content model

The website represents one umbrella across Water & Beverages, Agro Processing, Packaging, Real Estate, Transportation & Distribution, and a configurable Recycling / Resource Recovery capability.

Official legal names remain distinct and CMS-editable:

- MELAYAN MANUFACTURING PLC
- MELEX PLC
- BONANZA CONSTRUCTION, INDUSTRY & TRANSPORT PLC

Content is published only when supplied or verified. Unknown history, processes, product specifications, quality claims, contact details, and legal relationships remain unpublished. Comparative Nova claims remain drafts pending approval.

Phase 4 homepage content is loaded on the server through `lib/queries/homepage.ts`. PostgreSQL results are transformed into the approved homepage view model and validated with Zod before rendering. The query reads the published hero, featured businesses, management-supplied statistics, featured products, public legal records, and public site settings.

`lib/content/homepage.ts` now defines the shared view-model types and retains a development-only fallback for workstations without PostgreSQL. Production never silently uses this fallback and requires `DATABASE_URL`.

The recycling / resource recovery relationship and publication status remain explicitly pending. Generated homepage images are conceptual, stored as media records, and visibly marked for replacement.

Phase 5 publishes the supplied owner message, vision, mission, values, motto, known statistics, company relationships, and legal-document summaries on `/about`. Owner name, position, photo, detailed history, certifications, exact facility address, and operational processes remain unpublished. `/businesses` presents all configured areas while retaining the recycling publication warning.

Phase 6 represents Nova Water in 10L, 15L, and 20L formats. High-tech purification, packing at source, packaging manufacturing, no flavor/preservatives/additives, and fair pricing are labeled as management-supplied. Exact source, process sequence, specifications, and coverage remain unpublished. All Nova development imagery is conceptual and visibly labeled; comparative claims remain non-public `PENDING_APPROVAL` records.

Phase 7 publishes the Agro Processing profile with the supplied Melex PLC relationship and the currently represented Sunflower Oil, Soybean Oil, and Soybean Meal names. Pack sizes, specifications, process details, and final photography remain unpublished. Packaging, Real Estate, Transportation & Distribution, and Recycling profiles are implemented but held in draft because their required business information is still missing.

Phase 8 provides controlled CMS fields for the public content model. Editors can keep records in draft or review, publish approved content, archive reversible records, and see source/public-visibility fields where relevant. Missing information should remain blank or draft; the CMS does not change the project’s content-integrity policy.
