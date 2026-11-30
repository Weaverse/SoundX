# Plan

1. Seed three direct Story blocks in the section preset, each with an Image,
   Subheading, Heading, Paragraph, and Button. Keep the original flat settings
   editable on legacy sections and Desktop stories.
2. Use native desktop scrolling with sticky images. Display the primary story as two columns at tablet widths and place its image above the copy on mobile.
3. Keep the optional mobile image override and independent corner controls. Use the wide-screen image and radius on tablet and the square-corner mobile preset from Figma.
4. Retain the existing image zoom and use the shared button.
5. Use a persisted tree flag to distinguish legacy data from a new empty
   tree. For synthetic Next SDK previews, apply each Story's preset values to
   the generated items because the SDK drops nested per-instance overrides.

## Verification

Check the registered Studio preset and the SDK preview payload against the same
three rows. Reopen reordered and edited Stories, deleted blocks, and a legacy
section with intentional blanks. Compare the first row and sticky desktop
scrolling at 1728, 834, and 430 px. In Studio, verify Add section, selection and
outlines, and persistence after editing, dragging, deleting, and reopening.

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
- src/lib/weaverse/server.ts
- tests/weaverse-server.test.ts
