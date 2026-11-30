# FAQ work log

## 2026-11-29

- Read the root and Weaverse maintainer guidance, installed Next.js client and server boundary guide, Accordion, and the shared layout, heading, and Studio identity helpers.
- Confirmed the installed SDK carries flat preset child values into section previews. The FAQ uses explicit authored child references to handle a cleared list even when legacy child IDs remain.
- Registered and implemented the FAQ with local styling and exact headset and chevron paths. Rotating the exported down-chevron 180 degrees reproduces the up-chevron geometry.
- Ran the focused FAQ, registry and server fixture tests with Bun. All 22 passed. Scoped Biome formatting and lint passed. The separate import organization check reports a pre-existing Articles import ordering issue in the shared registry.
- Measured the full preset in Chromium: the card was 1400×655.17 px at 1728 px, 786×891.86 px at 834 px, and 390×1108.91 px at 430 px. Verified the 767/768 and 1023/1024 breakpoints, the 1440 px width cap, an 8 px minimum indicator gap, and long H1 copy at 320 px without page overflow.
- Verified heading tags and computed typography for H1–H6 on both the intro and the question button, overrides and desktop theme color, vertical padding, mouse and keyboard toggling, touch, focus outline, and reduced motion. In normal page rendering with saved preset data, blank pairs and opted-out samples stayed out of the DOM. Explicit opt-in exposed the authored support and Q4; the intro remained without eligible questions.
- Confirmed that native SDK Section Preview and the live Add section flow both show nine blocks and open Q4. On the unsaved Home canvas, edited an answer and heading level, toggled visibility, dragged Q4 while open, and deleted it without leaving a stale active ID. Fixed a live Add item bug: the SDK can append within the same child array, so the FAQ now refreshes its row subscriptions from the SDK's rendered children. Retested Add item, selecting the new blank row, editing and deleting it. Reloaded Home without saving and confirmed all 211 original instance IDs in their original order.
- Saving and reopening in Studio was not verified. The dedicated test page preview returned HTTP 404; existing Home was not saved or published.
- Final checks passed: `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (189 passed, 0 failed), `bun run build`, and `git diff --check`.
