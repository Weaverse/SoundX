# Implementation plan

1. Read the repository and framework guidance, Pilot Promotion Grid, Forward Editorial Overlay Hero, and SoundX section and component conventions.
2. Define the flat parent and tile presets and register them in both SDK registries through the shared schema list.
3. Render SDK children in saved order and keep editable root and tile DOM elements. Use CSS for the responsive layout, the hover and focus reveal, and reduced motion.
4. Update the title of the existing Story schema and add focused SDK Preview and render coverage.

## Verification

- Focused SDK tests cover the four presets, editor identities, saved order, removed and cleared content, and CTA behavior.
- Browser QA should cover columns at 768px, collapsed and expanded behavior at 1024px, desktop touch, long text, focus transitions, reduced motion, and preview first paint.
- Studio QA should cover both Add section entries, root and tile outlines, field changes, adding, dragging, deletion, and empty states.

## Deferred work

Browser and Studio acceptance and repository-wide script checks are handled by the parent. The implementation does not require changes to the saved Home page or a publish.

## Files touched

- `src/sections/promotions-tiles/`
- `src/lib/weaverse/components.ts`
- `src/lib/weaverse/section-schemas.ts`
- `src/sections/image-with-text/schema.ts`
- `tests/fixtures/weaverse-server.mjs`
- `tests/promotions-tiles.test.ts`
- `.weaverse/specs/2026-11-29--promotions/`
