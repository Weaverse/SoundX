# Work log

## 2026-11-18

- Added the Comparison schema with two layouts, editable introduction, selected collection CTA, and table labels.
- Added product blocks and specification row blocks. Each row selects a product metafield or product price.
- Biome passed for the schema. Rendering and Studio verification remain pending.

## 2026-11-19

- Updated specification rows for the merchant-confirmed info namespace with Driver, Weight, Dimensions, and Battery key choices. Kept Shopify price as a separate source and labels editable in Studio.
- Scoped Biome, typecheck with GraphQL validation, and diff check passed. Live metafield responses will be checked when implementing loaders.

- Added products.ts with readComparisonProduct(handle), querying product identity, image, price, option swatches and Finish images, and the four info metafields.
- Added loadComparison for the collection CTA and loadComparisonProduct for each selected product. Added Product colors / Finish as a row source. Row values can be read from each product's resolved payload without another request.
- Live checks confirmed all four info fields on Focus 40 and Voyage 45 as single_line_text_field. Finish options have images but no native swatch colors. Their product Online Store URLs and the Headphones collection URL are absent. Link resolution needs consideration during rendering.
- Passed typecheck with GraphQL validation, scoped Biome, live selected-product reads, and missing/empty product checks. Registry wiring and render implementation remain pending.

- Registered all three schemas in the server schema list, with loadComparison and loadComparisonProduct bound in SECTION_LOADERS. Specification rows use their settings and require no loader. Client rendering remains pending.
- Server registry fixtures verify the two loader bindings. Typecheck, 51 tests, scoped Biome, and diff check passed.

## 2026-11-19 — UI implementation

Implemented both comparison layouts using aligned CSS subgrid rows, sticky specification labels and horizontally scrollable product columns. Registered presentation modules and moved all comparison schemas into the shared list. Preserved Studio identity on parent, product and row roots. Added regression coverage for block identity and missing-value cell alignment. Removed temporary visual-check routes after local browser access proved unavailable.

Validation: typecheck and GraphQL checks passed; lint and format checks passed; all 52 tests passed. Production build result recorded separately below. Visual and Studio verification remain pending; no pixel-perfect or browser verification claim is made.

Production build was started but stopped after remaining at “Creating an optimized production build” without further output. It is not verified as passing. Typecheck (including GraphQL) passed again after removing temporary routes. Final diff whitespace check passed.

## 2026-11-19 — Collection button visibility

Fixed hidden collection CTAs when Shopify omits onlineStoreUrl: the loader resolves a standard /collections/{handle} URL for an existing collection. Both layouts use the shared Button. Without a selected collection the authored button label remains visible on a disabled button. Added regression coverage for both layouts and the unselected state. Collection route destination availability remains dependent on storefront routing.

## 2026-11-19 — Product View and color previews

Added a Studio switch to show/hide the shared View button in the image layout. Product links fall back to /products/{handle} when onlineStoreUrl is empty. Color/Finish values now expose their first selectable variant image separately from the swatch thumbnail; clicking a swatch updates only the preview image, preserving product-level specifications and price. Layered images crossfade over 300ms, retaining the previous image until the requested image loads. Selection border transitions over 200ms; reduced-motion preferences disable transitions. This is a comparison media preview, not a cart variant form or full multi-option variant selection. Products without a variant image retain the product image.

Added static regression coverage for the View toggle, link, selected color semantics and variant image rendering. Browser interaction/visual verification remains pending because local browser access is unavailable.

## 2026-11-19 — Studio color investigation and Figma View correction

Inspected the existing Studio preview through native Chrome accessibility. Selecting Stone updated its pressed state correctly. Read-only Shopify query confirmed sonic-arc-one Finish values Porcelain and Stone both reference soundx-headphones-arc-one-porcelain-angle-01.webp (same URL), explaining identical images. No store data was changed. Matched View node 3980:26989: shared Button with section-scoped styles overriding its defaults, background #D5D5D5, radius 100px, padding 10px 24px, font 13px/600 and normal line height, top gap 20px.

## 2026-11-19 — Remove View action

Per updated user direction, removed the View button, its Studio switch/label settings, context props and scoped styles. Product titles remain direct links in both layouts, using the resolved product URL. Updated regression coverage for both layouts to assert linked titles and absent View buttons.

