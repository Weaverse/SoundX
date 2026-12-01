# Work log

## 2026-11-28 — Content width and Vertical padding

Added the two approved section-level Layout controls to Collection, Articles, Image Hotspot, and Countdown. Width affects each content frame; it does not move the background. Fixed follows Theme Page width. Vertical padding replaces only the outside spacing around content, including the Countdown bar's compact frame padding. The full-width Countdown keeps its media full bleed and its offer's internal padding; selected vertical spacing surrounds the media inside the existing dark background.

Compared the original and updated code in separate Chromium fixtures with the same SDK preset data. All 90 layout/viewport/state comparisons matched for preset, missing fields, and reset. At 1728/834/430px, these usable frame widths and vertical pads (per side unless written top/bottom) were unchanged:

| Layout | Width (px) | Vertical pad (px) |
| --- | --- | --- |
| Collection — Banner in grid / Collection tabs | 1320 / 786 / 390 | 80 / 56 / 48 |
| Collection — Banner beside products | 1320 / 770 / 390 | 80 / 64 / 48 |
| Articles — Grid | 1416 / 794 / 390 | 80 / 48 / 48 |
| Articles — Featured | 1416 / 794 / 390 | 80 / 40 / 40 |
| Image Hotspot — Image only | 1320 / 834 / 430 | 80 / 56 / 0 |
| Image Hotspot — Product slider | 1320 / 786 / 382 | 80 / 64 / (48 top, 40 bottom) |
| Countdown — Full-width banner | 1728 / 834 / 430 | 0 / 0 / 0 (outer; internal offer remains 40) |
| Countdown — Image beside | 1400 / 794 / 390 | 80 / 48 / 48 |
| Countdown — Bar | 1376 / 794 / 390 | 40 / 40 / 40 |

Verified 150 combinations of width, padding, page width and viewport. Fixed followed Page width at 1000, 1100, and 1400px. Hotspot scenes kept the original ratios and object-fit, with pin centers matching their device coordinates after width changes. Verified Collection keyboard tab navigation and independent product-pane scrolling, Articles carousel and square image geometry, hotspot pin/dot/swipe selection, and advancing Countdown bar digits in Chromium. Collection and hotspot used deterministic product fixtures for regression checks; no Shopify data was changed.

In authenticated Weaverse Studio, added the four sections, checked both controls defaulted to Design default, changed the two settings in every section, saved the Home draft, and reopened with the same IDs and eight selected values. Removed only the four temporary QA sections, saved the restored draft, and confirmed they were gone after reload. Nothing was published.

Formatting, lint, typecheck with GraphQL validation, 163 tests, production build, and diff whitespace validation passed.
