# Work log

## 2026-11-18

- Added the section and tab schemas with the layout selector, collection pickers, heading and link, and banner inputs.
- Runtime integration and Studio verification are pending the schema review.
- Passed Biome check for the new schema and the repository typecheck, including the GraphQL check.
- Added Shopify product reads and separate section and tab loaders. The section reads up to six products for each banner layout, and each tab reads up to four.
- Passed Biome checks for both changed source files, the repository typecheck with GraphQL validation, and `git diff --check`. Studio and live Shopify execution remain pending registry wiring.
- Registered Collection and Collection tab with their respective server loaders. The server schemas use a separate list until the client renderers are ready.
- Passed Biome on the changed registry files and fixture, `bun run typecheck`, all 48 tests, and `git diff --check`. The server fixture verifies both loader bindings. Browser and live API checks remain pending.
- Implemented the three layouts, registered both client renderers, and consolidated their schemas in the shared registry. Banner media is merchant-authored and products use the shared ProductCard.
- Checked all layouts through the Weaverse renderer in Chrome with fixture data at 1728, 834, and 390 pixels. Verified grid columns, banner image switching, tab clicks and keyboard focus, item identity, and desktop-only independent scrolling.
- A read-only live Shopify test returned six products for the section and four for a tab, with formatted prices. The sampled products had no Online Store URL, so their cards render without a link.
- Passed format check, lint, typecheck with GraphQL validation, 49 tests, production build, and diff check. Added a regression test for the section's Studio attributes and banner media. Live Studio editing and final visual review with merchant assets remain pending.

## Product card feedback

- Enriched the shared collection query with three catalog images, variant images and selected options, native color swatches, and standard Shopify review aggregates. The first merchant-ordered color is selected by default; the card displays its resolved variant image, price, and availability.
- Reused the shared Button and Icon for the three hover actions. Quick view opens the selected variant details and gallery. The bag and compare actions are displayed disabled while their application flows are pending.
- The live Storefront API returned one to three images for the six sampled products. That sample had no exposed color options, size options, or review aggregates.
- Chrome fixture checks passed on desktop and mobile for default swatch, changing variant, selected image/price/stock, review count, and Quick view. Desktop also verified the 500 ms image transition and the three hover controls.

- Applied the requested temporary 4.5-star display in all Collection layouts. Real Shopify review counts appear when available. Cards without color data show two non-interactive swatch samples, and cards with color data keep their interactive swatches.
- Verified the two Figma star exports have identical path geometry and match the existing full-star asset. The half-star uses a 50% clip. Render smoke checks, Biome for changed files, typecheck, 49 tests, and diff check passed.

- Recognized the Shopify Finish option as a swatch source when a product has no Color option. Verified both live loaders resolve Obsidian, Porcelain, and Stone for SOUNDX Focus 40. Shopify returns the same variant image URL for Porcelain and Stone. Scoped Biome, typecheck with GraphQL validation, and diff check passed.

- Loaded up to 48 product images for Finish angle matching, while sending only the card gallery to the client. When a variant has no distinct alternate image, hover gently zooms the current image. Swatch thumbnails now use contain sizing. Variant changes animate the image in over 240 ms and the swatch border over 200 ms, respecting reduced motion.
- Verified 54 variant options across 24 products returned by Collection loaders using live Shopify data. All three Focus 40 finishes use their own angle 01 and angle 02. Eight options on Cinema 500, Travel Case, and USB-C Adapter lack another matching or generic image. Render smoke checks, scoped Biome, typecheck, 49 tests, and diff checks passed.

- Added section-level Product cards settings for a merchant-controlled badge across all three layouts, including tab panels. The switch defaults off and reveals the editable Best Seller label when enabled.
- Matched the badge placement and action button corners to Figma node 1170:11873 with shared UI components. Added live inventory counts for cards when the Storefront API exposes them.
- Verified badge schema defaults, enabled and disabled card rendering in both banner layouts, and live Focus 40 variant quantities. Scoped Biome, GraphQL validation, typecheck, 49 tests, and diff check passed. Studio inspector interaction remains to be checked in the live editor.

- Reserved two title lines for Collection cards so ratings, prices, and swatches start at the same height across cards. Long titles use a two-line clamp, and the full name remains in the heading. Scoped Biome, typecheck, 49 tests, and diff check passed.

- Replaced the temporary rating with published review aggregates. The loader prefers Judge.me-synced Shopify rating/count metafields and optionally falls back to the Judge.me Preview Badge API with a server-side public token. Verified request construction, positive rating/count, absent token, empty reviews, and service failure with mocked responses. Live verification awaits a configured Judge.me store and published review.

