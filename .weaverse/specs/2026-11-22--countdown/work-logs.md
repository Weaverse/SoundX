# Work logs

## 2026-11-22

Implemented the reviewed Countdown schema and registered it on the server and client. The placeholder carries Studio identity in design mode.

Passed format, lint, typecheck, GraphQL validation, all 74 tests, and the diff check. Verified that all 11 settings have defaults, the date input is a datepicker, and both image settings are hidden for the bar layout. Direct Studio inspection remains pending.

Implemented the three responsive layouts with the original Figma images, the shared Button and the campaign clock. The three soundbar exports were byte-identical. Weaverse documents the datepicker as a millisecond timestamp, so the deadline uses the UTC calendar date from that value and applies the merchant's separate clock time and time zone. The clock folds days into hours in the banner and split layouts, catches up on page return, and stops at zero.

Passed format, lint, typecheck, GraphQL validation, all 78 tests, and the diff check. A local Chrome component fixture verified responsive geometry and clock expiration at 1440px, 375px, and 320px. The completed preview was not tested in live Studio.

## 2026-11-28 — Content width and Vertical padding

Added both controls for all three layouts. Fixed caps the offer without narrowing the full-width banner background. Design default preserves the bar's 40px frame padding. Verified the clock progresses and both setting values persist in Studio. See the [layout verification log](../2026-11-28--four-section-layout-controls/work-logs.md).

## 2026-11-28 — Nine-frame responsive review and content blocks

Completed the existing Countdown implementation and retained its client/server registry entries. The shared preset contains Heading, Timer, Paragraph, and Button. The legacy opt-out preserves the original stored media, campaign schedule, and copy; removing Timer does not stop expiration. A cleared block color follows the current design's default; legacy colors and all bar colors continue using theme tokens.

Measured the three SDK-preset layouts in Chromium at 1728, 834, and 430 px. The banner measured 1728 × 972, 834 × 469.13, and 430 × 430, with three tiles at all widths by design. The split layout used 648 × 628 columns with a 24 px gap at desktop, two 393 px columns at tablet, and a 390 × 240 image on mobile. Split timer tiles shrink to 107/106 px at tablet/mobile to retain the 24 px panel inset. The bar measured 237, 322.59, and 337.19 px tall; it has a 1320 px desktop frame and 97.5 px timer columns on mobile.

Verified heading tags and computed typography, copy overrides and theme fallback, custom image sources, fixed page width and independent vertical padding, block reordering, empty content, live ticks, and both expiration modes. Automated tests covered ambiguous and missing DST times. In authenticated Studio, a temporary Home draft section showed all four preset children. Selected Timer on the canvas and verified it appeared under Add item after removal. Saved and reopened the draft with the same section ID and no Timer, switched all three layouts with the remaining child IDs unchanged, then removed the temporary section and verified the restored draft after reload. Nothing was published.

Formatting, lint, typecheck and GraphQL validation, 167 tests, production build, and diff whitespace validation passed. The production build used an isolated source copy because another process held the worktree's build lock.
