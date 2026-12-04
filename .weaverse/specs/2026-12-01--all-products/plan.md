# Implementation

1. Move the existing product card fragments to a shared query module.
2. Place the collection products query and the top-level catalog query in one module, following Forward.
3. Add a server-only catalog reader using the existing client. Keep empty Shopify results distinct from query failures.
4. Load the default Shopify catalog page and the `ALL_PRODUCTS` composition concurrently after `connection()` under Suspense at `/products`. Preserve the route query for Studio and use the Shopify `hasNextPage` flag.
5. Reuse Main Collection and its children, the existing page data context, and the collection listing URL normalization. Supply catalog-specific default messages and preserve merchant empty copy.
6. Return `notFound()` for a missing project or shopper composition. Allow the SDK's design-mode fallback and Section Preview. Render the authored section tree as supplied.
7. Enable the existing Collection Hero and Collection Navigation in the All Products body. Keep the existing shared registry and preserve the saved IDs, settings, and order.
8. Add two Hero settings for catalog copy. Select that copy using the typed catalog scope passed through the renderer. Use Inspector help text because the installed SDK exposes no documented page-type argument for input conditions.
9. Share the server-side Navigation directory loading rule across the two routes. Reuse the directory provider and its error status.

## Verification

The earlier catalog-reader verification appears in the work log. The extended Main Collection fixture exercises the actual SDK renderer with mocked Shopify and Weaverse responses. It covers the top-level query, page size, serialized route identity, repeated query parameters, authored settings and IDs, catalog states, deleted blocks, SDK fallback and Section Preview. OMP will run final checks and browser QA. If the template lacks a configured section, use SDK Section Preview or the fixture to validate rendering.

The expansion fixtures cover page eligibility, saved order and reorder, default and cleared Hero copy, Shopify copy on individual collections, Section Preview on `/` and `/products`, and Navigation links, active state, conditional directory reads, and failure isolation. OMP will run the fixtures and final repository checks, inspect the live All Products Add section menu without saving, and record browser results and measurements.

## Deferred work

Sort, filter, and pagination interactions are subsequent discovery work. Studio authoring and publishing are outside this implementation.

## Files touched

- `src/lib/storefront/shopify/queries.ts` contains the shared product card document.
- `src/lib/storefront/shopify/collection-query.ts` contains the collection and all-products documents.
- `src/lib/storefront/shopify/collections.ts` imports the moved documents.
- `src/lib/storefront/shopify/products.ts` exposes the catalog reader alongside Comparison.
- `src/app/products/page.tsx` loads and renders the catalog composition.
- `src/app/products/products-loading.tsx` renders the translated Suspense status.
- `src/app/collections/[handle]/page.tsx` and `src/lib/storefront/shopify/product-card.ts` share listing URL normalization.
- `src/lib/i18n/static-content.ts` supplies the catalog copy.
- `src/lib/weaverse/server.ts` accepts the SDK's design fallback for All Products.
- `src/sections/main-collection/{data-context,product-grid,schema}.*` carry catalog copy scope and enable the shared section on All Products.
- `tests/main-collection.test.ts` and `tests/fixtures/main-collection.mjs` cover both route entry points.
- `src/sections/collection-hero/{index.tsx,schema.ts}` adds catalog copy and reuses the existing Hero presentation.
- `src/sections/collection-navigation/schema.ts` enables the existing Navigation section on All Products.
- `src/lib/weaverse/server.ts` shares Navigation directory loading across the two routes.
- `tests/fixtures/collection-hero.mjs` checks that catalog settings respect the Shopify copy and original preview.
