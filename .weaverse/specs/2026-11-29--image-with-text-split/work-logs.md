# Work logs

## 2026-11-29

- Confirmed the working branch was `feat/homepage-sections`. Read both repository guidance files, the installed Next.js client and responsive image guidance, SDK Preview implementation, Pilot's Image with Text, and Forward's Page Origin.
- Inspected all three Figma references and confirmed the existing speaker asset is 1254 × 1254px.
- Added Split, its flat presets, registry entries, exact server registry expectations, and focused SDK render tests. The width cap follows the theme setting up to 1480px. Desktop minimum card height scales to 640px and allows the copy to grow the card.
- Formatted only the new code and test files with Biome. Tests, lint, build, and browser QA are pending with the parent. Studio Add section and the published and draft legacy views also remain to verify.

## 2026-11-29 — Verification

- Chromium with the Figma paragraph, a configured CTA, and Theme Page width 1400px measured a 1320 × 640px card at 1728px (two 660px columns), a 786 × 434.09px card at 834px (two 393px columns), and a 390 × 674.09px card at 430px (434.09px copy above a 390 × 240px photo). Outer padding was 80/64/48px, card radius 16px, CTA 163.78 × 49px. Fixed a Tailwind breakpoint-unit ordering bug that let tablet insets override desktop; verified 40px desktop outer inset and 64px copy inset after the fix.
- Long copy grew the card at 1024, 1280, 1440 and 320px without horizontal page overflow. Verified each of H1–H6 renders the matching tag, font size, line height and weight at 1728, 834, and 430px. Small outer padding applied 32/24/16px; a theme width of 1600px capped the wrapper at 1480px. Verified the mobile replacement loaded at 430px while a deliberately blank alt remained blank. The local theme's saved Text subtle value was #88847F rather than Figma's #A5A2A7; no theme settings were changed.
- The native SDK Section Preview created the five named blocks in order and showed the disabled CTA with no link. The storefront render fixture omitted the blank CTA and gave deleted-image copy the full card width. In Chrome, the configured CTA used the theme's default #262627 and hovered to #161616 with a 400ms ease-out transition. Keyboard focus showed a solid 2px outline; reduced motion disabled the transition.
- Authenticated Studio Add section inserted five children; the only new top-level entry was Image with Text · Split. Verified selection from the canvas on all five children including a blank CTA. Edited and persisted H5, dragged Paragraph to first, removed Image, saved, and reopened the draft with the same child IDs in their authored order and no image. Add item let the merchant reinsert Image in the vacant slot; it was selectable on the canvas. Then removed only the temporary QA section, saved, and reopened. All 170 original rendered Home item IDs and types matched the initial draft in order. The three legacy Stories and their saved heading/image pairs also rendered on local Home from published data. Nothing published.
- Final `bun run format:check`, `bun run lint`, `bun run typecheck` (TypeScript and GraphQL), `bun run test` (184 passed), `bun run build`, and `git diff --check` passed. Build and typecheck ran in an isolated copy without the browser measurement route. No commit or push.

## 2026-11-30

- Renamed the Studio section title to Image with Text and updated the registry
  test expectation. The saved section type remains `image-with-text-split`.
