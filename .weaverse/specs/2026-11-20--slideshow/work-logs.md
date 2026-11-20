# Work logs

## 2026-11-20

Created the parent and slide schemas for review. Rendering, registration and interaction remain pending. Studio provides all slide content.

Biome and project typecheck, including GraphQL validation, passed.

Implemented both responsive layouts and registered the section and slide renderers. The slideshow observes authored children and preserves Studio identity. Valid slides get dot controls when more than one is present. The original dot assets render at 32px inside 48px targets. Ring opacity transitions in 300ms and background slides crossfade in 500ms on desktop and 350ms on mobile. Reduced motion disables the transitions. Authored images come from Studio.

Lint, typecheck/GraphQL, 68 tests and git diff --check passed. The slideshow regression test exercises the actual Weaverse renderer. Live Studio editing, appearance, and transitions remain to be checked in a browser. No commit.

Populated the three slide presets with Figma copy. Added a 300ms ease-out color transition for both CTA variants and ring scale/fade on desktop hover for both layouts. Format, lint, typecheck, all 68 tests, production build, and diff checks passed before the scoped commit.
