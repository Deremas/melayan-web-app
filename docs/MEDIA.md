# Media and public documents

Public assets live beneath `public/`. Components render images with `next/image`. There is no media database table; reference approved paths directly from `lib/content`.

Until final Melayan/Nova photography is supplied, use no more than five essential public photographs across the website. Prefer reuse with intentional crops over filler galleries. Optimize WebP/AVIF output and retain originals outside the application repository.

To add approved photography:

1. Place the optimized asset beneath `public/images/`.
2. Reference its public path from the relevant `lib/content` module.
3. Use truthful alternative text and verify desktop and mobile crops before release.

To add a public license or registration:

1. Store the approved PDF beneath `public/documents/`.
2. Add the document entry to the relevant content module with the correct type.
3. Publish only after approval.

Never publish workstation paths, temporary share links, private documents, or inferred records.
