# Work log

## 2026-11-29

- Read the installed Next.js guidance and Pilot, Forward, and SoundX references. Added the flat Promotions tiles with scoped styles and preserved the existing Story storage type in the title update.
- The tile renderer uses native images so arbitrary Studio-authored asset hosts work with the existing Next.js image configuration. The layout spacer reserves the design ratio independently of image loading.
- Ran `bun test tests/promotions-tiles.test.ts`. Both tests passed.
- Ran Biome on the new source and test files and checked whitespace in the four edited existing files. Both checks passed.
- Browser geometry, real Studio editing, and repository-wide script checks are pending parent verification.

## 2026-11-29 — Verification

- Fixed two details during QA: Description uses Inter 14/21/400, and only the preset supplies image values, so a missing or cleared saved image cannot bring back a preset photo.
- Chromium measured tiles of 864 × 598.44px at 1728px, 417 × 288.83px at 834px, and 430 × 297.83px at 430px. The layout changed from one column to two at 768px and from open to collapsed on a fine pointer at 1024px. The four SHA-256-matched images used cover with a center focal point; no outer gap, rounded corners, or page overflow were observed. Long H1 and copy grew the tiles at 320/834/1728px. Checked independent colors, focal position and alt, a black text-only tile, a disabled editor CTA, missing storefront CTA, and an empty storefront section when all tiles were removed.
- Verified in Chrome that desktop default has no overlay and a zero-height reveal slot. Hover and Tab open the tile to 30% with a 300ms ease-out transition. CTA changed from white to #262627 using the Secondary theme hover colors and a 400ms ease-out transition. Tab focused the CTA directly and kept its 2px outline. A 1360px touch viewport opened the tile by default; at 430px one tap opened the configured route with Description hidden. Reduced motion disabled all three transitions.
- SDK Section Preview for Tiles opened all four items with the approved assets, heading order, copy, and inactive CTAs. Authenticated Studio Add section showed both Promotions variants. On an unsaved canvas edit, inserted Tiles, confirmed the four preset images, selected a tile and saw its outline, changed H1 and copy, used Add Promotion tile, reordered by its handle, cleared an image, and deleted a tile. Reloaded without saving and confirmed all 200 original Home draft item IDs and order. The separate test page `/test-custom-page` returned 404 in local preview, so persisted editing of Tiles in Studio was not tested.
- The native SDK preview of `image-with-text` still created three original Story presets. Published-data Home retained the original Story and all 15 rendered descendant IDs in order. The initial and final published reads returned different data (an additional Story section and a CDN image on the original); no Home write or publish was performed during QA. Verified wheel scrolling advanced inside the legacy section while its first image stayed sticky at 1728 and 1024px. At 834 and 430px only its first Story was displayed and mobile kept the image above the text.
- Final `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (186 passed), `bun run build` and `git diff --check` passed. Typecheck and build used an isolated copy without the scratch browser route. No commit, push, or publish.
