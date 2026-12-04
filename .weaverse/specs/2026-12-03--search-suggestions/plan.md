# Implementation and verification

## Implemented

1. Added a theme-owned dialog with an independently scrolling results region and a footer in normal grid flow. It uses the shared Input, Button and Icon, reads Popular keywords from the Search theme setting, and translates fixed copy through Weaverse.
2. Registered Hydrogen's predictive GET handler under the single `/api/predictive-search` proxy matcher. It uses the existing private server reader and shared route templates. An additive product fragment supplies the featured image and canonical Online Store URL.
3. Added `/search` with a native GET form. The request-time search sits behind Suspense and uses one contextual Storefront operation. Shopify's `search` union excludes collections, so the operation reads collection matches through Shopify's predictive field alongside full product search.
4. Applied the same collection and product destination rules to both surfaces, preserving Shopify tracking. Only Shopify's canonical product field supplies product destinations. Shopify Page suggestions are omitted while SoundX has no Page route.

## Verify with OMP

Run the full repository checks. Capture desktop, tablet, and mobile screenshots. Exercise keyboard focus, reduced motion, backdrop pointer dismissal, independent scrolling, history and reload, live Shopify suggestions, the Studio keyword setting, and GET submission and result visibility with JavaScript disabled.

## Deferred and integration notes

- Full Search Results design, filters, sorting, pagination, local PDPs and Pages are outside this slice.
- The final Issue #4 integration registers predictive search in the shared proxy from PR #35. The broad matcher continues to serve Shopify-managed routes, including GET and HEAD for the UCP profile.
- Hydrogen 2026.10.2 exports `createShopifyRouteTemplates`, which this patch uses to define the shared manifest.
- The drawer and results use only Shopify's own canonical URL field and perform no reachability probe. Prior review found 14 sampled Shopify products without an Online Store URL. A guessed shop URL led to the password gate.
- The current US/EN context has no locale path prefix. Prior live review recorded 1/5/1/0 query/product/collection/page results for `head` and 5/5/3/0 for `sound`.

## Files touched

- `src/proxy.ts`
- `src/app/layout.tsx`, `src/app/search/{page,copy}.tsx`
- `src/components/header/{index,connected,search-drawer,search-product}.tsx`, `src/components/header/search-drawer.css`
- `src/lib/i18n/static-content.ts`
- `src/lib/storefront/search.ts`, `src/lib/storefront/shopify/{predictive-search,route-templates,search}.ts`
- `src/lib/weaverse/theme-schema.ts`, `src/lib/weaverse/settings/search.ts`
- `tests/search-suggestions.test.ts`, `tests/fixtures/search-suggestions.mjs`
- `.weaverse/specs/2026-12-03--search-suggestions/{README,plan,work-logs}.md`
