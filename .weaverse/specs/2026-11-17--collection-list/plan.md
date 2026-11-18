# Plan

1. Render Hover preview, Two image cards, and Background switch from a single section.
2. Register both schemas and the server loader. Revalidate the block when its collection picker changes.
3. Verify registration, HTML output, and Studio selection, outline, edits, and responsive interaction.

## Deferred

The Hover preview mobile design awaits designer confirmation. On desktop, leaving a hovered title restores the first collection and reverses the title transitions. Collection links use Shopify's published Online Store URL when available. The product count is omitted when a 250-product response has more pages.

## Files touched

- Collection List section, block, schema, loader, and stylesheet
- Shopify collection reader and Weaverse item revalidation route
- Weaverse registries and regression tests
