# Work logs

## 2026-11-20

Added the Highlight parent and two child schemas with conditional custom media fields and child limits. Rendering and registration are pending schema review.

Biome checks for the schema and project typecheck, including GraphQL validation, passed.

Implemented and registered the Highlight section and both block renderers. Technology cards reveal descriptions on desktop hover or tap/keyboard activation with a 300ms fade. Benefit cards scale to 1.03 on desktop hover. Tablet uses four technology columns and two benefit columns based on the earlier tablet references. Logo and icon assets were downloaded from Figma. No storefront query or loader is required.

Lint, typecheck/GraphQL validation, server registry tests and git diff --check passed. Studio and visual interaction review are pending. No commit.

Added 300ms desktop hover scaling to technology tiles and conditional, editable descriptions for the four built-in logos. Dolby Vision copy follows the supplied preview, and the other three descriptions are draft defaults. Custom logos use merchant-authored copy. Existing descriptions remain available as a fallback. Biome, typecheck/GraphQL and diff checks passed.

Mobile technology descriptions now receive touch scrolling inside the same toggle button. The card keeps its square grid slot and can be tapped again to dismiss the description. Format check, lint, typecheck/GraphQL validation, 67 tests, production build and diff check passed. Direct mobile Studio verification remains pending.

## 2026-11-29

- Implemented the approved flat preset, header blocks, responsive Heading level, saved legacy switch and description handling. Reused the four existing logo PNGs. Dolby Vision uses the Figma Variant2 copy; HDR10+, HEOS and 8K retain the existing SoundX schema copy.
- Native Section Preview and real Studio Add section materialized eight visible Technology cards with distinct IDs and four Benefit cards in the existing order. Verified each Technology could be selected, a new one displayed a Studio outline, two Dolby cards edited independently, and a cleared description stayed blank. Chose an existing image from the Studio media library and verified the custom alt on canvas.
- Dragged and deleted cards, edited and removed the Label, removed the Heading, then changed layouts. Verified the surviving IDs, order and edits were retained, and none of the removed blocks returned. Added a new Technology with a new ID after deletion. Added a Technology to the saved-format Home instance without changing its four Benefit IDs; discarded all trial edits and reloaded the original Home.
- Chromium measured 1320 / 786 / 390 px grids, with 318 / 184.5 / 187 px square cards, at 1728 / 834 / 430 px. Benefit geometry and heading metrics matched the pre-change measurements. Verified all H1–H6 tags and computed tokens at each width in both block layouts and the legacy heading path. A Page width of 1520 px changed the desktop grid to 1440 px and did not affect tablet or mobile.
- Checked desktop hover and focus, 300 ms transitions, scale 1.03, Enter, Space, Escape, 130 px of actual description scrolling, mobile tap and reduced motion in Chrome.
- `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (192 passed, 0 failed), `bun run build`, and `git diff --check` all passed. Dedicated test page preview returned HTTP 404; saving and reopening a test draft was not verified. No existing content was saved or published.
