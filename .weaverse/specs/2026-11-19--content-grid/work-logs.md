# Work logs

## 2026-11-19 — Approved schemas

Created content-grid/schema.ts with the reviewed content-grid and content-grid-item schema declarations. Preserved reviewed setting names, defaults, presets, banner visibility conditions and hover duration range. Kept the promotion banner in the parent settings; child blocks represent image tiles. No registry, loader or rendering changes were made.

Verification: Biome formatting and scoped lint passed. Project typecheck, including GraphQL validation, passed. Studio verification is deferred until render modules and registry entries exist.

## 2026-11-19 — Presentation and registration

Implemented the section and image-tile presentation modules and scoped CSS. Added responsive picture sources, tile-wide links, merchant alt text, image placeholders, desktop zoom controls and reduced-motion support. Promotion content uses the shared Button and hides below the desktop breakpoint. Registered both schemas/components through the existing shared schema/client registry; no data loaders added. Updated server-registry fixture expectations and added Studio root/prop-filtering, image fallback, link and banner visibility regression coverage.

Verification so far: typecheck/GraphQL passed; full test suite passed (56 tests); lint passed after removing an unnecessary important style. Native Chrome was in active use and repeatedly changed during read-only visual-check navigation; no successful browser verification is claimed. Temporary local visual-check routes were removed. No external Studio content changes or commit performed.

## 2026-11-19 — Pre-commit review after user testing

User reported completing their test and requested a further check before committing. Re-read presentation code, responsive styling, shared Button wiring and identity filtering. Format check, lint, typecheck/GraphQL and the full suite (56 tests) passed. Production build passed again. Native Chrome inspection confirmed the existing mobile Content Grid renders authored links and four image tiles. Selecting the Soundbars block in the Studio outline opened its correct image/content/link settings and displayed the section in the mobile preview. No authored content was changed. Current test page has four tiles, rather than the five-tile Figma composition; no extra tiles were added. Exhaustive edit/reorder, separate desktop hover and tablet checks were not performed during this pass. No staging or commit performed for this review-only request.

## 2026-11-19 — Content Grid commit authorized

User explicitly requested committing this section after the final checks. Stage only Content Grid modules/schema, tests, spec and the relevant registry/fixture lines. Preserve unrelated work in the working tree. Existing final verification remains applicable; no presentation code changed after those checks.

## 2026-11-19 — Designer banner background correction

Per designer feedback relayed by the user, changed the promotion image from a half-width contained cutout to an absolute full-tile cover image. Existing banner content remains above the image; mobile hiding is unchanged. This follow-up is not committed.

## 2026-11-19 — Next Image fill parent correction

The user reported browser warnings about Image fill having a static parent. The direct parent was picture even though its outer scene/tile was already positioned. Added absolute inset-0 block classes to picture in Content Grid tiles and the Image Hotspot scene so the direct parent is positioned with explicit bounds. Mobile sources, outer Studio identity and image crop behavior remain intact.

## 2026-11-19 — Inline picture positioning

The user still observed the fill-parent warning after the CSS-class fix. Next checks computed parent positioning on image load. Replaced the picture positioning utilities with inline absolute/inset/display styles so the direct image parent is positioned before stylesheet application. Added assertions to the existing SSR image-source tests. Whether this was a stylesheet timing issue or stale browser output was not verified; browser confirmation remains pending.

## 2026-11-25 — Approved responsive layout

Applied the shared Page width, horizontal insets, gutters and H4 heading. Added the two-column tablet layout and preserved the single-column mobile layout. The desktop rows retain the approved 472:824 split and the banner fills the remainder of its row. For narrow desktop containers, reduced the banner inset and content gap to 12 px, allowed the CTA label to wrap and made oversized banner copy scrollable. The desktop breakpoint remains 1024 px. Preset assets, copy, blank CTA URLs, child order and zoom behavior were preserved.

Calculated values at the default Page width (unverified in Chrome): 1728 px gives a 1400 px container and a 1320 px grid, with the approved desktop tracks; 1024 px gives a 944 px grid and approximately 335/585/226 px narrow, wide and banner tracks. At 834 px the tracks are 385 px and the section is 1104 px high. At 430 px the track is 390 px and the default section is 1088 px high. Checked the dimensions and presence of the five preset images and the banner asset. Centered cover remains in use; visual crop comparison is pending.

Scoped Biome format/lint, project typecheck with GraphQL validation, three Content Grid tests and git diff --check passed. Chrome headless exited at launch and computer access to the existing Chrome session was denied. A standalone fixture is available at /tmp/soundx-content-grid-qa/index.html with real section components, the compiled global styles, live section CSS, and local Next Image and Link adapters. Query parameters: links=1, banner=0, cards=3 or cards=7, pageWidth=1200, studio=1, duration=650 and report=1. Browser measurements, banner text and CTA fit at 1024 px, visual crop, mouse/touch/keyboard behavior, actual navigation and Studio outline/editing remain pending. The Figma motion prototype remains unverified. No Studio data changes, commit or push were made.

Follow-up Chrome verification with the real components and CSS in a standalone fixture confirmed the approved geometry: at 1728px the 1400px container produced a 1320px grid and a 328px banner; at 834px the two 385px columns produced a 1104px section; and at 430px the 390px single column produced a 1088px section. At 1024px the 225.89px banner showed its default heading, description and CTA without clipping with and without a CTA URL. Disabling the banner, rendering three and seven cards, and overriding Page width to 1200px produced no horizontal overflow. The five card images and desktop banner loaded and used centered cover; no pixel comparison with Figma was performed.

Mouse hover and keyboard focus preserved 1.04× zoom at 1728px and 834px, with a 500ms default and a verified 650ms override. Reduced motion removed the zoom transition. Desktop clicks on both CTAs and simulated taps on a card at 834px and 430px reached their sample destinations in the fixture. Studio-mode fixture rendering showed the preview label and disabled URL-less banner button; live Studio editing, real storefront destinations and Figma Prototype remain unverified.

Independent verification used a temporary Next.js route on the isolated Content Grid snapshot. Chrome confirmed the approved layouts at 1728px, 834px and 430px, and the banner fit at 1024px with blank and configured URLs. Preset images loaded, sample CTA links and card taps reached their destinations, and mouse hover, the 650ms duration override and reduced motion passed. Three- and seven-card configurations with the banner disabled and a 1200px Page width did not overflow. The isolated snapshot passed format, lint, typecheck with GraphQL validation, all 75 tests, the production build and the diff check. Published rendering and live Studio editing were not verified in this pass.

## 2026-11-27 — Studio header blocks

Added Heading and View all link ahead of the five unchanged tile presets.
The renderer retains the first header element, routes the new blocks inside
it, and preserves tile position and order. Customized and intentionally blank
legacy fields remain editable without migration.

The SDK tests verified seven direct items, edited and deleted header leaves
after reopening, reordered tile IDs, and legacy settings. Chromium at 1728 px
confirmed identical tile bounds with the desktop promotion on and off. The
production Section Preview rendered the new header blocks and five tiles
without a page error. Format, lint, typecheck, GraphQL, production build and
all 115 tests passed. Add section, selection and outline, drag and drop,
and save/reopen in live Studio remain unverified. No Studio data was changed.

Removed the Promotion banner heading level selector from Studio while
keeping the renderer compatible with a heading level already saved. The
main and tile heading controls, tile text color, and presets were preserved.
Format, lint, typecheck with GraphQL validation, 13 Content Grid and
registry tests, and the diff check passed. Live Studio remains unverified.
