# Map work log

## 2026-11-29

- Read SoundX guidance, the installed Next.js client-boundary guide, Pilot's Map section, and Forward's layout settings.
- Implemented the Map schemas, registered the renderers, and wired the trimmed address and editor blank state. Added local styles and SDK rendering tests.
- Browser, Studio, and repository verification pending. No tests, builds, or checks were run during implementation.

## 2026-11-29 — Verification

- Chromium measured Map heights of 770 / 625.5 / 625.5 px at 1728 / 834 / 430 px. Cards measured 420 × 338.88 / 420 × 419.09 / 376 × 419.09 px, inset 112/63, 22/39, and 17/20 px from the left/top respectively. At 375 px with a 12-line schedule the card was 341 px wide; the section grew to about 2219 px with no horizontal page overflow. The shared Button measured about 135 × 49 px.
- Checked 40/50/60 svh at a 1050 px viewport, the three alignments, H5 typography, the scoped 400 ms CTA hover, keyboard focus and reduced motion. A two-finger gesture at 430 px moved Google's rendered longitude from -122.34928 to -122.35153. When Google was blocked, the card and Directions remained. Checked whitespace, a wrong address with accents and `&/#`, and the independent native SDK preview's four blocks with no iframe.
- In the authenticated Studio, Add section offered only Map. Selected Heading on the canvas; Add item offered exactly the four permitted types once slots were empty. Removing Address kept Seattle in both the iframe and Directions. Clearing the section address removed the iframe and disabled the CTA.
- Studio Inspector triggered 22 Google requests on a typed Seattle address before debounce. The 250 ms Studio-only debounce reduced this to one without delaying the displayed address or CTA.
- Verified the actual Google embed before saving using loaded `/maps/vt` tiles and Google's resolved camera coordinates at zoom 17: CN Tower, Toronto `(43.6425662, -79.3870568)` to Space Needle, Seattle `(47.6205063, -122.3492774)`. The displayed address and Directions `destination` both changed to Seattle before Save. Reopened the saved draft and observed Seattle tiles and coordinates again. Removed only the temporary test section, saved, and confirmed the same 26 original section IDs and order after reload. Nothing was published.
- `bun run format:check`, `bun run lint`, `bun run typecheck` (including GraphQL), `bun run test` (181 passed), `bun run build` (isolated copy without the scratch route), and `git diff --check` passed. No commit or push.
