# Implementation plan

1. Register `product-slider` and its namespaced children. Put the nested copy preset on Banner's schema so SDK Section Preview and Add section both materialize it. Keep instances keyed by Studio IDs.
2. Query one product per Product block on the server using the shared card fragment. Filter invalid products before rendering shopper slides. Only use the sample for a blank Product in Studio.
3. Reuse ProductCard, ProductRating, and Badge. Optional props preserve other sections' title, rating, and availability styles. Use the shared heading-level helper for the Banner and product titles.
4. Place one card per slide; follow the Image Hotspot gesture and animation behavior without changing that section. Keep the three design widths and use native pagination buttons, bounded swipe, and a reduced-motion rule.
5. Exercise SDK preset and storefront rendering, then verify the live Studio draft and clean up the temporary section without publishing.

## Verification

Test SDK Section Preview and storefront rendering. In Studio, check the preset, pick two products, reorder, save and reopen the draft, then restore the draft. At 1728, 834, and 430px, check geometry, controls, and variant updates. Run formatting, lint, typecheck, tests, build, and diff whitespace validation.

## Deferred

Product detail routes are outside this section's scope. Use the existing `/products/{handle}` convention when Shopify does not supply an online-store URL.

## Files touched

- `src/sections/product-slider/` — schema, Banner and Product blocks, loader, section renderer, and styles
- `src/components/ui/product-card.tsx` — optional shared card props
- `src/lib/storefront/shopify/collections.ts` — product card query
- `src/lib/i18n/static-content.ts` — theme-owned slider copy
- `src/lib/weaverse/{components,section-schemas,server-components}.ts` — registration
- `tests/product-slider.test.ts` and `tests/fixtures/weaverse-server.mjs` — SDK and renderer regression coverage
