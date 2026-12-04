# All Products

- Status: Catalog sections verified in the real Studio insertion menu and with a Shopify-backed browser fixture. Live Inspector edits, saving, and the production build remain unverified.
- Owner: SoundX maintainers
- Created: 2026-12-01
- Last Updated: 2026-12-01

## Original Prompt

[Issue #4, Implement collection, search and product discovery](https://github.com/Weaverse/SoundX/issues/4) asks to build collection and all-products pages using the approved grid and cards with real Shopify data. The user chose `/products` and asked to organize the catalog query like Forward during the data-reading step.

## Scope expansion

All Products can compose Collection Hero, Collection Navigation, Main Collection, and the same shared body sections as a collection page. Weaverse renders the saved section order and settings. The catalog Hero uses merchant heading, description, and image. The heading defaults to “All products” and merchants can clear both text fields. The Inspector shows help text for these catalog fields. Individual collections continue to use Shopify title and description with the existing Hero label and image settings.

Catalog Navigation uses the Shopify collection directory when the section is visible, during Navigation Section Preview, or in Studio design mode. Links use real collection handles. A current collection is highlighted on its collection page.

## Summary

SoundX shares one product card fragment between collection, catalog and existing product reads. The catalog reader returns the first 16 products by default and Shopify page metadata. The `/products` route loads that data alongside its authored `ALL_PRODUCTS` composition. Main Collection uses the same schema and layout as the collection page, with catalog-specific empty and error messages. Merchant empty-state text takes precedence.

## Route scope

An unconfigured shopper route calls `notFound()`. Studio design mode can open the SDK's fallback for an unconfigured template, and SDK Section Preview can render the catalog sections from their presets. Authored pages without a Main Collection or Product Grid render without a catalog grid. Filter, Sort by, and Load More remain disabled. Load More appears on a populated grid when Shopify reports another page.
