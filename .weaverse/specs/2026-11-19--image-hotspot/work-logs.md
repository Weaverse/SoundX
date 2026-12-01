# Work logs

## 2026-11-19 — Schema draft

Created image-hotspot parent schema (two layouts, desktop/mobile media, alt text, conditional product-card badge controls) and image-hotspot-item child schema (selected product, separate desktop/mobile X/Y percentage ranges). Defaults and presets align. No query, registration, renderer, quick-add or external-store changes made. Designer interaction confirmation remains pending.

Verification: Biome formatting, project lint and typecheck/GraphQL checks passed. The two existing Content Grid regression tests passed after the CSS correction. Schema Studio review and visual confirmation of the full-cover banner remain pending.

## 2026-11-19 — Presentation, data and registry implementation

Implemented full-image and image/product-slider layouts, desktop/mobile scene media, independent coordinate positioning and accessible 44px hotspot buttons using the local Figma icon. Added shared active-product context, hotspot/pagination selection, basic horizontal pointer-swipe card navigation and reduced-motion transitions. Reused ProductCard for live product information, Finish/color selection and image transitions. Quick-add actions and scenario-1 popovers were intentionally left unwired pending designer confirmation.

Added the product-by-handle query via a shared Storefront product fragment; extracted existing Collection formatting helpers unchanged to a server-only module for reuse. Registered the section and child schemas in the shared registry and added a server loader for hotspot children only. Added theme-owned accessible labels and extended registry fixtures.

Validation passed: format:check, lint, typecheck/GraphQL, all 61 tests and production build. Tests exercise the real Weaverse runtime to verify loaderData reaches the active product panel, alongside Studio identity/coordinate/mobile-source/empty-product assertions. A live read-only Shopify query returned SOUNDX Pulse Mini, $79.00 and two image-backed Finish choices. No browser verification is claimed for animation/swipe or Studio edit workflows. No commit performed.

## 2026-11-19 — Next Image fill parent correction

The user reported browser warnings about Image fill having a static parent. The direct parent was picture even though its outer scene/tile was already positioned. Added absolute inset-0 block classes to picture in Content Grid tiles and the Image Hotspot scene so the direct parent is positioned with explicit bounds. Mobile sources, outer Studio identity and image crop behavior remain intact.

## 2026-11-19 — Inline picture positioning

The user still observed the fill-parent warning after the CSS-class fix. Next checks computed parent positioning on image load. Replaced the picture positioning utilities with inline absolute/inset/display styles so the direct image parent is positioned before stylesheet application. Added assertions to the existing SSR image-source tests. Whether this was a stylesheet timing issue or stale browser output was not verified; browser confirmation remains pending.

## 2026-11-19 — Editable heading and section corners

Updated presentation from Figma node 1154:12011: optional merchant heading, 64px heading/content gap, desktop section spacing and 1320:698 image ratio. Added heading and enableRadius settings/defaults/presets; blank heading hides the header. The switch applies 8px clipping to the media/content wrapper in either layout and removes it when disabled. Existing hotspot selection behavior remains intact.

Verification: project formatting, lint, typecheck/GraphQL validation and all five Image Hotspot tests passed. Studio editing and visual browser verification remain pending. No commit performed.

## 2026-11-19 — Hotspot circle hover motion

Replaced the static inner white background with a pseudo-element that scales from 36px to the full 44px button on hover, using a 300ms ease-out curve in both directions. The icon stays centered and stationary. Keyboard focus receives the same expansion; disabled buttons do not animate, hover is limited to fine-pointer devices, and reduced-motion disables the transition. Biome check passed for the changed CSS. Visual browser verification remains pending.

## 2026-11-19 — Slower hover and soft highlight

Increased circle expansion and shadow transitions to 450ms and added a soft white glow on hover/keyboard focus. Exit transitions also use 450ms; reduced-motion remains respected. Changed CSS passed Biome check; browser visual review remains pending.

## 2026-11-19 — Final pre-commit verification

The user reported the section satisfactory and authorized a scoped commit. Format check, lint, typecheck/GraphQL validation, all 61 tests and production build passed; git diff --check passed. Reviewed section/data/registry diffs. Staging excludes unrelated Main/Discover Brands registry entries, preview, dependency, Text Block and Content Grid edits. Browser visual verification was performed by the user; no independent browser verification is claimed. Read-only checks of all 32 live product review badges returned zero reviews; no review data was created or modified. Quick-add/popover behavior remains deferred pending designer confirmation.

## 2026-11-27 — Responsive layouts and editable Heading

Compared the extracted photo fills from Figma frames `1154:12011`, `1569:16342`, `1582:17281`, `1650:17383`, `1664:20905`, and `1671:20632`. All six raw PNGs are byte-identical to `/sections/image-with-text/speaker.png` (`f0d56e45f15c87c6c13ad1bc22659f362169f5bee8bee48ad85d26b7ee67fa44`). The frames differ in crop and pin placement, not the source asset. The Image only frame exports include clipping, so the section reuses the original pin-free photo and controls cropping and corners in CSS.

The shared preset creates a Heading and two hotspot items. The preset pin roles survive reordering and supply layout- and viewport-specific coordinates only where a merchant has not set an override. Legacy flat headings and authored media remain supported. The product panel changes are scoped to this section.

The SDK Section Preview was verified with the registered schemas. Local browsers covered both layouts at 1728, 834, and 430 px, and the SDK fixture covered heading edits and deletion across reload, layout changes, pin order and selection, mouse, keyboard, touch swipe, and reduced motion. The live Studio inspector, drag-and-drop, product picker and save/reopen were not exercised.

## 2026-11-28 — Content width and Vertical padding

Added both controls to Layout for Image only and Image with product slider. Kept the legacy geometry, including the slider's asymmetric mobile padding. Verified source crop, scene ratios, pin placement after width changes, pin/dot/swipe interaction, and persistence in Studio. See the [layout verification log](../2026-11-28--four-section-layout-controls/work-logs.md).
