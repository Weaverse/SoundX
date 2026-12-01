# Plan

1. Render Hover preview, Two image cards, and Background switch from a single section.
2. Register both schemas and the server loader. Revalidate the block when its collection picker changes.
3. Verify registration, HTML output, and Studio selection, outline, edits, and responsive interaction.
4. Use direct header and shared eyebrow blocks in the new preset, with a
   saved tree flag for existing flat settings. Keep text blocks out of the
   card list and marquee. Keep one Studio identity for the shared eyebrow.
5. Scope the per-item title color to Two image cards and preserve the
   placement-specific tokens when the override is cleared.

## Deferred

The Hover preview mobile design awaits designer confirmation. On desktop, leaving a hovered title restores the first collection and reverses the title transitions. Collection links use Shopify's published Online Store URL when available. The product count is omitted when a 250-product response has more pages.

## Files touched

- Collection List section, block, schema, loader, and stylesheet
- Shopify collection reader and Weaverse item revalidation route
- Weaverse registries and regression tests
