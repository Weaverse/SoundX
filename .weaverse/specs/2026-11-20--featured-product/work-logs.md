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
