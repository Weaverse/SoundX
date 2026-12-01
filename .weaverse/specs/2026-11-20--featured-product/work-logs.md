# Work logs

## 2026-11-20

Created the schema and Figma specification presets for review. Registration, data fetching and rendering are pending.

Added server-only Featured Product reads. The purchase query returns product details, up to 30 gallery images, option swatches and paginated variants with selected options, prices and availability. The specifications query returns identifiers, minimum variant price and review metafields. Biome and project typecheck/GraphQL validation passed. Live store verification, loaders and rendering remain pending.

Added the server-only section loader. It resolves Studio product selection and returns layout-specific loader data. Purchase preserves variant option combinations and chooses the first sellable variant. Specifications formats the minimum price and reads Shopify rating metafields with Judge.me as fallback. Biome, typecheck/GraphQL validation and diff checks passed. Registration and live verification remain pending.

Implemented both responsive presentation layouts, a shared scrolling gallery, Shopify variant selection for purchase, and Studio image/group/row blocks for specifications. Registered all four schemas and renderers and wired the section loader. The specifications query now includes the product title because the picker guarantees only ID and handle. The purchase buttons are display-only. Shipping and tax-policy copy require confirmed store rules.

Lint, typecheck/GraphQL checks, 69 tests and diff checks passed. The new integration test exercises nested blocks and the product summary through the actual Weaverse renderer. Studio visual and touch testing remain pending. No commit.

Revised purchase gallery, warranty and quantity controls using Figma nodes 3995:28075, 3995:28141 and 3995:28147. A live Roam 360 read confirmed four named angles per finish and incorrect Onyx image assignments on some Pearl and Slate warranty variants. The purchase gallery and image swatches use verified finish groups, with unambiguous variant image associations as fallback. Gallery boundaries track scrolling and resize, and the purchase UI displays the shipping promotion as copy. Lint, typecheck and the 70-test suite passed. Studio visual verification remains pending.

Exposed the purchase shipping message as an editable Studio setting with the Figma default. Rendered the icon and text together and hide the entire row when the merchant clears the value. Adjusted the specifications summary so Shop Now stacks under the product information below desktop.

Aligned the purchase quantity control with equal side columns and tabular numerals. Actual value changes animate the numeric input for 200ms, cancel any preceding animation, and respect reduced motion. Biome, typecheck, the Featured Product tests and diff check passed. Studio visual verification remains pending.

Separated the explicitly selected thumbnail from the first visible gallery item. This keeps the fourth thumbnail selected when the desktop gallery reaches its final two-image viewport. Arrow navigation and manual track interaction return selection to the scroll position. Biome, typecheck, Featured Product tests and diff check passed. Live Studio verification remains pending.

Added Shopify gallery images to the specifications loader so selecting a product alone populates the gallery. Configured Studio image blocks take precedence. A live Storefront API read returned 12 images for SOUNDX Roam 360. Typecheck, GraphQL validation, targeted Biome checks and all 71 tests passed. Studio visual verification remains pending.

Matched the specifications disclaimer to Figma node 3995:29653 using the exported shield-check SVG, the existing Studio note, and shared border, text and radius tokens. Verified the local SVG matches the export and checked the rendered icon size, gap, alignment and text wrapping in Chrome at 688px and 320px. Targeted Biome checks, typecheck, GraphQL validation and all 71 tests passed.

The staged section changes passed format, lint, typecheck, GraphQL validation, all 74 tests, and production build. The locked Next.js 16.4.4 emitted a security upgrade warning. A separate build with the workspace's Next.js 16.4.6 dependency update passed. Live Studio editing was not verified in this review.

## 2026-11-27 — Shopify specifications source

Scenario 2 now reads `info.specifications` through the server-side Storefront client. Both reference levels paginate while preserving Shopify order. Invalid references are skipped, and an incomplete result hides the table without hiding the product summary or note. Existing Studio group and row data remains stored but is no longer rendered. Layout, CSS, gallery, and Scenario 1 are unchanged.

Read-only Storefront verification returned four groups and 13 rows for SOUNDX Quietform. The local Weaverse renderer displayed `Driver Size: 42 mm dynamic`; selecting SOUNDX Pulse Mini in the same preview showed `45 mm full-range` instead. Live Studio picker and save behavior were not exercised.

Format, lint, typecheck/GraphQL, six Featured Product tests, and diff whitespace checks passed. The focused tests cover missing references, both pagination levels, incomplete responses, and rendering the rest of the section without a table.

## 2026-11-27 — Featured Product content blocks

The flat Purchase preset now creates a Shipping block and four Specifications blocks (Heading, Description, Shop Now, and Note). They render in fixed layout slots and retain their saved identities when switching layouts. Studio and SDK Section Preview render the actual authored blocks even without a product. Legacy flat settings and saved specification blocks remain supported; deleting new blocks does not fall back to those settings. The Specifications group color override applies to heading text only.

Format, lint, typecheck/GraphQL, all 147 tests, production build, and diff whitespace checks passed. The production Section Preview showed the Shipping block and its preview image. In the authenticated Studio, Add section created all five blocks; the Shipping block was selected and edited on the canvas, the Specifications layout and H3 selection rendered without a product, and a deleted Note stayed deleted after saving and reopening the draft. Switching back retained the Shipping ID and text. Selecting Quietform populated the Shopify table and CTA URL; adding and clearing the group title color did not change the decorative rule or row colors. The temporary QA section was removed and the draft reopened to confirm the cleanup. Nothing was published. Deleting all blocks, gallery order and fallback, and rendering without specifications were covered by automated tests rather than by separate Studio interactions.

## 2026-11-27 — Studio child type classification

Featured Product now registers section-private `featured-product--*` types, following the installed SDK convention and Pilot. The Studio bridge builds its section list from the active schemas' child declarations and availability; both insertion menus also exclude disabled schemas. The old type IDs remain registered for rendering but are disabled for insertion. The rename does not rewrite saved IDs, order, content, or legacy fields. Changing a preset only affects new sections, not existing content trees.

On the `[Live] SoundX` Home draft with the `localhost:3000` preview, Add section offered only Featured Product; no Featured Product child or compatibility alias appeared. A newly inserted section had five children, and Gallery image was available through Add item. The Studio selected and outlined the namespaced Heading, applied H1–H6, and kept product, text, IDs and order when switching layouts. Deleting Note persisted after saving and reopening the draft. A separate section authored with the older schema in the same test draft retained its original type, ID and content. Both QA sections were removed, and the reopened draft had neither. The original user-reported item was not present in the available draft, so a stale editor schema was not attributed as its cause. Nothing was published.

Format, lint, typecheck/GraphQL, all 149 tests, production build and diff whitespace checks passed. Production Section Preview rendered the namespaced Shipping block.

Scenario 2 specification labels now use the Text subtle theme token. Values use the Text main token. The targeted CSS Biome check, all 13 Featured Product tests, and the CSS diff whitespace check passed. Studio colors were not visually rechecked.
