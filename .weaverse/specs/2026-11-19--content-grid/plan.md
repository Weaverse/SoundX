# Plan

1. Read desktop/mobile Figma and agree on the section structure — done.
2. Implement the approved parent and child schemas — done.
3. Build presentation components, responsive layout and the shared Button integration — implemented.
4. Register client components and shared schemas — implemented; server registry derives the shared list without new loaders.
5. Automated checks and user testing passed. Studio mobile render and outline selection verified; exhaustive editing/reordering and tablet/desktop hover verification remain pending.
6. Add Heading and View all link directly to the preset, followed by the
   original five tiles. Route the two header leaves into the existing header
   without changing the grid children used for desktop sizing.
7. Preserve the editable legacy header settings until the saved
   `useContentBlocks` flag enables the block tree. Check SDK preview, edited
   and deleted blocks, reordered tiles, and desktop sizing with the banner on
   and off. Check Add section, selection, outlines, and persistence in Studio.

## Files touched

- src/sections/content-grid/{schema.ts,index.tsx,content-grid-item.tsx,content-grid.css}
- src/lib/weaverse/{components.ts,section-schemas.ts}
- tests/{content-grid.test.ts,fixtures/weaverse-server.mjs}
- This spec folder.

## Deferred behavior

No Shopify loader is needed for the approved merchant-authored image and link settings. The renderer will use the desktop image when no mobile image is supplied. Tile slot layout, desktop-only hover and mobile banner hiding belong to the presentation layer. No commit or external writes are authorized for this schema step.

## Implementation notes

The five-tile desktop composition follows the Figma row proportions using a fluid wrapping layout: heading + wide tile; wide tile + narrow tile; two narrow tiles + promotion. Tile heights are 320px on desktop and 152px below 1024px. Mobile/tablet stack tiles in authored order and hide the promotion. Desktop-only hover uses a subtle scale of 1.04 and the authored duration; reduced-motion disables it. A missing mobile image falls back to the desktop image. Missing links render noninteractive tiles; a banner button without a URL is disabled.

More than five authored tiles wrap into additional desktop rows; this has not been reviewed as another design variant. Images remain merchant supplied; no stock/Figma image is embedded as fallback content. Native Chrome interaction was interrupted by the user's active browser navigation, so final responsive screenshots and Studio selection/outline/editing remain pending.
