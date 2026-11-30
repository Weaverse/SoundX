# Plan

1. Separate hover and motion rules from desktop layout rules. Detect mouse input for Collection List and Highlight from actual pointer events and keep existing layout breakpoints.
2. Follow configured Collection List links on the first click or tap. Keep touch disclosure on Highlight Technology cards.
3. Apply shared theme text, surface, border, and radius tokens. Add configurable section palette values where the design uses distinct accents or promotion colors.
4. Keep the explicit radius controls in Image with Text and Video. Preserve Shop Pay brand colors, merchant-supplied swatches and artwork, and circular control geometry.
5. Verify the code and inspect representative tablet input and theme overrides in a browser.

## Deferred

Merchant Studio review and final Countdown acceptance are pending before the requested commit.

## Files touched

- src/app/globals.css
- src/components/ui/product-card.tsx
- src/lib/weaverse/settings/colors.ts
- src/lib/weaverse/settings/layout.ts
- src/lib/weaverse/theme-styles.tsx
- src/sections/
- tests/fixtures/theme-styles.mjs
