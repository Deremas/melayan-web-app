# Media and public documents

Asset metadata is stored in PostgreSQL while files live beneath `public/` or in approved durable object storage. Public components render images with `next/image`.

Until final Melayan/Nova photography is supplied, use no more than five essential public photographs across the website. Prefer reuse with intentional crops over filler galleries. Optimize WebP/AVIF output and retain originals outside the application repository.

The current public experience uses four reusable photographs. License scans are treated as legal records and do not expand the decorative photography set.

To add approved photography:

1. Place the optimized asset beneath `public/images/` or approved object storage.
2. Add or update its media row through a reviewed seed/migration.
3. Store its public path, MIME type, dimensions, truthful alternative text, and focal position.
4. Relate it to the appropriate hero, business, product, gallery, news, or SEO record.
5. Verify desktop and mobile crops before release.

To add a public license or registration:

1. Store the approved PDF beneath `public/documents/` or durable object storage.
2. Add the media and legal-document records through a reviewed seed/migration.
3. Use the correct type: Commercial Registration, Business License, Investment License, Certification, or Standard.
4. Set both public visibility and published status only after approval.

Never publish workstation paths, temporary share links, private documents, or inferred records.
