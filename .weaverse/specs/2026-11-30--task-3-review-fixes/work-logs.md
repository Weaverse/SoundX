# Work log

## 2026-11-30

- Tested the installed Weaverse SDK with real child references. An explicitly empty child list no longer resurrects stale `childIds` in Video (including Content), Image Banner, Scrolling Text, or Content Grid. Payloads without `children` still use legacy IDs.
- Removed the five `URL.parse` call sites. The regression removes the static method in an isolated process and renders Collection and Featured Product. Purchase now falls back to selected-variant, featured, or available catalog media rather than dropping the gallery when finishes share the same image.
- Shopify returned no `onlineStoreUrl` for SOUNDX Quietform or any of the first 30 queried products. The old local PDP returns 404, and the Shopify-hosted path redirects to a password gate. Specifications suppresses the storefront action when there is no eligible URL; the loader/CTA regression covers the valid URL path with a fixture, not an externally working product link.
- Chromium with JavaScript disabled submitted no request and added no email query parameter after Enter in a real SSR Email-only form, both with and without the Submit block. The baseline without Submit issued a POST.
- Chromium verified a hidden leading Accordion row defaults to the first available row and can be closed, and a linked Insta tile inherits the library image name when the alt override and credit are blank. The live Studio canvas displayed the selected Testimonial after its first quote was entered. The live Comparison inspector offered only `info` and the four supported keys; old keys are covered by fixture, not a saved Studio edit.
- Centered Banner CTA overlap with long content was 49/17/49 px at 1728/834/430 px before the fix and zero afterward. Default heights stayed 972/972/720 px. Chromium verified keyboard Pause/Play on Video and Banner, a stable visible paused video frame, no autoplay with reduced motion, and the same 10 s Banner marquee duration.
- No Studio data was saved or published. Promotion was verified separately against the incoming local patch.
- In live Studio, deleting the active test Accordion row selected the first remaining row. Clearing and re-entering the Testimonial quote while the same ID stayed selected moved that item onto the canvas. Reloaded without saving the temporary edits.
- Formatting, lint, TypeScript and GraphQL, 200 tests, production build, and diff whitespace checks passed on the intended snapshot; the separate Promotion run passed 8 tests. The incoming Promotion patch was byte-for-byte unchanged. No files were staged.

### PR #29 — explicitly removed Split and Rich Text blocks

- Extended the same saved-child guard to Image with Text · Split and Rich Text. Only an explicitly empty `children` array takes precedence over stale SDK references. Preset and legacy ID-only payloads retain their original rendering.
- Using the installed SDK renderer and a disposable Chromium preview, confirmed that `children: []` rendered 5 stale Split blocks and 2 stale Rich Text blocks before the fix, and neither rendered a stale block afterward. Preset and legacy payloads still rendered the same 5 and 2 IDs, respectively.
- Focused regression: 4 passed and 2 failed before the fix; 6 passed afterward. Formatting, lint, TypeScript/GraphQL, all 202 tests, and the production build passed. No live Studio changes were made.

### PR #29 — Collection cards without Shopify colors

- Removed the sample swatch fallback from Collection's Shopify-backed cards. The Studio-only missing-data cards are unchanged and no shared ProductCard code changed.
- The real SDK renderer reproduced four failures for empty or absent colors in storefront and design mode; all seven focused regressions passed after the fix. Chromium confirmed zero swatch groups on both products without colors and no missing-data placeholder on the storefront. Selecting the fixture's Onyx variant still changed the selected swatch, image, price, and stock status.
- Format, lint, TypeScript/GraphQL, all 209 tests, and the production build passed. Browser coverage used fixture data and Studio design mode, not a live Studio draft.

### PR #29 — Article Card destinations

- Article cards now use Shopify's absolute `onlineStoreUrl`. A saved absolute URL is used only when it matches the resolved handles and the configured store or Shopify primary domain. Without an eligible destination, Grid and Featured keep the card content but show neither a link nor Read More. View all and routes are unchanged.
- The loader-to-HTML regression covers Shopify canonicals, relative saved paths, both trusted fallback hosts, and rejected or absent destinations. Chromium confirmed a saved relative path for Room Acoustics 101 now renders Shopify's absolute URL in both layouts. Clicking reached Shopify, which redirected with HTTP 302 to its password gate (HTTP 200); the article body was not publicly accessible.
- Format, lint, TypeScript/GraphQL, all 210 tests, and the production build passed. No live Studio data was changed.
