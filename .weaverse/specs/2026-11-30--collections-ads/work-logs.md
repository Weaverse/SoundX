# Work log

## 2026-11-30

- Codex added the standalone Ads section and the scope-limited Studio loader route. The existing Collection Directory, theme configuration, and storefront composition were not rewritten. The speaker asset SHA-1 matched the Figma source (`bdb18f48c50cd912602a6b29983650ef9a691f0b`).
- Local Chromium Section Preview rendered three preset cards with inactive actions. At Design default Page width, the isolated browser fixture matched 618/339/339 × 400 px at 1728, 786/383/383 × 430 px at 834, and 382 × 430 px at 430. The live preview also respected the merchant's 1480 px cap. Mobile measured 64 px from the Directory grid to the first banner. Long copy grew without horizontal overflow; 0, 1, 2, and 4 items, reorder, and the missing image all behaved as expected.
- A real Accessories selection resolved by ID despite a stale draft handle. Empty and unavailable collections had no storefront link. Focus was visible, hover used 400 ms ease-out, and reduced motion removed the transition. The existing detail URL returned 404.
- In real Studio, used Add section and Add item, selected a banner on the canvas, edited its heading, selected Accessories and saw the link update before saving, reordered by the drag grip, and removed the added item. Reload confirmed the temporary Ads section was gone and the existing Directory remained. No drafts were saved or published.
- Existing merchant Text inverse rendered white. Approximate low contrast sampled by rendered text: Blue diamond heading/description 2.46–2.49:1; Beige diamond 2.13–2.23:1. These fall short of WCAG AA for both the 31 px heading and 14 px copy. Left the original gradients unchanged and captured browser evidence for the darkening decision.
- Format, lint, TypeScript/GraphQL, all 46 tests, isolated production build, and whitespace checks passed.

### Layout inspector controls

- Added Content width (Fixed / Full width), Rounded corners (on), and Hover zoom (off) without changing preset children, Shopify links, or Vertical padding. Authored sections omitting all three fields retain the original layout.
- Chromium verified the original and full widths at 1728 / 834 / 430 px. With Page width 1400 px, the outer width was 1400 → 1728 px on desktop and unchanged at 834 / 430 px. The existing 1480 px cap, 32/24 px insets, item order, and no-overflow behavior were verified. Cards changed from 16 px to 0 px; the configured CTA radius stayed 14 px.
- The optional effect follows SoundX Collection List's 1.05 scale over 300 ms ease. Photo and both SVG backgrounds scaled without moving card content, CTA, or overlay. Touch emulation and reduced motion disabled the zoom. Captured local comparison images.
- In real Studio, all three controls updated the temporary section on the canvas; Fixed 1480 px expanded to the 1943 px canvas width, all card radii switched to 0, and hover reached scale 1.05. Reload discarded the unsaved test and kept the pre-existing Ads section.
- Format, lint, TypeScript/GraphQL, 46 tests, isolated production build, and whitespace checks passed. The previously recorded gradient contrast decision is unchanged.
