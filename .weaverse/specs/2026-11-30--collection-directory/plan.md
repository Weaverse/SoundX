# Plan

1. Extend the existing Shopify directory query and route with tile normalization, separate pending/empty/error UI, and a 12-item cursor page. Build CollectionTile and the centered responsive grid. Measure the real Shopify route before connecting Studio.
2. Register one `collection-directory` body section for `COLLECTION_LIST`. Pass route data through the typed client provider. Keep the SDK Preview selectable without adding synthetic catalog tiles or an unpublished storefront composition.
3. Verify first/second page and browser Back, responsive sizes, hover, keyboard focus, reduced motion, missing media and long titles. Check Studio availability and SDK Section Preview separately. Run formatting, lint, typecheck/GraphQL, tests, build and whitespace checks.
4. Replace the text link with the Collection Navigation arrow appearance. Keep the controls below the directory grid. Use Shopify forward and backward cursor queries, removing the opposite cursor from each generated link. Render and announce only the directions available.
5. For All Collections only, replace page-navigation links with local grid state and side buttons. Keep the first group server-rendered. Read uncached groups through a same-origin cursor endpoint, cache successful groups for the mounted grid, and keep the document URL, scroll position and surrounding layout stable. Refresh returns to the first group.
6. Slide only the grid panels in the paging direction after data arrives. Keep the arrow frame fixed and symmetric, including the shorter last group. Lock paging during the slide and bypass it for reduced motion.
7. Replace client pagination with one complete server-loaded list. Follow Shopify forward cursors in batches of 250, retaining the first occurrence of each collection ID and the returned order. Fail the whole read if any page fails or the cursor cannot advance. Remove the now-unused endpoint, controls, slide, cache, and translations while keeping the grid and Studio defaults.

## Deferred work

Collection detail routes and collection navigation are out of scope. Studio page content is not created or published by this implementation.

## Files touched

- `src/app/collections/` and `src/lib/storefront/shopify/collections.ts`
- CollectionTile and directory presentation/schema
- Weaverse page provider, client registry and shared server schema list
- Directory translations and focused verification coverage
- Former `src/app/api/collection-directory/route.ts` (removed)