## 2026-11-19 — Separate labels from the scrolling product viewport

For product-cards, split the original SDK child nodes by their item id and row schema identity: row nodes remain in the fixed label column; product nodes render in the adjacent overflow viewport. Original SDK nodes and their identity/context are preserved. Nested row subgrids share intrinsic row heights across the label and product columns. Removed sticky overlay behavior for this layout, and moved panel padding to the outer table shell. Both layouts hide scrollbar chrome through scrollbar-width and the WebKit scrollbar pseudo-element, preserving touch/trackpad/keyboard scrolling.

Typecheck (including GraphQL), lint, the three Comparison tests and diff whitespace validation passed. Studio was inspected but the user currently has a collection picker open; mobile drag/visual validation remains pending without disturbing that workflow.

## 2026-11-19 — Specification table product image row

Read updated Figma 3980:26653: COMPARE image row above MODEL / SPECS, with 160px images and 24px cell padding. Added that row to spec-table, shifted model/specification row positions, and extended product subgrid spans. Added editable compareLabel setting (default COMPARE). Reused the existing product preview layers, color selection and 300ms crossfade in both layouts; no additional Shopify query is needed. Product titles remain linked. Regression checks now expect the extra row and images in both layouts.

Typecheck/GraphQL, lint, three Comparison tests, formatting and diff whitespace checks passed. Updated visual appearance and color interaction in layout 1 still require Studio review; the user's active browser is currently Figma.

## 2026-11-19 — Softer variant image transition trial

Changed the shared preview in both layouts from a 300ms opacity transition to a 500ms crossfade with a subtle scale from 1.02 to 1. Images are marked ready only after decode() resolves, retaining the previous preview on decode failure. Reduced-motion preferences disable scaling and transitions. Selection remains latest-wins without animation queues. This is a trial awaiting user visual review.

## 2026-11-19 — Final verification and commit preparation

User approved both layouts and authorized committing Comparison after verification. Final workspace checks passed: bun run format:check, bun run lint, bun run typecheck (including GraphQL), bun run test (54 passing), and bun run build. Build initially stalled inside the sandbox and was retried successfully with approved process/network access: production compilation, TypeScript and all 8 static pages completed. No dependency upgrade is part of the Comparison commit.

Native Chrome Studio inspection covered the updated specification table, image previews, linked product titles and the product-cards layout on desktop/mobile. Activating color controls changed pressed state and preview images, and targeting offscreen product controls scrolled their viewport while the label column remained separate. Scrollbar chrome was hidden. User review supplies additional visual acceptance. Tablet-specific checks and exhaustive Studio editing/reordering remain unverified. Existing missing destination routes and duplicate Shopify variant images are documented limitations, not silently fixed here.

Commit preparation excludes unrelated Main/Discover Brands registration, UI preview, text-block changes, package files, populated environment files and product demo assets. Shared registry/fixture changes are staged only for Comparison.

## 2026-11-19 — Fixed label column for specification-table mobile

User paused the commit and requested the same independent label/scroll arrangement for layout 1. Both layouts now place their original SDK row blocks in a stationary label column, with product columns in a separate clipped overflow viewport. COMPARE and MODEL / SPECS labels are also outside the scroller. Shared subgrid rows preserve alignment; desktop retains the same 200px specification-label width and visual geometry. Product column numbering now starts at 1 inside its own viewport in either layout. Hidden horizontal scrollbars and the existing color transition remain. No staging or commit performed.

## 2026-11-19 — Commit reauthorized after mobile update

User reauthorized a Comparison-only commit after the final mobile correction. Native Chrome mobile verification showed MODEL / SPECS and row labels stationary beside the independently scrolled Arc One SE column; variant selection changed to Chalk and the corresponding image displayed. Final format, lint, typecheck/GraphQL and all 54 tests passed again. Production build was rerun successfully after this change. Shared registry/fixture patches exclude Main and Discover Brands changes; unrelated files remain untouched and unstaged.

Additional isolation check: exported HEAD plus only staged Comparison changes into a temporary directory, reusing installed dependencies. Formatting, lint, typecheck/GraphQL and all 52 tests in that isolated snapshot passed. This confirms the commit does not depend on unstaged Main/Discover Brands/UI changes. Inspected the staged registry and fixture diff and confirmed Comparison-only registration.
