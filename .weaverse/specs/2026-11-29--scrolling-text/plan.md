# Implementation and verification

1. Register the section, Phrase, and Icon item via the Next SDK render registry and shared schema list. Keep the preset children flat so SDK Section Preview applies direct overrides.
2. Copy the seven exact exports. Render M1 photos and crop settings independently, M2 as a text band, and M3 as a row of labeled icon chips.
3. Render the authored SDK blocks once. Repeat phrase visuals only as needed to fill the marquee; move them only on eligible desktop storefronts. Keep repeats inert and out of the accessibility tree. Allow native scrolling on pause and in static layouts.
4. Cover flat overrides, filtered order, rendered identity, cleared values, and deleted children through the SDK preview renderer.

## Verification

Use the native SDK endpoint `/?isPreviewMode=true&sectionType=scrolling-text` for the flat preset. Verify M1/M2 at 1728, 834, and 430 px and M3 at 1728, 834, 375, and 430 px. In Studio, select and edit real blocks, switch layouts, reorder and delete items, save and reopen a temporary draft, then restore the draft. Confirm storefront cycle speed with short and long phrases, pause with hover/focus, explicit Pause/Play, keyboard and touch panning, resize, reduced motion, cleared content, and image crop.

## Deferred work

Designer review of the approved M3 color pair (2.11:1 contrast) is separate from rollout. This change keeps the supplied colors and does not publish.

## Files touched

- `src/sections/scrolling-text/` and `public/sections/scrolling-text/`
- `src/lib/weaverse/components.ts` and `src/lib/weaverse/section-schemas.ts`
- `src/lib/i18n/static-content.ts`
- `tests/scrolling-text.test.ts` and `tests/fixtures/weaverse-server.mjs`
- This spec directory
