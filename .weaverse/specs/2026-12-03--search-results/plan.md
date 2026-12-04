# Implementation plan

1. Use the existing Shopify read client and card fragment for one product-search operation per page. Request 16 products, shopper-facing facets and currency on route reads, and page info and total in the same operation.
2. Validate URL sort values and filter identity through Hydrogen helpers. Accept Shopify's in-stock filter, use relevance and both price directions, and preserve query and approved attribution and preview parameters through browsing.
3. Render the approved responsive header and reuse Main Collection toolbar, grid, and pagination. Retain server-rendered GET controls, a pending state that keeps the current grid visible, and retryable Load More.
4. Add the Search Results H1 alignment setting and render a merchant-authored CUSTOM composition at /search. Scope Highlight Benefit styling to the Search composition.
5. For the Issue #4 follow-up, load that same composition after the request boundary for both URL states. Keep the SDK fallback root available in Design Mode and preserve Studio query parameters across search and browse controls.
6. Seed Search Studio settings through the existing root loader using request context from the Search proxy. Let the SDK renderer attach Studio to the shared root store.
7. Keep the Studio runtime identity stable across browse navigation, including on an empty project page. Do not change merchant-authored page or item IDs.

## Verification

- The focused fixtures exercise the real Hydrogen client against fixture responses. They cover native HTML, no blank reads, one operation per result page, sort enum and stock behavior, filter input and link identity, count caps, direct pagination reloads, append error response, safe product links, and heading alignment.
- OMP will run the full repository checks and verify keyboard focus, reduced motion, append/back/forward behavior, native HTML in the running app, Studio editing and selection if an authored page exists, and live Shopify geometry at 1728, 834, and 430 CSS pixels.
- The follow-up fixtures cover blank and populated placement, authored order and visibility, SDK fallback identification, and shared-store notifications. The real Studio picker was viewed on both states. Local Chromium plus the SDK runtime verified add, select, reorder, hide, delete, and live settings without saving.

## Deferred work and limits

- Search uses SoundX's existing US/English storefront context. There is no market switcher in the current route wiring. The history snapshot scope includes the configured storefront locale.
- Native Load More opens the cursor's page. The accumulated grid is restored from history within the hydrated document, and a direct reload renders the Shopify cursor page.
- Product links depend on a vetted Shopify Online Store URL. Shared card actions depend on their existing theme support.
- The optional composition depends on merchant-authored content. Live composition, project settings, and Shopify configuration were outside the implementation scope.

## Files touched

- `src/app/search/page.tsx`, `results.tsx`, and `search-results.css` implement the route, header, and scoped styling.
- `src/lib/storefront/shopify/search.ts`, `src/lib/storefront/search-browse-url.ts`, and `src/app/api/main-collection/[...listing]/route.ts` handle the Shopify query and browse URLs.
- `src/sections/main-collection/{data-context,filters,pagination,product-grid,sort-menu,toolbar}` share browse behavior with Search.
- `src/lib/i18n/static-content.ts`, `src/lib/weaverse/settings/search.ts`, and `src/lib/weaverse/theme-schema.ts` add the shopper copy and setting.
- `tests/search-results.test.ts` and `tests/fixtures/search-results.mjs` cover the populated results. `tests/fixtures/search-suggestions.mjs` retains the predictive and blank-route assertions. Its superseded populated-page assertions moved to the Search Results fixture.
- The follow-up also updates `src/app/search/copy.tsx`, `src/app/layout.tsx`, `src/proxy.ts`, `src/lib/weaverse/server.ts`, and the Header search controls in `src/components/header/{index,search-drawer}.tsx`.
