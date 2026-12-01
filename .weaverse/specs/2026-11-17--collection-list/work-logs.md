# Work log

## 2026-11-17

- Implemented all three layouts and registered the section and child block. Added a server-only collection reader and wired Studio picker revalidation.
- Passed format check, lint, TypeScript and GraphQL checks, and all 46 tests.
- Live Shopify responses, visual matching, and Studio editing remain to be checked.

## 2026-11-18

- Checked all three layouts in Chrome at desktop 1728px, touch tablet 834px, and mobile 375px using fixture collections. Verified desktop hover and reset, the zoom toggle, image transition timing, touch feedback and single-tap navigation with configured URLs, and no horizontal overflow.
- Centered collection titles in Background switch and allowed long titles to wrap. Exact mobile Figma matching and navigation with live Shopify collection URLs remain unverified.

## 2026-11-24

- Compared the nine Figma frames for Hover Preview, Two Image Cards, and Background Switch. Fixed overlapping tablet and desktop utilities, matched the desktop container and card sizes, and aligned mobile image, title, and spacing measurements with the review.
- Scoped the presentation changes to these three layouts. Left the shared overlay and text colors, collection URL resolution, and transition durations as they were pending design or store confirmation.
- Measured all three layouts at 1728, 834, and 430 px in Chromium with the Weaverse renderer and production CSS. Rechecked hover, initial Studio sample rendering, the zoom setting, reduced motion, and first-click and first-tap navigation with configured links. Local homepage hover responded at tablet width, but the inspected Shopify collection had no Online Store URL. Live Studio editing and navigation to published Shopify collections remain pending.
- Format, lint, typecheck, GraphQL validation, all 80 tests, production build, and diff whitespace passed.

### Scenario 4 — Scrolling Collections

- Matched mobile Figma node `1943:24736` below 768 px. At 430 px, Chrome measured a 532 px section (down from 564 px), four 109 px rows, 48 px section padding on each side, and 20 px vertical / 8 px horizontal row padding. The theme heading font rendered collection names at 56 px / 600 with a 61.6 px line height (1.1); counts remained 24 px.
- Compared before and after in headless Chrome using the Weaverse renderer and fixture collections. Tablet at 834 px stayed at 556 px overall with 109 px rows; desktop at 1728 px stayed at 644 px overall with 117 px rows. No horizontal page overflow at any of the three widths. This check did not verify live Studio editing or storefront navigation.
- `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (80 passed), `bun run build`, and `git diff --check` each exited 0.

## 2026-11-27 — Studio content blocks and item title color

- The new preset has six direct children. The saved tree flag keeps the legacy
  flat fields editable and prevents deleted blocks from restoring old content.
- Two image cards uses the per-item title color only on the title text. The
  installed SDK does not document a parent-layout Inspector condition, so the
  picker explains its scope and the renderer enforces it.
- SDK tests verified preset order, shared and per-item text, one Studio
  anchor, marquee order, deletion after reopening, and legacy blanks.
  Chromium matched the measured default geometry for all four layouts at
  1728, 834, and 430 px. Custom and cleared colors behaved as expected in both
  title placements. The reordered marquee retained its four rows and paused
  on hover. Production Section Preview had no page errors.
- Format, lint, typecheck, GraphQL validation, production build, and all
  120 tests passed. Verify Add section, the color picker and clear operation,
  selection and outline, reordering, and save/reopen in Studio.
