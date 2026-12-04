# Collection Directory

- Status: Full catalog grid implemented and verified locally; Studio and the published storefront were not rechecked
- Owner: SoundX maintainers
- Created: 2026-11-30
- Last Updated: 2026-11-30

## Original Prompt

[Issue #4: Implement collection, search and product discovery](https://github.com/Weaverse/SoundX/issues/4) requests collection and all-products pages, filtering/sorting/pagination, predictive search and results, loading/empty/error and product states, navigation and accessibility verification, and Weaverse configuration where applicable.

The approved first slice is only the Collection Directory section on `/collections`. It uses the supplied desktop, tablet and mobile frames, real Shopify collections, and one `COLLECTION_LIST` body section. Keep the existing route and Shopify query as the starting point.

## Summary

A reusable circular CollectionTile links to each real collection. The route reads the complete Storefront API collection connection on the server and passes the ordered, deduplicated result to the authored Weaverse composition. The directory renders one responsive grid without pagination controls or a browser endpoint. Studio can change section padding, not individual catalog tiles. `/collections/[handle]` is part of a later slice.
