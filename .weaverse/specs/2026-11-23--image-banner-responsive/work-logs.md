# Work logs

## 2026-11-23

Compared all three Figma frames with the first Bottom split implementation. The three Figma image exports match the existing `public/sections/content-grid/speaker-light.png` asset byte for byte. Updated the image fallback and responsive styling in the two Image Banner files.

Verified 1728 × 972, 834 × 469.125, and 430 × 322.5 px in a Chromium fixture with the Weaverse renderer and production CSS. Checked image crop, overlay, text and CTA placement, merchant image overrides, long content without horizontal overflow, the Studio button preview, and the 300 ms tablet button hover. The Centered preset retained its original image choices, heights, buttons, and marquee duration in the same fixture. Format, lint, typecheck, GraphQL validation, 80 tests, production build, and diff whitespace passed. Live Studio review remains pending.

## 2026-11-26

Added Content width and Vertical padding to both layouts. Verified 84 padding cases in Chromium with the Weaverse renderer, including missing values and both sides of the 768 px and 1024 px breakpoints. Verified 36 width cases at 430 px, 834 px, and 1728 px, including a custom theme Page width. With the default Centered copy, balanced padding leaves the content centered at the same position. The background continued to cover the banner and the scrolling text retained its ten-second cycle. Live Studio save and reopen remain pending.

Format, lint, typecheck, GraphQL validation, 78 tests, and production build passed on an isolated checkout of the staged source. The main worktree passed 87 tests, format, lint, and typecheck. Its production build could not bind a Turbopack worker port in this environment.

## 2026-11-27

Reorganized the Image Banner preset into five direct children, retaining the
layout slots and original fields for legacy banners. The SDK preview test
verified preset order and defaults, switching the layout and switching back,
no-URL Studio actions, serialized block deletions, and authored legacy blanks.

Chromium screenshots matched at 1728, 834, and 430 px for both default layouts.
Storefront spacing without a URL and linked CTA geometry also matched. The
Centered marquee remained anchored to the bottom and animated on a ten-second
cycle. The production Section Preview rendered the visible blocks without a
hydration mismatch. Format, lint, typecheck, GraphQL validation, build, and all
112 tests passed.

Live Studio Add section, Inspector and outline behavior for each visible
block, and save/reopen still need verification. No Studio data was changed.
