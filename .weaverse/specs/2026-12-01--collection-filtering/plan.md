# Collection Filtering Plan

## Implementation

1. Read products, facets and localization currency together in the existing collection query. Keep the initial response's facets when Availability false needs more product pages. Pass the same combined filters on each cursor read.
2. Parse the route query with Hydrogen and omit the filter variable when the selection is empty. Prepare names and values from Shopify's `FilterValue.input`, using IDs and labels for display. Gate controls on data Shopify supplies and that Hydrogen can round-trip.
3. Render the GET disclosure in the existing Toolbar. Use radio controls for Availability, checkboxes for multiselect values, and decimal number inputs for price. Generate removal and clear links from the URL selection, including when Shopify omits a selected value.
4. Retain the existing grid fallback for legacy compositions. Use the filtered empty message in both grids. Extend the Main Collection fixture through the real SDK renderer and collection reader.
5. Upgrade the authored Toolbar to a native modal on the right with scrollable filter cards, a close control and explicit Apply. Retain the native GET disclosure in server markup; the streamed route still needs JavaScript to reveal it. Keep committed chips available beside the Filter trigger. Discard unsubmitted drawer changes when it closes.
6. Submit hydrated filter actions through the App Router with a live pending announcement and scroll reset disabled. Use the same pathname, successful form fields and server-generated links as the native flow.
7. Read the highest price from the main facet when no price is selected. On the first page with an active price, request the facet again within the same GraphQL operation in a separate root alias using the remaining filters. Suppress the highest-price copy when the alias or its value is unavailable.

## Verification checklist

- Run the existing format, lint, typecheck and GraphQL validation, test and build checks. Append actual outcomes to the work log.
- Read a real collection with the current private storefront client. Check Shopify returns no GraphQL errors and reports the expected market currency and configured facet groups, counts and JSON inputs. Verify Color only where Shopify provides a supported input. Facet counts represent Shopify's matching semantics and can differ from the product-level count after the sold-out check.
- Apply Availability, a configured list option, and Price together. Verify decimal values and either empty price bound. Use a mixed-stock variant product and a fully sold-out product to verify cursor traversal and product-level exclusion in the out-of-stock result.
- Apply from a URL with repeated campaign parameters, Studio preview parameters and both cursors. Confirm Apply, each removal link and Clear all preserve repeated context and remove both cursors. Verify reload and Back and Forward, including with JavaScript disabled.
- Verify a zero-match combination and a selected facet missing from Shopify's response. Check removal remains available in an authored Toolbar and the filtered empty state renders. Verify the legacy fallback and a composition without Toolbar. Confirm `/products` still presents a disabled Filter.
- At 1728, 834 and 430 px, check the same right-hand drawer, independent scrolling, no background scroll and keyboard access. Check initial focus, Tab containment, Escape, backdrop and Close, focus restoration, and draft discard. Exercise Apply, removal and Clear all on a slow response with partial prerendering to verify that the pending announcement appears, the grid updates and the prior scroll position is retained.
- Check keyboard focus, labels, control access at mobile and desktop widths, and Studio selection, outline and editing for the existing authored blocks.

## Deferred work

Sorting, shopper pagination, search, locale switching and other discovery work are separate Issue #4 slices. Facet inputs the installed Hydrogen URL parser cannot round-trip, such as category, are skipped. Facets and counts come from the current Shopify response, so an empty response can leave only the active chips and Clear all.

## Files touched

- `src/app/collections/[handle]/page.tsx`
- `src/lib/storefront/collection-filters.ts`
- `src/lib/storefront/shopify/collection-query.ts`
- `src/lib/storefront/shopify/collections.ts`
- `src/lib/i18n/static-content.ts`
- `src/sections/main-collection/data-context.ts`
- `src/sections/main-collection/filters.tsx`
- `src/sections/main-collection/main-collection.css`
- `src/sections/main-collection/product-grid.tsx`
- `src/sections/main-collection/toolbar.tsx`
- `tests/fixtures/main-collection.mjs`
- `tests/fixtures/collection-hero.mjs`
- `tests/fixtures/collection-navigation.mjs`
- `.weaverse/specs/2026-12-01--collection-filtering/`

## 2026-12-02 scope update

Use Shopify collection configuration to gate SoundX technical filtering before sending filters to Shopify. Retain Shopify facet inputs, labels and counts, the native GET flow and product-level Availability handling. Apply Claude's reviewed spacing and disclosure behavior to the existing drawer. The [technical definitions and merchant handoff](technical-facets.md) records the fixture mappings, data requirements and OMP verification. This update also touches the shared icon to reuse the existing close path.
