# Plan

1. Create the reviewed schema with three layouts and explicit defaults for every setting.
2. Register the schema on the server and client. Render a selectable placeholder in Studio design mode.
3. Verify the registry, schema defaults, and visibility of image settings.
4. Implement the full-width banner, split image, and image-free bar with layout-specific timer formatting.
5. Resolve the campaign deadline from the Studio datepicker value, time and time zone, then update a shared clock and apply the chosen expiration behavior.
6. Check responsive geometry and countdown behavior, including daylight-saving transitions.
7. Update geometry, typography, and fallback images for all nine reviewed frames while keeping Content width and Vertical padding independent of the media crop and inner spacing.
8. Add the flat preset, layout-aware copy colors, and Heading level. Keep the saved legacy fields and the Schedule as the sole source of time and expiration.
9. Check SDK preview and Studio Add section separately, including removal of Timer and draft reload.

## Deferred

The button URL remains merchant-authored. The sample timer is used in Studio and Section Preview only. Nothing is published as part of this change.

## Files touched

- src/sections/countdown/
- public/sections/countdown/
- src/lib/i18n/static-content.ts
- src/lib/weaverse/components.ts
- src/lib/weaverse/section-schemas.ts
- tests/fixtures/weaverse-server.mjs
- tests/countdown.test.ts
