# Work log

## 2026-11-29

- Read repository instructions, installed Next.js client and Image guidance, the SDK preview and item renderer, and the approved design context from the supplied review log.
- Added the three layouts, flat schema presets, local source assets, Studio identity forwarding, and native scrolling with measured desktop phrase playback.
- Verified both local PNG copies against the supplied PNG SHA-256 values and compared the five copied SVGs byte for byte. All five SVGs have a 32×32 viewBox.
- Added SDK fixture coverage for preset overrides, layout rendering, order and identity, and intentionally cleared settings. Added the new IDs to the existing server registry fixture.
- Formatted only the touched code and fixture files with Biome. Reviewed the scoped diff and ran `git diff --check` on the shared files touched by this change.
- Automated checks and browser verification remain pending with the parent. The approved M3 text contrast is 2.11:1.

## 2026-11-29 — Verification and draft restoration

- Matched the Figma image-layer crop in Chromium. M1 measured 1728×972, 834×469.125 and 430×241.875; the foreground measured 962.98×722.23, 460×345 and 259.98×194.98 with 16/20/20 px radii. The default foreground fits by width and stretches vertically on tablet/mobile, while desktop and custom positions use cover. The default overlays were 0% on desktop and 19%/20% on smaller viewports; a custom tint preserved both opacities.
- M2 measured 132.8/128.09/128.09 px tall with 40 px padding per side. M3 measured 136/136/120/120 px at 1728/834/375/430 px with 40/40/32/32 px padding, 56 px chips, 32 px glyphs and 40/16 px gaps. M3 tablet uses the approved proposal, not a Figma frame. None of the ten viewport cases introduced page-level overflow.
- In a local storefront payload in Chromium, the M1 short-phrase sample moved at about 438 px/s, including two wraps; M2 short and long phrases both measured about 145 px/s. The underlying rates are 430.6 and 144 px/s. Verified clone coverage and inert/hidden repeats with no Studio IDs, no motion on hover or focus, explicit Pause persistence, Play via Enter, keyboard panning, resize, reduced motion, touch scrolling, and missing images/children. The native SDK Section Preview was static. Image Banner · Centered retained the same phrase, 10 s linear loop and 60/19 px bottom offsets.
- In authenticated Studio using the actual localhost homepage, Add section offered only the Scrolling Text parent. It inserted one Phrase and five Icon items; the child Add item picker offered both types. Selected an icon on canvas, edited Phrase and icon text, switched layouts, dragged an item, deleted another, and verified the saved draft after reopening. Removed only the temporary section, saved, and confirmed all 25 original section IDs and order after another reload. Nothing was published.
- `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (179 passed), `bun run build` (isolated copy) and `git diff --check` passed. The throwaway local browser route was removed. No commit or push.
