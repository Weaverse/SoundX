# Implementation plan

1. Register `rich-text`, `rich-text--heading`, and `rich-text--paragraph`. Keep the existing `text-block` independent. Render only authored children in their saved order, with Studio identity attributes on the rendered elements.
2. Apply the approved responsive widths, fixed spacing, shared text color, and the heading-level helper. Use the supplied Diamond geometry in a scalable SVG; a solid Background color replaces it rather than compositing underneath.
3. Verify the installed SDK preset and registry, then test Add section, Add item, canvas selection, edits, ordering, and deletion across a Studio draft reload. Measure the section in the three supplied viewports and run the repository checks.

## Deferred

Default contrast is retained to match the approved Figma frames. A darker fill or a design-token change needs designer approval; see the work log. Do not publish from QA.

## Files touched

- `src/sections/rich-text/{index.tsx,blocks.tsx,schema.ts}`
- `public/sections/rich-text/diamond.svg`
- `src/lib/weaverse/{components.ts,section-schemas.ts}`
- `tests/rich-text.test.ts`
- `tests/fixtures/weaverse-server.mjs`
