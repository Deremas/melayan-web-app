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

Only foundation tokens and layout primitives exist in Phase 0. The installed `design-engineer` skill will guide the public shell in Phase 1 after Codex restarts.
