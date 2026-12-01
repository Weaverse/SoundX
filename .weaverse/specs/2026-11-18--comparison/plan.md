# Plan

1. Schemas reviewed and implemented for the parent, product, and specification row blocks.
2. Server loaders resolve selected products, collection links, the four info metafields, prices, and Color/Finish options.
3. Both layouts implemented and registered in the client registry. The common schema list now includes all three comparison types, replacing their temporary server-only registration.
4. Automated validation completed; both layouts reviewed by the user. Final native Chrome Studio checks cover desktop/mobile rendering and color-preview selection.

## Files touched

- src/sections/comparison/{schema.ts,loader.ts,index.tsx,comparison-product.tsx,comparison-row.tsx,context.ts,comparison.css}
- src/lib/storefront/shopify/products.ts
- src/lib/weaverse/{components.ts,section-schemas.ts,server-components.ts}
- tests/fixtures/weaverse-server.mjs
- tests/comparison.test.ts
- This spec folder.

## Pending verification and limitations

- Tablet-specific browser validation and exhaustive Studio reorder/edit workflows remain unverified. Desktop/mobile layouts were reviewed by the user and checked in native Chrome.
- Preserve Studio identity attributes; automated coverage checks row/product identity and registry consistency.
- Missing specifications render an em dash. Native swatch colors are used when available; Finish options otherwise show variant thumbnails.
- Product titles and collection actions use Shopify onlineStoreUrl with standard /products/{handle} and /collections/{handle} fallbacks. Destination pages are outside this section’s scope and are not implemented in the current app.
- User authorized a Comparison-only commit after checks. Unrelated work must remain unstaged.
- Shopify sonic-arc-one assigns the same Porcelain image to Porcelain and Stone; the theme displays the supplied data.
