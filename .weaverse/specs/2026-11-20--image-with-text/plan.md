# Plan

1. Keep the primary story in the section settings and register up to two optional Desktop story blocks. Populate the preset from the Figma frames and expose Heading on each story.
2. Use native desktop scrolling with sticky images. Display the primary story as two columns at tablet widths and place its image above the copy on mobile.
3. Keep the optional mobile image override and independent corner controls. Use the wide-screen image and radius on tablet and the square-corner mobile preset from Figma.
4. Retain the existing image zoom and use the shared button.

## Verification

Check the registries, independent heading edits, responsive images and corners, and all three layouts. Scroll through all desktop stories and verify that each uses its matching image.

## Deferred

Figma specifies the button label without a destination. The preset uses /collections/new-arrivals, the path used by the theme preview. The merchant can edit the path. The collection route belongs to storefront routing work.

## Files touched

- src/sections/image-with-text/
- src/lib/weaverse/components.ts
- src/lib/weaverse/section-schemas.ts
- public/sections/image-with-text/speaker.png
- public/sections/image-with-text/terrace-speaker.png
- public/sections/image-with-text/headphones-closeup.png
- tests/image-with-text.test.ts
- tests/fixtures/weaverse-server.mjs
