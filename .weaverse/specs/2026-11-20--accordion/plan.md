# Plan

1. Register the Accordion parent and row schemas with defaults and the four-row preset.
2. Render the image beside the rows on desktop and above them on mobile. Carry the Studio identity attributes on the parent and each row.
3. Use one active row per section. Support pointer and keyboard activation, and animate expansion and collapse with reduced-motion support.
4. Apply the footer's sliding-arrow motion to the exported Figma chevron and use the shared outlined button with an editable link.

## Verification

Verify both registry entries, default expansion, authored links, responsive placement, and collapsed-panel focus behavior.

## Deferred

Both Figma frames expose only the first row's description, so the remaining rows have editable starter copy. The button defaults to /collections. The collection index route belongs to storefront routing work.

## Files touched

- src/sections/accordion/
- public/sections/accordion/
- src/lib/weaverse/components.ts
- src/lib/weaverse/section-schemas.ts
- tests/accordion.test.ts
- tests/fixtures/weaverse-server.mjs
