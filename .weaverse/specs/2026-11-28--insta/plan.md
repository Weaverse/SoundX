# Insta implementation plan

1. Add the section schema, flat Heading/Follow link/Image item presets, and registry entries. Use the existing four SoundX image assets and keep all optional URLs and credits empty.
2. Render the authored tiles and the optional text link, keeping Studio identity only on real blocks. Keep the rail manually scrollable when not playing; measure actual overflow and the cycle length rather than assuming four items.
3. Implement the desktop loop, pause/hover/focus rules, and touch-safe credit chip. Use existing Heading level, Button, and responsive image patterns.
4. Verify real layout and interaction in Chromium at 1728/834/430 px and a narrow mobile width. Verify the SDK Section Preview, the authored storefront composition, and a temporary Studio draft round trip. Remove the temporary section without publishing.
5. Run format, lint, type/GraphQL validation, tests, a production build, and diff whitespace validation. Record results and remaining limitations in the work log.

## Deferred

Instagram OAuth/API access, embeds, and dynamic feeds are outside the approved scope. No new Content width, Items gap, Aspect ratio, or Section height controls.

## Files touched

- `src/sections/insta/`
- The client and server schema registries and section strings under `src/lib/`
- Focused Insta rendering/registration tests and the shared server registry fixture
- This spec and the associated work log