- Confirmed Judge.me authenticates for Focus 40 and returns a public review count of zero. A full direct endpoint audit timed out.
- Added opt-in development-only sample ratings for products missing live aggregates. Each product receives a stable sample of one to five reviews, marked Demo next to the count. Verified the count markup, development gate, typecheck, 49 tests, and diff check. No review records were submitted to Judge.me.

- Rechecked six Figma frames. Matched mobile spacing and the first banner's height to the frames, and aligned section headers and grid to the same 1024 px breakpoint. The split banner remains in the mobile page flow pending design feedback.
- Chrome verified column counts, independent desktop scrolling, mobile flow, centered split banner text, badge and review count, and tab selection at 320, 375, 834, 1024, 1440, and 1728 px. Deferred tab transition styling at the user's request after verifying the prototype.

## 2026-11-25 — Collection responsive layout

- Aligned all three layouts to the supplied desktop, tablet, and mobile frames. Collection uses the theme Page width, tablet headers sit in one row, banner-grid shows the first four cards on mobile without changing the loader, and split-banner scrolls its product pane from 768 px. Collection reserves two title lines on tablet using the shared card's `titleClassName`.
- Measured all nine combinations in a Chrome fixture using the actual Collection renderer, local styles, and synthetic catalog items. The fixture used the four authored preset tabs with Headphones selected. Checked 767/768 and 1023/1024 px, Page widths 1200/1400/1600, and zero/one product in each layout. No hosted Studio or Shopify data was changed.
- Verified wheel scrolling in the split pane at 1728/834 px and page scrolling at 430 px. Chrome touch gestures scrolled the tablet pane and the mobile page; taps opened and closed Quick View. Mouse and keyboard tab selection, card hover, and swatch image/price updates passed. Computed timings remained 500 ms for hover, 240 ms for variant image transitions, and 200 ms for swatches.
- Format check, lint, typecheck with GraphQL validation, six Collection and Collection List tests, and `git diff --check` passed. Hosted Studio review remains pending.

## 2026-11-25 — Final Collection review

- The shared preset starts in Banner in grid and seeds four editable tabs with empty Shopify selections. Its default heading is layout-specific. Authored headings, tab order and resource selections are preserved across layout changes.
- Independently verified all nine layout and viewport combinations in Chrome using a temporary Next.js route with the Weaverse renderer and fixture data. At 430 px, the default Banner in grid heading wraps naturally to two lines and the banner starts at y=209.19 px with a 40 px header gap. At 1728 px, its View all link ends at x=1520 px. Verified desktop banner headings, the split banner's 8 px tablet radius, pane scrolling, and CTA fit at 767/768 and 1023/1024 px with longer fixture copy.
- The isolated snapshot passed format, lint, typecheck with GraphQL validation, all 78 tests, production build and diff checks. The first banner's artwork and desktop crop, Studio editing with the Shopify catalog, and published rendering remain pending. The desktop fixture banner is taller than the Figma frame because its grid row follows the adjacent product cards.

## 2026-11-27 — Studio content blocks and heading controls

- Added three direct content blocks followed by the four existing tabs. The
  SDK preview created all seven with the same data as the Add section preset.
  Tabs, their resource selections, and legacy fields retain their saved data.
- Compared the default preset and legacy layouts at 1728, 834, and 430 px in
  Chromium. Measured geometry and responsive typography matched the baseline.
  Verified level-only, size-only, and combined selections for both headings.
- Checked tab order and keyboard navigation with live SDK stores in a local
  fixture. Switched through all layouts with authored copy, media, and picker
  values; removed content blocks and reopened the serialized draft.
- Format, lint, typecheck, GraphQL validation, 136 tests, whitespace, and the
  production build passed. The production Section Preview showed the expected
  Banner in grid heading, View all placeholder, and disabled banner CTA.
- Hosted Studio Add section, outline, and Shopify picker revalidation remain
  for manual review.

## 2026-11-27 — Use one Heading level control

- Removed Heading size from the section and Banner, including their legacy
  settings. Existing size values are ignored. Explicit H1–H6 selections
  change both the tag and typography; Design default keeps the original
  responsive classes. The seven-block preset is unchanged apart from the
  removed setting.
- Chromium verified all six levels and Design default across the three
  layouts and both data models at 1728, 834, and 430 px. Format, lint,
  typecheck, five Collection tests, and `git diff --check` passed.

## 2026-11-28 — Content width and Vertical padding

Added both controls to the Layout inspector for all three layouts. Preserved the default and legacy outer frame geometry, including the split layout's narrower tablet frame. Verified arrow-key tab selection, independent product-pane scrolling, and persistence of both values in Studio. See the [layout verification log](../2026-11-28--four-section-layout-controls/work-logs.md).
