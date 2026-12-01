# Insta work log

## 2026-11-28 — Implementation and verification

Implemented one merchant-authored Insta layout. The flat preset has Heading, Follow link, and four photos, using the existing SoundX assets that match all three Figma frames by SHA-256. URL and credit defaults are blank, and deleted blocks or cleared assets are not restored. The client registers the renderers and the shared schema list feeds the server registry without a loader. Copied the Instagram path exactly from Figma `1612:17770`; the author can change its default `#6F4477` stroke via the section inspector. Reused the shared Button, Heading level helper, outer padding options, and responsive Next Image pattern.

With Theme Page width set to the 1400 px reference, Chromium measured:

| Viewport | Rail width | Visible tiles | Tile dimensions | Outer padding per side | Header-to-rail |
| --- | ---: | --- | --- | ---: | ---: |
| 1728 | 1336 | 3 full + 274 px | 338 × 338 | 80 | 64 |
| 834 | 810 | 2 full + 102 px | 338 × 338 | 56 | 48 |
| 430 | 410 | 1 full + 56 px | 338 × 338 | 48 | 64 |
| 320 | 300 | 1 full | 300 × 300 | 48 | 64 |

The 430 px Heading uses two natural H4 lines, with no hard-coded break. Checked long H1 text, the 16 px gaps, image crop and clipped edges, and zero page-level horizontal overflow. The real Studio project's Page width is 2000 px, so the 1480 px cap yields a 1416 px usable rail; the four default photos fit and do not autoplay at that width setting.

In Chromium with the actual Next.js and Weaverse components, checked the 1416 px seam, 1062 px with three photos and overflow, no autoplay with no overflow or one photo, transient hover/focus, persistent Pause, native horizontal scroll while paused, Play, keyboard access to all four canonical links, and absence of copied IDs/Tab stops. Verified the chip from -43 px to 14 px in 300 ms ease-out, its exact SVG path and color, blank credit, immediate reduced-motion feedback, native mobile swipe and tap without sticky hover. Confirmed blank Follow URL and missing images are omitted from the storefront composition, while SDK Section Preview keeps the inactive label and selectable photo placeholders. The native SDK Section Preview returned six children and no autoplay.

In authenticated Studio, Add section offered Insta, Add item offered Photo, and a temporary section inserted all six children. Replaced an image with an existing library image, edited a separate photo's URL and credit, dragged the replaced photo to first, deleted a photo, and verified the values, order, and deletion after saving and reopening the draft. Removed only the temporary section and confirmed the other nine section IDs and order exactly matched the initial draft. No publish or external Instagram test was performed.

`bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (177 passed), `bun run build` (isolated worktree copy) and `git diff --check` passed. The storefront was exercised locally, not published or deployed. No commit or push.
