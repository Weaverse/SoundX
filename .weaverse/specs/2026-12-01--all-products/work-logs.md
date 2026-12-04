# Work logs

## 2026-12-01

- Extracted the shared product card fragment and defined the collection and all-products documents in the same query module. Added `readAllProducts` to the existing product reader module and kept the Comparison query intact.
- A mocked reader probe verified both nested fragments in the operation, the default page size of 16, an explicit page size, pagination metadata, empty results, tolerated inventory field errors, and rejection of required-field errors.
- Lint, TypeScript, GraphQL validation and all 215 repository tests passed. A format check found a missing final newline in the initial `/products` route scaffold, which was corrected.
- Repository formatting and `git diff --check` passed after the correction.
- The route has no live catalog integration in this slice.

### Route implementation

- Connected `/products` to the Shopify catalog reader and the authored All Products composition. Reused Main Collection and its existing cards and controls.
- Read the installed SDK preview and fallback paths. The preview path builds the registered preset before fetching a project page. The shopper route rejects a missing composition and design mode can render the SDK fallback.
- Extended the existing Main Collection fixture to cover the catalog route using mocked responses and the SDK renderer. OMP will run the fixture, repository checks, and browser QA.

### Verification

- The live template returned HTTP 200 without a catalog grid because it does not contain Main Collection. The Shopify-backed SDK Section Preview returned 16 products, eight of them outside the Headphones collection, and a disabled Load More control. Clicking Load More did not navigate or request data. Quietform switched from Onyx to Pearl and changed the product image without navigating.
- The Shopify-backed `/products` and Headphones previews matched at the same settings: 1400/786/390 px usable grid and 4/3/2 columns at 1728/834/430 px. The live project uses a desktop frame capped at 1480 px. A separate authored fixture with the default 1400 px frame measured a 1320 px grid, rendered one Main Collection on bare `/products`, and badged only the two selected Shopify products.
- The route fixture exercised the SDK renderer, loading, empty state, merchant copy, query failure, missing composition, deleted blocks, and catalog paging metadata. The live Studio All Products Add section menu offered Main Collection. No live Inspector edit or draft write was attempted.
- `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (215 tests), and `git diff --check` passed. `bun run build` could not complete: Turbopack's CSS loader was denied permission to bind a port (`Operation not permitted`, OS error 1).

### All Products Hero and Navigation expansion

- Enabled the existing Collection Hero and Collection Navigation in the All Products body alongside Main Collection and the shared sections. The SDK renders the saved composition.
- Added catalog heading and description settings with Inspector help text. The renderer uses the existing typed catalog scope, including during Section Preview. Individual collection pages retain Shopify copy.
- Shared the conditional Navigation directory load across both routes. The existing directory provider handles ready and error states. Catalog links have no selection.
- Extended the actual SDK fixtures for eligibility, saved order and reorder, copy scope, default and cleared settings, preview, and directory reads and failures.
- OMP owns final repository checks and browser verification, including the Studio Add section menu without saving. This implementation pass did not run those checks or write to Studio.

### Composition verification

- In the real Studio All Products Add section menu, confirmed Collection Hero, Collection Navigation, Main Collection, and the shared Text block. No changes were saved.
- A browser fixture supplied the stored order Navigation → Text block → Hero → Main Collection. Bare `/products` rendered that order, the merchant Hero copy and image, 14 live Shopify collection links with none selected, and the first 16 live catalog products with the Toolbar still disabled.
- Clicking Headphones opened the live collection composition: the visible Hero used its Shopify title, the navigation marked Headphones active, and eight collection products rendered. SDK renderer regressions covered another authored order, cleared catalog copy, restricted sections, and directory failure.
- Formatting, lint, typecheck including GraphQL, all 215 tests, and `git diff --check` passed. The production build was blocked by Turbopack's CSS loader attempting to bind a port (`Operation not permitted`, OS error 1).

## 2026-12-03

- Wired the authored All Products Main Collection and its append endpoint to the same catalog reader. Availability, Price, Vendor, and Finish use Shopify search facets and native filter inputs. The existing drawer, chips, Clear all, and pager preserve sort and unrelated URL parameters while resetting both cursors on filter and sort changes.
- Kept the unfiltered root products connection and ID count. Filtered listings scan Shopify search membership to completion, deduplicate Product IDs, and apply product-level out-of-stock eligibility. The grid uses the validated numeric IDs in a flat OR query against root products, with Shopify's native default and four explicit sorts and 16-item slices.
- Successful membership and facet reads are cached per process for 30 seconds in two 128-entry caches, keyed by store, market, and normalized filters. Append skips facet and root count reads. The membership scan rejects totals at Shopify's 1,000 cap, incomplete or inconsistent pages, partial errors, and scans that exceed 40 pages or five seconds. Rejected membership displays an error. A successful zero match displays filtered-empty copy.
- The shared sort trigger shows the full active label in its accessible name and title, and truncates its visible text to fit. The drawer trigger stays mounted through normal listing updates so it can retain focus.
- The focused Main Collection fixture passed, including existing collection cases. Formatting, lint, typecheck including GraphQL, and `git diff --check` passed. OMP owns the full suite and browser verification in SDK Section Preview. The build, Shopify Admin, Studio edits, and publishing were outside this pass. The saved All Products composition still controls whether Main Collection appears.
- The final trigger wraps long active sort labels instead of truncating the price direction; the measured trigger remains 180 × 49 px at the standard breakpoints.
- The live Storefront API returned 32 root products and the same 32 GIDs through product-only wildcard search. Neither `all` nor `all-products` was published as a collection. Catalog Section Preview showed all four verified facets.
- Chromium with the live catalog verified `Availability = In stock` and `Vendor = SOUNDX` with price descending: 16/32 → 16/28 → 28/28. The sorted boundary was SOUNDX Field One → SOUNDX Trail One. Back/Forward restored 16/28 and 28/28; refreshing the cursor rendered 12/28. Removing one chip and Clear all reset paging and retained Sort.
- Touch Chromium at 430 px verified Finish Onyx with maximum price 250 (5/5), maximum price 1 (0/0), and the correct refresh and history results. Catalog Out of stock returned 4/4. Headphones kept its collection-specific Battery life facet and returned 1/1, SOUNDX Voyage 45, under Out of stock with descending price.
- Bare `/products` returned HTTP 200 with no Collection Hero, Collection Navigation, or Main Collection in its saved composition. Individual SDK previews rendered the catalog Hero, 14 unselected collection links, and the catalog grid; no Studio data was changed. Final formatting, lint, TypeScript/GraphQL, 216 tests and `git diff --check` passed. Build was not requested for this change.
