# Implementation plan

1. Reuse SoundX's Content width and Vertical padding options. Check section-level ownership against Pilot Blogs, Hotspots, and Countdown, and Forward Featured Products and Article Feed.
2. Apply width to each outer content frame and vertical padding around content. Preserve Design default and missing field behavior at each breakpoint without changing loader or interaction code.
3. Compare the original and updated renderers with the same SDK preset data at 1728, 834, and 430px. Check every selection, reset, and Fixed with different theme Page width values. Exercise tabs, split scroll, the article carousel, hotspot coordinates and slide controls, and the Countdown clock.
4. In Studio, add temporary sections, change the two controls, save and reopen the draft, then remove the QA sections and restore the draft. Run all requested repository checks.

## Files touched

- `src/sections/section-layout.ts`
- `src/sections/{collection,articles,image-hotspot,countdown}/` — schemas, renderers, and relevant CSS
- Work logs for the four sections and this follow-up

## Deferred

Do not add aspect ratio, height, grid spacing, or other layout controls this round. No Shopify or published Studio state changes.
