# Design system

The shared identity is premium, industrial, editorial, trustworthy, and photography-led. It must communicate one diversified corporate umbrella without making every business look like Nova Water.

Foundations:

- Neutral group palette with controlled business accents
- One display family and one body/interface family maximum
- Container width up to 1440px with 20px mobile, 32px tablet, and 48px desktop gutters
- Restrained corners, gradients, and motion
- Visible focus states and reduced-motion support

Semantic variables are defined in `app/globals.css`; feature components consume tokens instead of scattering hardcoded colors.

Review at 320, 375, 390, 430, 768, 1024, and 1440 pixels. Mobile composition is designed intentionally, including image focal positions and touch targets.

Phase 1 adds the responsive public header, keyboard-accessible business mega menu, mobile Sheet navigation, footer, breadcrumbs, CTA links, and responsive image primitive. The shell uses structural borders, minimal radius, restrained business accents, and short CSS transitions with reduced-motion fallbacks.

Phase 2 establishes the homepage as an editorial corporate narrative: a high-impact manufacturing hero, a publication-gated business explorer, umbrella introduction, qualified scale figures, connected product pathways, quality and Nova features, legal-document summaries, and a partnership call to action. Layouts favor strong rails, split compositions, and varied section pacing over repetitive card grids.

The current image set provides consistent editorial compositions while final company photography is collected. Replacement tracking stays in project documentation; public pages never expose production notes or asset-status labels. Until final photography is supplied, the public site uses no more than five essential photographic assets.

Phase 5 extends the approved language into interior public pages. About uses a restrained split hero, typographic owner message, paired vision/mission rails, numbered values, company architecture, known statistics, facility disclosure, legal records, and a partnership close. Businesses uses alternating large-format portfolio rows rather than repeated cards. Shared business hero, section, company-architecture, portfolio, and inquiry components establish the composition system for later business pages.

Phase 6 gives Nova a restrained water-blue editorial layer within the group system. Catalogue filters are touch-friendly and horizontally scrollable; product and quality layouts use squared rails, documentary-scale imagery, and publication-gated supporting records.

Phase 7 extends the editorial system through a shared sector template. Each published sector uses its semantic accent while retaining the same typography, spacing, border structure, products, and inquiry composition. Draft sectors are omitted from public navigation and portfolio surfaces.

The completion pass adds publication-aware navigation, clean empty/error/not-found states, responsive news layouts, and a mobile-safe legal-document viewer. Public legal cards identify commercial registrations, business licenses, investment licenses, and certifications as distinct record types.
