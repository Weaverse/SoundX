# Implementation plan

1. Define the Collection section and Collection tab schemas with layout-specific inputs.
2. Resolve catalog data on the server through loaders for the section and its tabs.
3. Register both schemas and their loaders in the Weaverse server registry.
4. Reuse ProductCard and implement the three responsive layouts. Use the desktop banner image when the mobile image is empty. Use the collection title when the custom tab label is empty and select the first tab initially. Move the schemas into the shared list when registering the client renderers.
5. Verify all six design frames and test Studio selection, editing, and revalidation.

## Studio content blocks — 2026-11-27

1. Add one flat preset for the three layouts; keep the banner copy, media, and
   CTA together in one Banner block. Keep resource pickers and loaders on the
   section and its existing tab blocks.
2. Use the same Heading level behavior as Video for the section and banner:
   one setting controls the tag and typography. Keep responsive defaults,
   preserve legacy content, and treat deleted content blocks as absent.
3. Verify SDK preview, legacy rendering, layout switches with authored content,
   deleted blocks after reopening, and default typography in all three
   layouts. Review actual Studio Add section, outline, reordering, and
   picker revalidation before publishing.

The Studio block changes add `src/sections/collection/blocks.tsx` and update
the section, tab renderer, schema, registry, and Collection tests. They do not
change the Shopify loaders, Product Card, or responsive CSS.

## Deferred decisions

The split banner scrolls with the page on mobile pending design confirmation. Studio editing and selection still need a live browser review. Product cards use the Shopify Online Store URL when supplied. A SoundX product detail route, product actions, reviews, and swatches are outside the current data contract.

## Files touched

- `src/sections/collection/schema.ts`
- `src/sections/collection/loader.ts`
- `src/sections/collection/index.tsx`
- `src/sections/collection/collection-tab.tsx`
- `src/sections/collection/collection.css`
- `src/sections/collection/products.tsx`
- `src/components/ui/product-card.tsx`
- `src/lib/i18n/static-content.ts`
- `src/lib/storefront/shopify/collections.ts`
- `src/lib/weaverse/section-schemas.ts`
- `src/lib/weaverse/server-components.ts`
- `src/lib/weaverse/components.ts`
- `tests/fixtures/weaverse-server.mjs`
- `tests/collection.test.ts`
- The three files in this spec folder.
