# Plan

1. Reuse the image asset that matches the three Figma exports. Retain authored desktop and mobile image support.
2. Use a 16:9 desktop and tablet frame and a 4:3 mobile frame. Allow longer authored copy to grow beyond the minimum height.
3. Match each frame's content gutters, bottom padding, type sizes, and overlay. Use the shared button and theme tokens.
4. Add independent Content width and Vertical padding controls for both layouts. Use the theme Page width for Fixed and Pilot's responsive padding presets. Keep the background and scrolling text anchored to the banner.
5. Seed all five direct content blocks in Bottom split. Route them to the
   existing layout slots without changing typography, media, or CTA behavior.
6. Read the persisted `useContentBlocks` flag, not the child count, so empty
   block trees do not fall back to legacy fields. Keep older banners editable.

## Verification

Check the Figma viewport sizes in Chromium, including the correct image, button position, and responsive overlay. Check merchant image overrides, Studio attributes, and the other Image Banner layout for regressions.

Check that the SDK Section Preview creates all five items in preset order.
Reopen edited data after changing layout and deleting blocks. Compare both
layouts at 1728, 834, and 430 px, including disabled Studio CTAs, storefront
spacing without a URL, and the Centered marquee.

## Deferred

Live Studio review follows local verification. The merchant continues to choose the button destination through the existing link setting.

## Files touched

- src/sections/image-banner/index.tsx
- src/sections/image-banner/schema.ts
- src/lib/weaverse/components.ts
- src/lib/weaverse/section-schemas.ts
- tests/image-banner.test.ts
- tests/fixtures/weaverse-server.mjs
