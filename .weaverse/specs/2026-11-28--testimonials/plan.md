# Plan

1. Register one Testimonials section and two namespaced child types. Generate one flat preset with the Heading and three independent items.
2. Keep design fixtures separate from authored data. Normalize valid testimonials before rendering, and never use sample quotes, people, images or ratings on the storefront.
3. Build both layouts with existing Heading level, Button, layout, and color tokens. Reuse exact image sources; reproduce the two side-image Figma crops without duplicating their source files.
4. Keep active state tied to saved IDs. Use finite previous/next and swipe, no autoplay, and honor reduced motion. Keep hidden and deleted items out of the track.
5. Verify the six frame dimensions in Chromium, along with long quotes, keyboard, touch, theme, and empty states. Validate SDK Preview and Studio Add section separately. Verify draft persistence using only a temporary section and restore the draft afterward.
6. Run format, lint, typecheck and GraphQL, tests, production build, and whitespace checks. Record results in `work-logs.md` and stop at the diff.

## Deferred

Shopify reviews, database storage, and all external providers. Figma does not specify animation duration or prototype reactions; any implementation duration is a design decision to record, not a Figma measurement.

## Files touched

- `src/sections/testimonials/`
- `src/lib/weaverse/components.ts`
- `src/lib/weaverse/section-schemas.ts`
- `src/lib/i18n/static-content.ts` (Testimonials labels only)
- `public/sections/testimonials/`
- `tests/testimonials.test.ts`
- `.weaverse/specs/2026-11-28--testimonials/`
- `tests/fixtures/weaverse-server.mjs`
