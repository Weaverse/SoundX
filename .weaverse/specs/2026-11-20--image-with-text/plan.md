# Plan

1. Register one section schema and renderer in the shared schema and client registries.
2. Use the Figma text and image in the preset. Both frames reference the same source image. Leave the optional mobile override empty so it inherits the main image, including after the merchant changes that image.
3. Apply a 16px corner radius by default per viewport. Let each switch disable its corresponding radius and expose a 0–40px adjustment when enabled.
4. Zoom the image only on hover-capable devices with reduced motion disabled.

## Verification

Check the registry, schema defaults, responsive image markup, desktop and mobile placement, and independent corner controls.

## Deferred

Figma specifies the button label without a destination. The preset uses /collections/new-arrivals, the path used by the theme preview. The merchant can edit the path. The collection route belongs to storefront routing work.

## Files touched

- src/sections/image-with-text/
- src/lib/weaverse/components.ts
- src/lib/weaverse/section-schemas.ts
- public/sections/image-with-text/speaker.png
- tests/image-with-text.test.ts
- tests/fixtures/weaverse-server.mjs
