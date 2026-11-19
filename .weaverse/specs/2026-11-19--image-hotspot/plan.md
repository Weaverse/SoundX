# Plan

1. Review both desktop/mobile Figma scenarios — done.
2. Draft parent layout/image/product-badge settings and child product/position settings — implemented.
3. Confirm quick-add/popup interaction with designer — pending.
4. Resolve selected Shopify products using server loaders — implemented.
5. Implement and register both responsive layouts — implemented for user testing.
6. Verify Studio selection/outline/editing and final interaction details — pending.

## Files touched

- src/sections/image-hotspot/{schema.ts,index.tsx,image-hotspot-item.tsx,context.ts,product.tsx,loader.ts,image-hotspot.css}
- public/icons/hotspot-bag.svg
- src/lib/storefront/shopify/{collections.ts,product-card.ts}
- src/lib/storefront/image.ts
- src/sections/collection/loader.ts
- src/lib/i18n/static-content.ts
- src/lib/weaverse/{components.ts,section-schemas.ts,server-components.ts}
- tests/{image-hotspot.test.ts,fixtures/weaverse-server.mjs}
- This spec folder.

## Current interaction scope

Scenario 1 renders image and selectable hotspot buttons; there is no add-to-cart or speculative popup. Scenario 2 selects the product card through hotspots, pagination or a horizontal card swipe. The first valid visible hotspot is active initially, and hidden/missing products are omitted from pagination. Swatches change the displayed variant image/price/inventory using the shared ProductCard. Switching products uses a short fade/vertical settle and respects reduced-motion preferences.

Separate percentage coordinates refer to the displayed desktop/mobile image viewport. Controls are clamped so edge positions remain usable. Each child retains its Studio identity on the actual button; runtime settings/loaderData do not leak to DOM. Image-only and split layouts use merchant-provided media with mobile fallback.

## Data boundaries

The child loader queries the selected product handle server-side and returns formatted card props. Collection and hotspot queries share the same product/variant GraphQL fragment. The existing Collection normalization functions were moved unchanged into a server-only product-card formatter and reused by both loaders. Rating is read from Shopify review metafields or Judge.me; this section does not create demo ratings. Product title/image URLs fall back to /products/{handle}; destination route implementation remains outside this section's scope. No cart mutation is wired.

## Verification

Formatting, lint, typecheck/GraphQL, all 61 tests and production build passed. Coverage includes Studio attributes, coordinate bounds, empty products, mobile image sources, shared ProductCard output and real SDK server rendering of per-item loaderData. A read-only live query for sonic-pulse-mini returned title, price and both image-backed Finish values successfully. Figma handbag icon was downloaded as a non-empty local 16px SVG and referenced at its native dimensions.

Responsive screenshots and Studio editing/selection are pending user review. Swipe behavior and visual animation have not been browser-verified. No commit or external Studio/store content writes were performed.
