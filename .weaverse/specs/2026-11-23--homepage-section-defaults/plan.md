# Implementation plan

1. Fetch and merge main into the homepage branch, retaining the uncommitted work.
2. Audit the shared section registry and fill each missing explicit default.
3. Use original Figma media for section presets and layout fallbacks.
4. Render unlinked CTA previews in Studio through the existing Button primitive.
5. Verify registered defaults, preset assets, authored overrides, and that
   Studio sample catalog content stays out of storefront rendering.

## Files touched

- `src/sections/` schemas and section preview renderers
- `src/sections/section-action.tsx`
- `public/sections/` Figma assets
- `tests/weaverse-registry.test.ts`

## Review

Live Studio editing and publishing remain for merchant review. Video previews
use Figma posters until the merchant selects a video.
