# Work Logs

## 2026-12-01

- Read SoundX maintainer guidance, the installed skills and SDK URL helpers, Next.js request-time docs and Forward's collection route and filter helpers.
- Implemented the collection route, Shopify query and authored Toolbar integration. Extended the SDK-renderer and collection-reader fixture for combined selections, cursor traversal, preserved query parameters, Studio Section Preview and filtered empty behavior.
- Shopify returned Availability and Price for all 14 SoundX collections. Vendor and Color were not available to the live storefront. The SDK-renderer fixture covers Color encoded as a variant option and metafield.
- Browser QA used the local collection route with live Shopify and a test Weaverse composition on desktop, plus SDK Section Preview at 430 px. On Headphones, In stock changed the count from 8 to 7; adding Maximum price 200 USD showed SOUNDX Focus 40 and SOUNDX Arc One. Refresh, Back/Forward, removal and Clear all restored the expected controls and grid. Duplicate unrelated params survived and stale cursors were discarded.
- On mobile, Out of stock plus Maximum price 200 USD showed the filtered empty state. Removing Price left only SOUNDX Voyage 45, using product-level availability. Availability options omit Shopify's variant-derived counts to avoid contradicting the product grid. The 430 px page did not overflow horizontally.
- The `/products` SDK preview still showed 16 products with Filter and Sort disabled. Turbopack was blocked by `binding to a port: Operation not permitted (os error 1)` during production build. Live Studio was not exercised.

### Step 2

- Implemented the right-side filter drawer in the existing Toolbar. It uses a native modal with the same header at all viewport sizes and no drawer animation. Hydrated Apply, removal and Clear all use an App Router transition. The native GET form remains available through a disclosure before hydration and with JavaScript disabled.
- Added the optional highest-price label using the market currency. The first request with a price selection includes a separate root alias so a field error under that alias can omit the label independently of the grid. Out-of-stock cursor reads skip the alias.
- `bun test tests/main-collection.test.ts tests/collection-navigation.test.ts` passed. The Main Collection fixture covers query variables across cursor reads, active cap versus highest price, invalid bounds, optional alias failure, and active clearing with no facets or a product query error. The changed GraphQL operation also validated against the bundled Hydrogen Storefront schema. That check assumed the bundled schema was valid after the schema's own validation flagged a deprecation mismatch on `MediaPresentation.id`.
- Loopback binding returned `EPERM` in this environment. OMP owns the pending browser checks at 1728, 834 and 430 px, including partial prerendering navigation, grid and scroll retention, keyboard interaction and JavaScript-disabled submission, plus the full repository checks.

### Step 2 verification

- Claude reviewed Figma nodes `4017:30418`, `1298:13950` and `1298:14215`, plus Forward and Pilot. The mobile node contains only the drawer content. Prototype triggers and timing were not verified. The implementation keeps explicit Apply and the accessible header rather than inferring an auto-apply interaction.
- Live Shopify rejected the omitted `Boolean!` directive variable even with a query default. Always passing `includePriceBounds` recovered the unfiltered route and preserved the single-request highest-price lookup. The affected route fixtures now require the explicit variable.
- On Chromium with the authored collection composition and live Shopify, the drawer width was 380 px at 1728, 834 and 430 px, flush right, 16 px at the left corners and without horizontal overflow. Checked Escape, backdrop, focus restoration, draft discard, touch and keyboard Apply. With a delayed live response, the pending announcement kept the old grid visible; a keyboard Apply also preserved scrollY at 460 px.
- Headphones changed from eight cards to seven with In stock. In stock and maximum 200 USD returned SOUNDX Focus 40 and SOUNDX Arc One, while the highest-price line remained $299.00. Individual removal, Clear all, reload and Back/Forward restored the expected results and selections. Duplicate non-filter parameters survived and both old cursors were dropped. On mobile, Out of stock plus maximum 200 USD showed the filtered empty state; removing Price showed only SOUNDX Voyage 45. A browser fixture injected an upstream failure; Clear all recovered the live grid.
- Format, lint, typecheck including GraphQL validation, 215 tests and `git diff --check` passed. Production `bun run build` was blocked when Turbopack tried to bind a port (`EPERM`). With JavaScript disabled, the native form was present in the HTTP 200 HTML but stayed inside Next's hidden Suspense stream segment; the regular route is not verified as a no-JavaScript experience. No live Studio, Shopify Admin or published data changes were made.

## 2026-12-02

- Read the repo guidance, installed Next.js docs, collection browsing and Storefront client Next.js references, Weaverse Next.js and Hydrogen smoke-test skills. Used Claude's Figma review and the read-only 14-collection, 32-product snapshot.
- Added collection metafield gating, optional configuration error handling and the drawer refinements. Kept configuration queries outside sold-out cursor traversal.
- Ran `bun test tests/main-collection.test.ts tests/collection-hero.test.ts tests/collection-navigation.test.ts`. All three passed. The fixtures cover configured field and URL selection gating across all 14 handles, combined query variables, the optional field and preflight failure paths, omitted choices, singleton Vendor and native GET markup.
- Browser and full repository checks remain with OMP. Merchant configuration and live technical facet validation remain pending.

### Technical facet sample verification

- Claude reviewed Figma nodes `4017:30418`, `1298:13950`, and full mobile `1298:14209`, then handed the report to Codex. Prototype timing was not verified. Local browser measured a 380 px drawer, 58 px header, 16 px inset and 348 px cards at 1728/834/380 px. Retained explicit Apply, theme contrast, 40 px chips and native decimal inputs where the static Figma evidence did not specify behavior.
- Confirmed `weaverse-sonic.myshopify.com` and signed-in Admin access. The separate GraphiQL app lacked `write_products`. Saved the collection definition, all nine product definitions, nine Search & Discovery Sources, all 14 collection keys, and 66 verified product metafield values on 30 products through Shopify Admin. Storefront re-read verified every entered value.
- Opened all 14 authored local collection routes. Each shows only its configured technical group when Shopify returns choices. Width is configured on two routes but remains intentionally unpopulated: the source dimension triples do not explicitly identify W×H×D. In a separate fixture, selecting the 90 to under 110 cm bucket retained the choice on reload and removing it restored all eight cards.
- Live Headphones ≥40 h with In stock showed four cards, reloaded correctly, and restored 7/4/7 across Remove, Back and Forward. Live Wireless HDMI eARC showed two cards and returned to eight after Clear all, preserving duplicate campaign params and removing both cursors. Checked keyboard focus and Escape, drawer scrolling, Show more preserving a checked draft, a true zero-result query and a simulated upstream failure with removal links.
- `format:check`, `lint`, `typecheck` and GraphQL validation, all 215 tests, and `git diff --check` passed. Re-ran the focused Main Collection regression after correcting fixture mappings to match the requested collection table. `bun run build` still stops at Turbopack's `binding to a port: Operation not permitted (os error 1)` in the sandbox.
