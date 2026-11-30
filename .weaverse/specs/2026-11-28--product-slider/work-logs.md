# Work log

## 2026-11-28 — Product Slider implementation and verification

Implemented the Product Slider with one nested Banner and individually ordered product pickers. The server loader extends the shared Shopify card query with product tags. Added opt-in heading and text color props to ProductCard and ProductRating; other callers retain their existing defaults.

Verified in the authenticated Home draft that Add section created the Banner, its two text blocks, and a selectable blank Product. Add item offered Product under the section and Heading under Banner after deleting the original Heading. Verified Banner color updates both text blocks, explicit Banner H3 is 44px, and shared product title H6 is 26px. Selected SOUNDX Quietform and SOUNDX Arc One SE, changed the displayed slide via click, Space, and 145px touch swipe, and verified reduced motion turned off the 350ms animation. Swatching Arc One SE from Carbon to Chalk changed its image and stock status; both real variants are $219.00. Reordered the products, saved the draft, and reopened it with the same order, product IDs, and edited heading. Removed the QA section, saved, and reopened the restored Home draft. Nothing was published.

Measured these section heights at 1728/834/430px: 907.75/728.5/1309px. Banner widths were 689.5/382.5/390px, card widths 339/342.5/390px, and card heights 526/525.5/577px (1px shorter than the Figma sample). Desktop is deliberately centered, rather than reproducing Figma's asymmetric margins. The three viewports all showed one whole card and 27 × 6px pagination bars at 4px intervals, with a 40px gap from card to pagination.

SDK rendering tests verify the nested preset, merchant deletions, blank and missing Shopify records, authored slider order, link fallbacks, sale pricing, Best Seller badges, and text color overrides. The tested catalog products had no online-store URL; their correct `/products/{handle}` fallback is currently an HTTP 404 on local SoundX because this branch has no product detail route. Live verification covered equal-price variants; sale rendering is fixture-covered.

The running development server served the previous sample image during server rendering after hot reload. The isolated production build returned the updated image in both SSR and the browser, with no hydration errors. The existing development server was left running.

Formatting, lint, TypeScript and GraphQL typecheck, all 161 tests, production build, and diff whitespace validation passed.
